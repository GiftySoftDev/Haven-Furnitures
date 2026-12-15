import type {
  BannerData,
  Category,
  ColorOption,
  HeaderType,
  NavItem,
  Product,
} from "../types";

import userIcon from "../assets/icons/user.svg";
import homeIcon from "../assets/icons/home.svg";
import cartIcon from "../assets/icons/shopping-cart.svg";
import sofaIcon from "../assets/icons/sofa.svg";
import officeChairIcon from "../assets/icons/office-chair.svg";
import armChairIcon from "../assets/icons/armchair.svg";
import reclinerIcon from "../assets/icons/recliner.svg";
import rockingChairIcon from "../assets/icons/rocking-chair.svg";
import avatar from "../assets/person/avatar.webp";
import backIcon from "../assets/icons/arrow-right.svg";
import heartIcon from "../assets/icons/heart.svg";
import verticalDotsIcon from "../assets/icons/vertical_dots.svg";

// Optimised WebP files are produced by scripts/optimize_assets.py
const img = import.meta.glob<string>("../assets/furnitures/*.webp", {
  eager: true,
  query: "?url",
  import: "default",
});
const file = (name: string) => img[`../assets/furnitures/${name}.webp`];
const responsive = (base: string) => ({
  image: file(`${base}-800`),
  srcSet: [240, 480, 800].map((w) => `${file(`${base}-${w}`)} ${w}w`).join(", "),
});

export const userProfile = {
  name: "User",
  greeting: "Discover Your\nFavorite Furniture",
  avatar,
};

export const heroBanner: BannerData = {
  eyebrow: "New Collection",
  title: "Minimal Sofa",
  subtitle: "Get 20% Off",
  ctaText: "Shop Now",
  image: file("sofa_banner"),
};

export const categories: Category[] = [
  { id: "sofa", name: "Sofa", icon: sofaIcon },
  { id: "office-chair", name: "Office Chair", icon: officeChairIcon },
  { id: "armchair", name: "Armchair", icon: armChairIcon },
  { id: "recliner", name: "Recliner", icon: reclinerIcon },
  { id: "rocking-chair", name: "Rocking", icon: rockingChairIcon },
];

export const products: Product[] = [
  {
    id: "chesterfield",
    name: "Chesterfield Armchair",
    subtitle: "Classic Design",
    description:
      "A timeless blend of elegance and comfort, featuring classic button-tufted upholstery, rolled arms, and a sophisticated design that brings luxury and character to any space.",
    price: 20,
    category: "armchair",
    ...responsive("sofa_2"),
  },
  {
    id: "velvet-armchair",
    name: "Velvet Armchair",
    subtitle: "Soft Touch",
    description:
      "A rounded, deep-seated armchair in soft washed velvet with tapered wooden legs. Easy to place beside a window, a shelf or a bed.",
    price: 20,
    category: "armchair",
    ...responsive("sofa_3"),
  },
  {
    id: "modern-sofa",
    name: "Modern Sofa",
    subtitle: "Classic Design",
    description:
      "A low-profile two-seater with a solid wood frame, loose back cushions and a clean Scandinavian outline that suits small living rooms.",
    price: 20,
    category: "sofa",
    ...responsive("sofa_1"),
  },
];

export const getProduct = (id?: string) => products.find((p) => p.id === id);

export const popularProducts: Product[] = ["velvet-armchair", "chesterfield"].map(
  (id) => getProduct(id)!,
);

export const colors: ColorOption[] = [
  { name: "Grey", hex: "#A8A3A3" },
  { name: "Coral", hex: "#F27A82" },
  { name: "Blush", hex: "#E0BFC6" },
  { name: "Mauve", hex: "#C382AC" },
];

export const details: HeaderType = { backIcon, title: "Details", icon: heartIcon };
export const myCart: HeaderType = { backIcon, title: "My Cart", icon: verticalDotsIcon };

export const navItems: NavItem[] = [
  { id: "home", label: "Home", icon: homeIcon },
  { id: "cart", label: "Cart", icon: cartIcon },
  { id: "favorite", label: "Favorite", icon: heartIcon },
  { id: "profile", label: "Profile", icon: userIcon },
];
