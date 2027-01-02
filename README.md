# Candor Auto Technologies website

Corporate website for Candor Auto Technologies: a static site built with Astro and Tailwind CSS.
There is no backend, database or CMS.

## Requirements

- Node.js 22.23.4 or newer (required by the installed Astro version)
- An internet connection for the first build, which downloads the Google Fonts

## Commands

| Command                | What it does                                            |
| ---------------------- | ------------------------------------------------------- |
| `npm install`          | Install dependencies                                    |
| `npm run dev`          | Start the development server at `http://localhost:4321` |
| `npm run build`        | Type-check, then build the site into `dist/`            |
| `npm run preview`      | Serve the finished build locally                        |
| `npm run format`       | Format all files with Prettier                          |
| `npm run format:check` | Check formatting without changing files                 |

The first build encodes every image and takes about a minute. Later builds reuse the results.

## Where to change things

| To change                                 | Edit                                          |
| ----------------------------------------- | --------------------------------------------- |
| Address, phone, email, company statements | `src/data/company.ts`                         |
| Products, grades, specifications          | `src/data/products.ts`                        |
| Industry introductions and photos         | `src/data/industries.ts`                      |
| Main menu                                 | `src/data/navigation.ts`                      |
| Page titles and search descriptions       | See [Search and sharing](#search-and-sharing) |
| Colours, fonts, type sizes                | `src/styles/tokens.css`                       |
| Animations                                | See [Animations](#animations)                 |
| Images                                    | `src/assets/images/` (see `docs/IMAGES.md`)   |
| How enquiries are delivered               | `src/scripts/enquiry-transport.ts`            |

### Add or update a product

Add an object to `products` in `src/data/products.ts`. It then appears on its category page, in the
industry sections named in `industries`, and in the enquiry form.

Add a `detail` block to give the product its own page at `/products/<slug>/`. ICLAY 21® is the
working example. Leave out any field the source does not provide: templates hide empty fields, so
no specification ever has to be invented to fill a gap.

### Add the vision and mission

Set `visionMission` in `src/data/company.ts` once the wording is approved. The section then appears
on the About page.

### Replace an image

Save the new file over the old one, with the same name, in `src/assets/images/`. Any large JPG or PNG
works: the build creates the resized AVIF and WebP versions. Update the matching alt text if the
subject changes.

## Search and sharing

- **Titles and descriptions.** Each file in `src/pages/` sets its own. Categories and products use
  `seoTitle` and `seoDescription` in `src/data/products.ts`. Keep every one unique, with titles up to
  about 45 characters (the company name is added) and descriptions up to about 150.
- **Sharing picture.** One picture serves every page: `shareImage` in `src/data/company.ts`. Give a
  changed picture a new file name (see `docs/IMAGES.md`).
- **Structured data.** `src/utils/schema.ts` describes the company, the website and the ICLAY 21® page to
  search engines, using the same data files as the pages. Add only facts that can be proven.
- **Sitemap.** `/sitemap.xml` is rebuilt with every build. Submit it once in Google Search Console after
  the site goes live.

## Animations

Add `data-reveal` to an element to fade it up as it scrolls into view, or `data-reveal="photo"` to also
settle the photo inside it. The movement is in `src/styles/motion.css` and the trigger in
`src/scripts/reveal.ts`. Everything stays visible without JavaScript, in print, and for visitors who ask
their device for reduced motion. Anything already on screen when the page opens is left still.

## Enquiry form

The form validates the entries, then opens the visitor's email app with a message addressed to
`info@candorauto.in`. The site does not send or store anything, and the form says so.

To send enquiries directly from the page, use a form service such as Formspree. Only
`src/scripts/enquiry-transport.ts` needs new code, and the replacement is written out in that file's
comment. Afterwards, update the button label and introduction in
`src/components/contact/EnquiryForm.astro`, which describe the email method.

Links can pre-fill the form: `/contact/?category=industrial-minerals&product=Dolomite#enquiry`.

## Deploy to GitHub Pages

1. Push the project to a GitHub repository, on the `main` branch.
2. In the repository, open **Settings > Pages** and set **Source** to **GitHub Actions**.
3. Push to `main`, or run **Deploy to GitHub Pages** from the **Actions** tab.

The workflow reads the live address and sub-folder from the Pages settings, so nothing needs editing
for a repository address such as `https://<user>.github.io/<repository>/`.

### Move to a custom domain

1. In **Settings > Pages > Custom domain**, enter the domain and save.
2. At the domain registrar, add the DNS records GitHub shows. For a `www` address this is a `CNAME`
   record pointing to `<user>.github.io`.
3. When the DNS check passes, tick **Enforce HTTPS**.
4. Run the workflow again. Canonical links, the sitemap and `robots.txt` switch to the new domain.

### Build for a specific address

Outside GitHub Actions, two environment variables control the address:

| Variable    | Example                     | Default                 |
| ----------- | --------------------------- | ----------------------- |
| `SITE_URL`  | `https://www.example.com`   | `https://candorauto.in` |
| `BASE_PATH` | `/candor-auto-technologies` | `/`                     |

The same names can be set as repository variables to override the Pages settings.

## Project structure

```text
src/
  assets/images/    Image originals: branding, hero, products, industries, facilities
  components/
    common/         Header, footer, buttons, page banner, enquiry banner
    home/           Homepage sections
    products/       Category cards, listings, product detail template
    industries/     Industry section
    contact/        Enquiry form
  data/             All company, product, industry and menu content
  layouts/          Page shell and metadata
  pages/            One file per route
  scripts/          Menu, scroll reveals, form behaviour, enquiry delivery
  styles/           Design tokens, global styles and animations
  utils/            Link helpers that respect the base path, structured data
public/             Site icons and the sharing picture
docs/               Image credits, images to replace, image licence audit
references/         Supplied logo, catalogue and homepage reference
```
