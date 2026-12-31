/** Enquiry form behaviour: prefill from the URL, validation and status messages. */
import { formatEnquiry, submitEnquiry, type Enquiry } from './enquiry-transport';

type Field = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

export function initContactForm() {
  const form = document.querySelector<HTMLFormElement>('[data-enquiry-form]');
  const status = document.querySelector<HTMLElement>('[data-enquiry-status]');
  const template = document.querySelector<HTMLTemplateElement>('[data-enquiry-result]');
  if (!form || !status || !template) return;

  // Our own messages replace the browser's bubbles; without JavaScript those still work.
  form.noValidate = true;
  const field = (name: string) => form.elements.namedItem(name) as Field;

  prefill(field);
  linkProductOptions(field);

  const checked = ['name', 'email', 'phone', 'message'].map(field);
  checked.forEach((input) => {
    input.addEventListener('blur', () => {
      if (input.value.trim()) validate(input);
    });
    input.addEventListener('input', () => {
      if (input.getAttribute('aria-invalid') === 'true') validate(input);
    });
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    status.replaceChildren();
    const invalid = checked.filter((input) => !validate(input));
    if (invalid.length > 0) {
      invalid[0]?.focus();
      return;
    }

    const enquiry = readEnquiry(field);
    try {
      const result = await submitEnquiry(enquiry, form.dataset.recipient ?? '');
      if (result.status === 'sent') {
        status.textContent = 'Thank you. Your enquiry has been sent.';
        form.reset();
      } else {
        showHandOff(status, template, enquiry);
      }
    } catch {
      status.textContent = `Your enquiry was not sent. Please email ${form.dataset.recipient}.`;
    }
  });
}

/** Reads ?category=, ?product= and ?industry= set by the enquiry links across the site. */
function prefill(field: (name: string) => Field) {
  const params = new URLSearchParams(window.location.search);
  const category = field('category') as HTMLSelectElement;
  const wanted = params.get('category');
  if (wanted && [...category.options].some((option) => option.value === wanted)) {
    category.value = wanted;
  }
  const product = params.get('product');
  if (product) field('product').value = product.slice(0, 120);
  const industry = params.get('industry');
  if (industry) field('message').value = `Industry: ${industry.slice(0, 80)}\n\n`;
}

/** Suggests only products from the chosen category, and sets the category from a product. */
function linkProductOptions(field: (name: string) => Field) {
  const category = field('category');
  const product = field('product');
  const list = document.getElementById('product-options');
  if (!list) return;
  const options = [...list.querySelectorAll('option')];

  const filter = () =>
    list.replaceChildren(
      ...options.filter((o) => !category.value || o.dataset.category === category.value),
    );
  category.addEventListener('change', filter);
  product.addEventListener('change', () => {
    const match = options.find((o) => o.value === product.value);
    if (match?.dataset.category && !category.value) {
      category.value = match.dataset.category;
      filter();
    }
  });
  filter();
}

function validate(input: Field): boolean {
  const { requiredMessage, invalidMessage } = input.dataset;
  let message = '';
  if (input.required && !input.value.trim()) message = requiredMessage ?? '';
  else if (!input.validity.valid) message = invalidMessage ?? input.validationMessage;

  const error = document.getElementById(`${input.id}-error`);
  if (error) error.textContent = message;
  if (message) input.setAttribute('aria-invalid', 'true');
  else input.removeAttribute('aria-invalid');
  return !message;
}

function readEnquiry(field: (name: string) => Field): Enquiry {
  const text = (name: string) => field(name).value.trim();
  const category = field('category') as HTMLSelectElement;
  return {
    name: text('name'),
    company: text('company'),
    email: text('email'),
    phone: text('phone'),
    category: category.value ? (category.selectedOptions[0]?.text ?? '') : '',
    product: text('product'),
    message: text('message'),
  };
}

function showHandOff(status: HTMLElement, template: HTMLTemplateElement, enquiry: Enquiry) {
  status.replaceChildren(template.content.cloneNode(true));
  const copy = status.querySelector<HTMLButtonElement>('[data-copy]');
  copy?.addEventListener('click', async () => {
    const { subject, body } = formatEnquiry(enquiry);
    try {
      await navigator.clipboard.writeText(`${subject}\n\n${body}`);
      copy.textContent = 'Copied';
    } catch {
      copy.textContent = 'Copying is blocked by your browser';
    }
  });
}
