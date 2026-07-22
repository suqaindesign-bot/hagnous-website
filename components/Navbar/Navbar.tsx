"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { navigation } from "@/data/navigation";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 z-50 w-full transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-md"
          : "bg-white/90 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto max-w-[1320px]">

        {/* Top Row */}
        <div className="flex h-20 items-center justify-between px-4 md:px-6">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">

            <Image
              src="/logos/hagnous-logo.png"
              alt="Hagnous Bioceutical"
              width={45}
              height={45}
              priority
            />

            <div>
              <p className="text-base md:text-lg font-bold tracking-tight text-slate-900">
                Hagnous
              </p>

              <p className="text-[10px] md:text-[11px] font-medium tracking-wide text-slate-500">
                Bioceutical Pvt. Ltd.
              </p>
            </div>

          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-10">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-[15px] font-medium text-slate-700 transition hover:text-teal-600"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Desktop Button */}
          <div className="hidden lg:block">
            <button className="rounded-full bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-700">
              Get Quote
            </button>
          </div>

        </div>

        {/* Mobile Navigation */}
        <div className="border-t border-slate-200 lg:hidden">

         <nav className="grid grid-cols-5 items-center px-2 py-3">

            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="
block
text-center
text-[11px]
sm:text-xs
font-semibold
tracking-wide
text-slate-700
transition
hover:text-teal-600
"
              >
                {item.label}
              </Link>
            ))}

          </nav>

        </div>

      </div>
    </header>
  );
}