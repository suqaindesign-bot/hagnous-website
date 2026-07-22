"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";

const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export default function HeroTopBar() {
  const pathname = usePathname();

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-xl">

        <a
          href="#main-content"
          className="absolute left-4 top-2 z-[60] -translate-y-20 rounded-lg bg-slate-950 px-4 py-2 text-sm font-bold text-white transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>

        <div className="mx-auto max-w-[1360px]">

          {/* Top Bar */}

          <div className="flex h-16 items-center justify-between px-4 sm:h-20 sm:px-6 lg:px-8">

            {/* Logo */}

            <Link
              href="/"
              className="group flex min-w-0 items-center gap-2.5"
            >
              <Image
                src="/logos/hagnous-logo.png"
                alt="Hagnous Bioceutical"
                width={52}
                height={52}
                priority
                className="h-10 w-10 object-contain sm:h-12 sm:w-12"
              />

              <span className="min-w-0">

                <span className="block truncate font-[family-name:var(--font-plus-jakarta)] text-lg font-extrabold tracking-[-0.04em] text-slate-950 sm:text-xl">
                  HAGNOUS
                </span>

                <span className="block truncate text-[9px] font-semibold tracking-[0.15em] text-slate-500 sm:text-[10px]">
                  BIOCEUTICAL PVT. LTD.
                </span>

              </span>

            </Link>

            {/* Desktop Navigation */}

            <nav className="hidden items-center gap-1 lg:flex">

              {navigation.map((item) => {

                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`rounded-full px-4 py-2.5 text-sm font-semibold transition-colors ${
                      isActive
                        ? "bg-teal-50 text-teal-800"
                        : "text-slate-600 hover:bg-slate-50 hover:text-slate-950"
                    }`}
                  >
                    {item.label}
                  </Link>
                );

              })}

            </nav>

            {/* Desktop Button */}

            <Link
              href="/contact"
              className="hidden items-center gap-2 rounded-full bg-slate-950 px-5 py-3 text-sm font-bold text-white transition hover:bg-teal-800 lg:inline-flex"
            >
              Partner with us

              <ArrowUpRight size={16} />

            </Link>

          </div>

          {/* Mobile Navigation */}

          <div className="border-t border-slate-200 lg:hidden">

            <nav className="grid grid-cols-5">
                            {navigation.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`
                      flex
                      min-h-[52px]
                      items-center
                      justify-center
                      border-r
                      border-slate-200
                      text-center
                      text-[11px]
                      font-semibold
                      tracking-wide
                      transition-all
                      duration-300

                      last:border-r-0

                      ${
                        isActive
                          ? "bg-teal-50 text-teal-700"
                          : "bg-white text-slate-700 hover:bg-slate-50 hover:text-teal-700"
                      }
                    `}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

          </div>
                  </div>

      </header>
    </>
  );
}