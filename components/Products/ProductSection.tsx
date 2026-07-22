"use client";

import { useState } from "react";

import ProductHero from "./ProductHero";
import ProductFilter from "./ProductFilter";
import ProductGrid from "./ProductGrid";
import ProductCTA from "./ProductCTA";

export default function ProductSection() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Products");

  return (
    <>
      <ProductHero />

      <ProductFilter
        search={search}
        setSearch={setSearch}
        category={category}
        setCategory={setCategory}
      />

      <ProductGrid
        searchTerm={search}
        selectedCategory={category}
        onSearchChange={setSearch}
      />

      <ProductCTA />
    </>
  );
}