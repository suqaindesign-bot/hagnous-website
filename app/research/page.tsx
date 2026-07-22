import type { Metadata } from "next";
import EditorialPage from "@/components/Common/EditorialPage";

export const metadata: Metadata = {
  title: "Research & Product Development | Hagnous Bioceutical",
  description:
    "Explore the research-led product development approach at Hagnous Bioceutical.",
};

export default function ResearchPage() {
  return (
    <EditorialPage
      eyebrow="Research and development"
      title="Product thinking grounded in real care needs."
      description="Our development approach starts with a defined healthcare need and moves through formulation review, quality planning, and practical portfolio fit."
      sectionEyebrow="Development approach"
      sectionTitle="From a clear need to a dependable product."
      sections={[
        { title: "Need identification", description: "We examine portfolio gaps, professional feedback, and the practical needs of the markets and care categories we serve." },
        { title: "Formulation assessment", description: "Potential formulations are reviewed for intended use, product format, ingredient rationale, and manufacturing feasibility." },
        { title: "Quality and portfolio review", description: "Before introduction, product information, quality requirements, packaging, and long-term portfolio relevance are considered together." },
      ]}
      ctaTitle="Have a product development enquiry?"
      ctaDescription="Connect with our team to discuss a care category, formulation brief, or potential product partnership."
      ctaLabel="Discuss an enquiry"
    />
  );
}
