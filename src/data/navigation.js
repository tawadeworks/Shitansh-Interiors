import logo from '../assets/images/brand/logo.webp';
import logoLight from '../assets/images/brand/logo-light.webp';

export const BRAND_NAME = 'Shitansh Interiors';

/** Logo artwork is 867×160 (trimmed); width/height reserve space so nothing shifts on load. */
export const BRAND_LOGO = { src: logo, width: 867, height: 160 };
export const BRAND_LOGO_LIGHT = { src: logoLight, width: 867, height: 160 };

export const NAV_LINKS = [
  { href: '#transformation', label: 'Transformation' },
  { href: '#process', label: 'Process' },
  { href: '#recent-work', label: 'Recent Work' },
  { href: '#estimator', label: 'Estimate' },
];
