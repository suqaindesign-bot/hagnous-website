import Image from "next/image";
import Link from "next/link";
import { ArrowUp, Mail, MapPin, Phone } from "lucide-react";

const companyLinks = [
  ["About us", "/about"],
  ["Products", "/products"],
  ["Gallery", "/gallery"],
  ["Contact", "/contact"],
];

const focusAreas = [
  "Dermatology",
  "Skincare",
  "Cosmeceuticals",
  "Healthcare partnerships",
];

export default function Footer() {
  return (
    <footer
      id="top"
      className="relative overflow-hidden bg-[#071413] text-white"
    >
      <div
        aria-hidden="true"
        className="absolute -left-56 top-0 h-[28rem] w-[28rem] rounded-full bg-teal-500/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute -right-56 bottom-0 h-[28rem] w-[28rem] rounded-full bg-cyan-500/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 py-16 sm:py-20 md:grid-cols-2 lg:grid-cols-[1.4fr_0.7fr_0.85fr_1.15fr] lg:gap-10">
          {/* Company */}
          <div>
            <Link
              href="/"
              aria-label="Hagnous Bioceutical home"
              className="inline-flex items-center gap-3 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-300"
            >
              <span className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-2xl bg-white p-1 shadow-sm">
                <Image
                  src="/logos/hagnous-logo.png"
                  alt=""
                  width={52}
                  height={52}
                  className="h-full w-full object-contain"
                />
              </span>

              <span>
                <span className="block font-[family-name:var(--font-plus-jakarta)] text-xl font-extrabold tracking-[-0.035em] text-white">
                  HAGNOUS
                </span>

                <span className="block text-[9px] font-semibold tracking-[0.14em] text-teal-200">
                  BIOCEUTICAL PVT. LTD.
                </span>
              </span>
            </Link>

            <p className="mt-6 max-w-sm text-sm leading-7 text-slate-300">
              Quality-led dermatology and healthcare solutions built around
              science, responsibility, and lasting partnerships.
            </p>

            <p className="mt-5 text-xs font-bold uppercase tracking-[0.18em] text-teal-300">
              Fostering Values
            </p>
          </div>

          {/* Company Links */}
          <nav aria-label="Company links">
            <h2 className="text-sm font-bold text-white">Company</h2>

            <ul className="mt-5 space-y-3.5">
              {companyLinks.map(([label, href]) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-slate-400 transition hover:text-teal-300"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Focus Areas */}
          <div>
            <h2 className="text-sm font-bold text-white">Focus Areas</h2>

            <ul className="mt-5 space-y-3.5">
              {focusAreas.map((area) => (
                <li key={area} className="text-sm text-slate-400">
                  {area}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h2 className="text-sm font-bold text-white">Get in touch</h2>

            <address className="mt-5 space-y-4 not-italic">
              <div className="flex items-start gap-3 text-sm leading-6 text-slate-400">
                <MapPin
                  aria-hidden="true"
                  size={18}
                  className="mt-0.5 shrink-0 text-teal-300"
                />

                <span>
                  1st Floor, 15th Main Road, Maruthi HBCS Layout, Vijayanagar,
                  Bengaluru 560040
                </span>
              </div>

              <a
                href="tel:+919379907171"
                className="flex items-center gap-3 text-sm text-slate-400 transition hover:text-teal-300"
              >
                <Phone
                  aria-hidden="true"
                  size={18}
                  className="shrink-0 text-teal-300"
                />
                +91 93799 07171
              </a>

              <a
                href="mailto:hagnous.bio@gmail.com"
                className="flex items-center gap-3 break-all text-sm text-slate-400 transition hover:text-teal-300"
              >
                <Mail
                  aria-hidden="true"
                  size={18}
                  className="shrink-0 text-teal-300"
                />
                hagnous.bio@gmail.com
              </a>
            </address>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col gap-4 border-t border-white/10 py-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2">
            <p>
              &copy; {new Date().getFullYear()} Hagnous Bioceutical Pvt. Ltd.
              All rights reserved.
            </p>

            <p className="text-slate-400">
              Designed & Developed by{" "}
              <a
                href="https://wa.me/918618742081?text=Hi%20Suqain,%20I%20visited%20the%20Hagnous%20Bioceutical%20website%20and%20would%20like%20to%20discuss%20a%20website."
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-teal-300 transition duration-300 hover:text-white"
              >
                Suqain Khan
              </a>
            </p>
          </div>

          <a
            href="#top"
            className="inline-flex w-fit items-center gap-2 font-semibold text-slate-400 transition hover:text-teal-300"
          >
            Back to top
            <ArrowUp aria-hidden="true" size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
}