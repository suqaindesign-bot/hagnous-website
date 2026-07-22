"use client";

import { useState } from "react";
import FeaturedProducts from "./FeaturedProducts";
import ProductBenefits from "./ProductBenefits";
import ProductCategories from "./ProductCategories";
import ProductCTA from "./ProductCTA";
import ProductGrid from "./ProductGrid";
import RelatedCategories from "./RelatedCategories";

export default function ProductExplorer() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  return (
    <>
      <ProductCategories selectedCategory={selectedCategory} onCategoryChange={setSelectedCategory} />
      <FeaturedProducts />
      <ProductGrid
        searchTerm={searchTerm}
        selectedCategory={selectedCategory}
        onSearchChange={setSearchTerm}
      />
      <ProductBenefits />
      <ProductCTA />
      <RelatedCategories selectedCategory={selectedCategory} onCategoryChange={setSelectedCategory} />
    </>
  );
}
