export interface NavItem {
  label: string;
  path: string;
  hasMenu?: boolean;
}

export const navigation: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  { label: 'Products', path: '/products', hasMenu: true },
  { label: 'Industries', path: '/industries' },
  { label: 'Contact Us', path: '/contact' },
];
