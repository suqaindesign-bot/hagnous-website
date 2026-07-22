import type { Metadata } from "next";
import EditorialPage from "@/components/Common/EditorialPage";

export const metadata: Metadata = {
  title: "Quality & Certifications | Hagnous Bioceutical",
  description:
    "Learn about the quality documentation and compliance approach behind Hagnous Bioceutical products.",
};

export default function CertificationsPage() {
  return (
    <EditorialPage
      eyebrow="Quality and certifications"
      title="Confidence should be supported by evidence."
      description="Our quality approach connects product requirements, manufacturing controls, documentation, and responsible information sharing across the portfolio."
      sectionEyebrow="Quality framework"
      sectionTitle="Clear controls across the product journey."
      sections={[
        { title: "Documented specifications", description: "Defined product and packaging requirements support consistent review across sourcing, manufacturing, and release." },
        { title: "Manufacturing oversight", description: "We work with quality-focused manufacturing processes and review the documentation relevant to each product." },
        { title: "Partner information", description: "Applicable product and quality documentation can be discussed with healthcare and business partners through our team." },
      ]}
      ctaTitle="Need product-specific documentation?"
      ctaDescription="Tell us which product and document type you need, and our team will review the request with the appropriate quality contact."
      ctaLabel="Request documentation"
    />
  );
}
