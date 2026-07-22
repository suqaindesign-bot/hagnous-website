import { Product } from "@/data/products";

/* -------------------------------- */
/* Types */
/* -------------------------------- */

export type SortOption =
  | "featured"
  | "a-z"
  | "z-a";

export interface ProductFilterOptions {
  products: Product[];
  searchTerm?: string;
  category?: string;
  sortBy?: SortOption;
}

/* -------------------------------- */
/* Filter Products */
/* -------------------------------- */

export function filterProducts({
  products,
  searchTerm = "",
  category = "all",
  sortBy = "featured",
}: ProductFilterOptions): Product[] {

  let filtered = [...products];

  /* Search */

  if (searchTerm.trim()) {

    const keyword =
      searchTerm.toLowerCase();

    filtered = filtered.filter((product) =>

      product.name
        .toLowerCase()
        .includes(keyword) ||

      product.shortDescription
        .toLowerCase()
        .includes(keyword) ||

      product.category
        .toLowerCase()
        .includes(keyword) ||

      (product.composition ?? "")
        .toLowerCase()
        .includes(keyword)

    );

  }

  /* Category */

  if (category !== "all") {

    filtered = filtered.filter(
      (product) =>
        product.category === category
    );

  }

  /* Sort */

  switch (sortBy) {

    case "a-z":

      filtered.sort((a, b) =>
        a.name.localeCompare(b.name)
      );

      break;

    case "z-a":

      filtered.sort((a, b) =>
        b.name.localeCompare(a.name)
      );

      break;

    case "featured":

    default:

      filtered.sort((a, b) => {

        if (a.featured === b.featured) {

          return a.name.localeCompare(
            b.name
          );

        }

        return a.featured ? -1 : 1;

      });

      break;

  }

  return filtered;

}

/* -------------------------------- */
/* Search Suggestions */
/* -------------------------------- */

export function getSearchSuggestions(
  products: Product[],
  limit = 8
): string[] {

  const suggestions = new Set<string>();

  products.forEach((product) => {

    suggestions.add(product.name);

    suggestions.add(
      product.category
        .replace(/-/g, " ")
        .replace(/\b\w/g, (char) =>
          char.toUpperCase()
        )
    );

  });

  return Array.from(suggestions)
    .sort()
    .slice(0, limit);

}

/* -------------------------------- */
/* Featured Products */
/* -------------------------------- */

export function getFeaturedProducts(
  products: Product[]
): Product[] {

  return products.filter(
    (product) => product.featured
  );

}

/* -------------------------------- */
/* New Arrival Products */
/* -------------------------------- */

export function getNewProducts(
  products: Product[]
): Product[] {

  return products.filter(
    (product) => product.newArrival
  );

}

/* -------------------------------- */
/* Products By Category */
/* -------------------------------- */

export function getProductsByCategory(
  products: Product[],
  category: string
): Product[] {

  if (category === "all") {

    return products;

  }

  return products.filter(
    (product) =>
      product.category === category
  );

}

/* -------------------------------- */
/* Total Product Count */
/* -------------------------------- */

export function getTotalProducts(
  products: Product[]
): number {

  return products.length;

}
