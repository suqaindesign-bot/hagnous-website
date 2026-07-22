import type { Metadata, Viewport } from "next";
import "./globals.css";

import { inter, plusJakarta } from "@/lib/fonts";
import Footer from "@/components/Footer/Footer";
import RouteTransitionLoader from "@/components/UI/RouteTransitionLoader";

/* viewport-fit=cover is required for env(safe-area-inset-*) to be non-zero on
   iPhones (notch/home-indicator); themeColor keeps the Android status bar white
   so the loader never sits under a dark system bar. */
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#ffffff",
};

export const metadata: Metadata = {
  title: "Hagnous Bioceutical Pvt. Ltd.",
  description:
    "Hagnous Bioceutical Pvt. Ltd. - Fostering Values. Premium Dermatology & Skincare Solutions.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  /* `data-brand-loading` is rendered on <html> by the server so the CSS
     scroll-lock + hero-hold rules (styles/animations.css) apply from the very
     first paint AND the server/client HTML match at hydration (mutating it
     from a pre-paint script caused a React attribute-mismatch warning).
     Mobile neutralizes the attribute via CSS during the pre-hydration window
     (animations.css) and useLoading removes it right after hydration;
     useLoading also owns the normal-path desktop cleanup. */
  return (
    <html lang="en" id="top" data-brand-loading="true">
      <body className={`${inter.variable} ${plusJakarta.variable} antialiased`}>
        {/* Failsafe only: if hydration ever stalls, remove the attribute so
            the page is never bricked behind the scroll-lock/hero-hold. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `window.setTimeout(function(){var d=document.documentElement.dataset;if(d.brandLoading&&!d.brandReveal)delete d.brandLoading},9000)`,
          }}
        />
        <noscript>
          {/* Without JS nothing ever removes the server-rendered attribute,
              so undo its scroll-lock and hero-hold alongside hiding the
              loader overlay. */}
          <style>{`[data-brand-loader]{display:none !important}html[data-brand-loading],html[data-brand-loading] body{overflow:auto !important;touch-action:auto !important}html[data-brand-loading] #main-content{opacity:1 !important;transform:none !important;animation:none !important}`}</style>
        </noscript>
        <RouteTransitionLoader />
        {children}

        <Footer />
      </body>
    </html>
  );
}
