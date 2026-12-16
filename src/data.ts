type Img = number; // result of require()

export interface Product {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  price: number;
  category: string;
  /** 240 / 480 / 800 px renditions */
  img: { sm: Img; md: Img; lg: Img };
  imgOffsetY?: number;
  imgScale?: number;
}

export const images = {
  logo: require("../assets/img/logo.webp"),
  hero: require("../assets/img/sofa_hero.webp"),
  banner: require("../assets/img/sofa_banner.webp"),
  avatar: require("../assets/img/avatar.webp"),
};

export const categories = [
  {
    id: "sofa",
    name: "Sofa",
    icon: {
      dark: require("../assets/icons/sofa-dark.png"),
      light: require("../assets/icons/sofa-light.png"),
    },
  },
  {
    id: "office-chair",
    name: "Office Chair",
    icon: {
      dark: require("../assets/icons/office-chair-dark.png"),
      light: require("../assets/icons/office-chair-light.png"),
    },
  },
  {
    id: "armchair",
    name: "Armchair",
    icon: {
      dark: require("../assets/icons/armchair-dark.png"),
      light: require("../assets/icons/armchair-light.png"),
    },
  },
  {
    id: "recliner",
    name: "Recliner",
    icon: {
      dark: require("../assets/icons/recliner-dark.png"),
      light: require("../assets/icons/recliner-light.png"),
    },
  },
  {
    id: "rocking-chair",
    name: "Rocking",
    icon: {
      dark: require("../assets/icons/rocking-chair-dark.png"),
      light: require("../assets/icons/rocking-chair-light.png"),
    },
  },
];

export const products: Product[] = [
  {
    id: "chesterfield",
    name: "Chesterfield Armchair",
    subtitle: "Classic Design",
    price: 20,
    category: "armchair",
    description:
      "A timeless blend of elegance and comfort, featuring classic button-tufted upholstery, rolled arms, and a sophisticated design that brings luxury and character to any space.",
    img: {
      sm: require("../assets/img/sofa_2-240.webp"),
      md: require("../assets/img/sofa_2-480.webp"),
      lg: require("../assets/img/sofa_2-800.webp"),
    },
    imgOffsetY: 12,
    imgScale: 1.1,
  },
  {
    id: "velvet-armchair",
    name: "Velvet Armchair",
    subtitle: "Soft Touch",
    price: 20,
    category: "armchair",
    description:
      "A rounded, deep-seated armchair in soft washed velvet with tapered wooden legs. Easy to place beside a window, a shelf or a bed.",
    img: {
      sm: require("../assets/img/sofa_3-240.webp"),
      md: require("../assets/img/sofa_3-480.webp"),
      lg: require("../assets/img/sofa_3-800.webp"),
    },
    imgOffsetY: 26,
    imgScale: 1.3,
  },
  {
    id: "modern-sofa",
    name: "Modern Sofa",
    subtitle: "Classic Design",
    price: 20,
    category: "sofa",
    description:
      "A low-profile two-seater with a solid wood frame, loose back cushions and a clean Scandinavian outline that suits small living rooms.",
    img: {
      sm: require("../assets/img/sofa_1-240.webp"),
      md: require("../assets/img/sofa_1-480.webp"),
      lg: require("../assets/img/sofa_1-800.webp"),
    },
    imgOffsetY: 0,
    imgScale: 1,
  },
];

export const getProduct = (id?: string) => products.find((p) => p.id === id);
export const popular = ["velvet-armchair", "chesterfield"].map((id) => getProduct(id)!);
export const colors = [
  { name: "Grey", hex: "#A5A09D" },
  { name: "Coral", hex: "#EE7980" },
  { name: "Blush", hex: "#DBBFC4" },
  { name: "Mauve", hex: "#C484A4" },
];
