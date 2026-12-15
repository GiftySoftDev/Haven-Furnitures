export interface Category {
  id: string;
  name: string;
  icon: string;
}

export interface Product {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  price: number;
  /** 800px, used on the details page */
  image: string;
  /** 240w / 480w / 800w candidates for responsive loading */
  srcSet: string;
  category: string;
}

export interface BannerData {
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaText: string;
  image: string;
}

export interface HeaderType {
  backIcon: string;
  title: string;
  icon: string;
}

export interface ColorOption {
  name: string;
  hex: string;
}

export type NavTab = "home" | "cart" | "favorite" | "profile";

export interface NavItem {
  id: NavTab;
  label: string;
  icon: string;
}
