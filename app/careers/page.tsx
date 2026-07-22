import type { Metadata } from "next";
import EditorialPage from "@/components/Common/EditorialPage";

export const metadata: Metadata = {
  title: "Careers | Hagnous Bioceutical",
  description:
    "Explore career opportunities and the working principles that guide Hagnous Bioceutical.",
};

export default function CareersPage() {
  return (
    <EditorialPage
      eyebrow="Careers at Hagnous"
      title="Build thoughtful healthcare work with us."
      description="We value clear thinking, responsible execution, and people who care about the details behind dependable healthcare products and partnerships."
      sectionEyebrow="How we work"
      sectionTitle="A practical culture built around responsibility."
      sections={[
        { title: "Quality in the details", description: "We look for people who treat documentation, communication, and follow-through as essential parts of good work." },
        { title: "Collaboration across functions", description: "Product, quality, operations, and business teams work together to turn information into dependable action." },
        { title: "Learning with purpose", description: "We support curiosity that improves decisions, strengthens processes, and helps colleagues and partners succeed." },
      ]}
      ctaTitle="Interested in joining Hagnous?"
      ctaDescription="Share your profile and area of interest with our team. We review applications against current and upcoming requirements."
      ctaHref="mailto:hagnous.bio@gmail.com?subject=Career%20enquiry"
      ctaLabel="Send your profile"
    />
  );
}
