export interface ProductCategory {
  id: string;
  name: string;
  slug: string;
  icon: string;
}

export const productCategories: ProductCategory[] = [
  {
    id: "all",
    name: "All Products",
    slug: "all",
    icon: "✨",
  },

  {
    id: "acne-care",
    name: "Acne Care",
    slug: "acne-care",
    icon: "🧴",
  },

  {
    id: "skin-brightening",
    name: "Skin Brightening",
    slug: "skin-brightening",
    icon: "✨",
  },

  {
    id: "moisturizers",
    name: "Moisturizers",
    slug: "moisturizers",
    icon: "💧",
  },

  {
    id: "hair-care",
    name: "Hair Care",
    slug: "hair-care",
    icon: "💇",
  },

  {
    id: "anti-fungal",
    name: "Anti Fungal",
    slug: "anti-fungal",
    icon: "🛡️",
  },

  {
    id: "baby-care",
    name: "Baby Care",
    slug: "baby-care",
    icon: "👶",
  },

  {
    id: "soap",
    name: "Soap",
    slug: "soap",
    icon: "🧼",
  },

  {
    id: "cream",
    name: "Cream",
    slug: "cream",
    icon: "🧴",
  },

  {
    id: "lotion",
    name: "Lotion",
    slug: "lotion",
    icon: "💦",
  },

  {
    id: "serum",
    name: "Serum",
    slug: "serum",
    icon: "💎",
  },

  {
    id: "tablets",
    name: "Tablets",
    slug: "tablets",
    icon: "💊",
  },
];