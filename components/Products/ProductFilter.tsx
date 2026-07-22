"use client";

import { Search, ArrowUpDown } from "lucide-react";
import { products } from "@/data/products";

type ProductFilterProps = {
  search: string;
  setSearch: (value: string) => void;
  category: string;
  setCategory: (value: string) => void;
};

export default function ProductFilter({
  search,
  setSearch,
  category,
  setCategory,
}: ProductFilterProps) {
  const categories = [
    "All Products",
    ...new Set(products.map((product) => product.category)),
  ];

  return (
    <section
      id="products"
      className="relative mx-auto -mt-8 max-w-7xl px-6 lg:px-8"
    >
        {/* Header */}

<div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">

  {/* Left */}

  <div>

    <span
      className="
        inline-flex
        items-center
        rounded-full
        bg-teal-100
        px-4
        py-2
        text-sm
        font-semibold
        text-teal-700
      "
    >
      Browse Our Collection
    </span>

    <h2
      className="
        mt-5
        text-4xl
        font-extrabold
        tracking-tight
        text-slate-900
      "
    >
      Explore Our Products
    </h2>

    <p
      className="
        mt-4
        max-w-2xl
        text-lg
        leading-8
        text-slate-600
      "
    >
      Explore our complete portfolio of
      dermatologist recommended skincare,
      haircare, baby care and pharmaceutical
      solutions.
    </p>

  </div>

  {/* Right */}

  <div
    className="
      rounded-3xl
      border
      border-teal-100
      bg-gradient-to-br
      from-teal-50
      to-cyan-50
      px-8
      py-6
      text-center
      shadow-lg
    "
  >

    <h3
      className="
        text-4xl
        font-extrabold
        text-teal-700
      "
    >
      {products.length}+
    </h3>

    <p
      className="
        mt-2
        text-sm
        font-medium
        text-slate-600
      "
    >
      Premium Products
    </p>

  </div>

</div>
{/* Search + Sort */}

<div className="mt-10 grid gap-5 lg:grid-cols-[1fr_220px]">

  {/* Search */}

  <div className="relative">

    <Search
      size={20}
      className="
        absolute
        left-5
        top-1/2
        -translate-y-1/2
        text-slate-400
      "
    />

    <input
      type="text"
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      placeholder="Search products..."
      className="
        h-14
        w-full
        rounded-2xl
        border
        border-slate-200
        bg-white
        pl-14
        pr-5
        text-slate-700
        outline-none
        transition-all
        duration-300
        placeholder:text-slate-400
        focus:border-teal-600
        focus:ring-4
        focus:ring-teal-100
      "
    />

  </div>

  {/* Sort */}

  <button
    className="
      flex
      h-14
      items-center
      justify-center
      gap-3
      rounded-2xl
      border
      border-slate-200
      bg-white
      font-semibold
      text-slate-700
      transition-all
      duration-300
      hover:border-teal-600
      hover:text-teal-700
    "
  >

    <ArrowUpDown size={18} />

    Sort Products

  </button>

</div>
{/* Categories */}

<div className="mt-10 flex flex-wrap gap-4">

  {categories.map((item) => (

    <button
      key={item}
      onClick={() => setCategory(item)}
      className={`
        rounded-full
        px-6
        py-3
        text-sm
        font-semibold
        transition-all
        duration-300

        ${
          category === item
            ? "bg-gradient-to-r from-teal-700 to-cyan-600 text-white shadow-lg"
            : "border border-slate-200 bg-white text-slate-700 hover:border-teal-500 hover:text-teal-700 hover:shadow-md"
        }
      `}
    >
      {item}
    </button>

  ))}

</div>
{/* Bottom Info */}

<div
  className="
    mt-10
    flex
    flex-col
    gap-4
    border-t
    border-slate-200
    pt-8
    text-sm
    text-slate-500
    lg:flex-row
    lg:items-center
    lg:justify-between
  "
>

  <p>
    Showing
    <span className="mx-2 font-bold text-teal-700">
      {products.length}
    </span>
    premium dermatology & skincare products.
  </p>

  <div
    className="
      flex
      flex-wrap
      items-center
      gap-3
    "
  >

    <span
      className="
        rounded-full
        bg-teal-100
        px-3
        py-1
        font-medium
        text-teal-700
      "
    >
      WHO GMP
    </span>

    <span
      className="
        rounded-full
        bg-cyan-100
        px-3
        py-1
        font-medium
        text-cyan-700
      "
    >
      Dermatology
    </span>

    <span
      className="
        rounded-full
        bg-emerald-100
        px-3
        py-1
        font-medium
        text-emerald-700
      "
    >
      Premium Quality
    </span>

  </div>

</div>

      <div
        className="
          overflow-hidden
          rounded-[36px]
          border
          border-white/60
          bg-white/80
          p-8
          shadow-[0_30px_80px_rgba(15,23,42,.08)]
          backdrop-blur-2xl
        "
      >

      </div>
      </section>
  );
}
