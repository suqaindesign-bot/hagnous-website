import Image from "next/image";
import type { Product } from "@/data/products";

interface ProductVisualProps {
  product: Product;
  priority?: boolean;
  sizes?: string;
  className?: string;
}

function getTheme(category: string) {
  switch (category) {
    case "hair-care":
      return {
        stage: "from-sky-50 via-white to-cyan-100",
        accent: "bg-sky-700",
        soft: "bg-sky-100",
        text: "text-sky-800",
      };
    case "anti-fungal":
      return {
        stage: "from-emerald-50 via-white to-teal-100",
        accent: "bg-emerald-700",
        soft: "bg-emerald-100",
        text: "text-emerald-800",
      };
    case "baby-care":
      return {
        stage: "from-cyan-50 via-white to-sky-100",
        accent: "bg-cyan-600",
        soft: "bg-cyan-100",
        text: "text-cyan-800",
      };
    case "tablets":
      return {
        stage: "from-violet-50 via-white to-indigo-100",
        accent: "bg-indigo-700",
        soft: "bg-indigo-100",
        text: "text-indigo-800",
      };
    case "skin-brightening":
      return {
        stage: "from-amber-50 via-white to-orange-100",
        accent: "bg-amber-600",
        soft: "bg-amber-100",
        text: "text-amber-800",
      };
    default:
      return {
        stage: "from-teal-50 via-white to-cyan-100",
        accent: "bg-teal-700",
        soft: "bg-teal-100",
        text: "text-teal-800",
      };
  }
}

export default function ProductVisual({
  product,
  priority = false,
  sizes = "(max-width: 767px) calc(100vw - 48px), 380px",
  className = "",
}: ProductVisualProps) {
  const hasImage = Boolean(product.image?.trim());
  const theme = getTheme(product.category);

  return (
    <div
      role="img"
      aria-label={`${product.name} product presentation`}
      className={`relative h-full w-full overflow-hidden bg-gradient-to-br ${theme.stage} ${className}`}
    >
      {hasImage ? (
        <Image
          src={product.image}
          alt={product.name}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center px-5 py-7 sm:px-7"
        >
          <div className="absolute inset-x-[12%] bottom-[12%] h-px bg-slate-900/10" />

          <div
            className={`absolute right-[13%] top-[13%] h-16 w-16 rounded-full ${theme.soft} opacity-70 sm:h-20 sm:w-20`}
          />

          <div className="relative flex h-[82%] w-[72%] max-w-[220px] items-end justify-center drop-shadow-[0_24px_30px_rgba(15,23,42,.16)]">

            <div className="absolute bottom-0 left-0 h-[88%] w-[72%] overflow-hidden rounded-[0.45rem] border border-white/90 bg-white shadow-[0_12px_28px_rgba(15,23,42,.1)]">

              <div className={`h-2.5 w-full ${theme.accent}`} />

              <div className="flex h-[calc(100%-10px)] flex-col px-3 py-4 sm:px-4">

                <p className="text-[7px] font-extrabold tracking-[0.18em] text-slate-500 sm:text-[8px]">
                  HAGNOUS
                </p>

                <p
                  className={`mt-4 text-[clamp(.7rem,2.2vw,1rem)] font-extrabold leading-tight ${theme.text}`}
                >
                  {product.name}
                </p>

                <div className={`mt-3 h-0.5 w-8 ${theme.accent}`} />

                <p className="mt-3 text-[7px] font-semibold uppercase leading-3 tracking-wide text-slate-400 sm:text-[8px]">
                  {product.type}
                </p>

                <div className="mt-auto space-y-1.5">
                  <div className="h-1 w-full rounded-full bg-slate-100" />
                  <div className="h-1 w-3/4 rounded-full bg-slate-100" />
                </div>
              </div>
            </div>

            <div className="absolute bottom-0 right-0 h-[70%] w-[42%] overflow-hidden rounded-t-[1.6rem] rounded-b-[0.65rem] border border-white/80 bg-white shadow-[0_14px_28px_rgba(15,23,42,.14)]">

              <div className={`h-[28%] ${theme.accent}`} />

              <div className="px-2 py-3 text-center">

                <p className={`text-[7px] font-extrabold leading-tight ${theme.text}`}>
                  {product.name}
                </p>

                <p className="mt-2 text-[6px] uppercase tracking-wide text-slate-400">
                  Hagnous
                </p>

              </div>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}