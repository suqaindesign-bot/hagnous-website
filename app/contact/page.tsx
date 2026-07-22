import type { Metadata } from "next";
import HeroTopBar from "@/components/Hero/HeroTopBar";
import ContactHero from "@/components/Contact/ContactHero";
import ContactCards from "@/components/Contact/ContactCards";
import ContactEnquiry from "@/components/Contact/ContactEnquiry";
import ContactForm from "@/components/Contact/ContactForm";
import ContactMap from "@/components/Contact/ContactMap";
import ContactWhy from "@/components/Contact/ContactWhy";
import ContactFAQ from "@/components/Contact/ContactFAQ";
import ContactCTA from "@/components/Contact/ContactCTA";

export const metadata: Metadata = {
  title: "Contact | Hagnous Bioceutical Pvt. Ltd.",
  description:
    "Contact Hagnous Bioceutical for product enquiries, distributor partnerships, and business collaborations. Reach our Bengaluru team by phone, email, or enquiry form.",
};

export default function ContactPage() {
  return (
    <>
      <HeroTopBar />
      <main id="main-content" className="overflow-hidden bg-white">
        <ContactHero />
        <ContactCards />
        <ContactEnquiry />
        <ContactForm />
        <ContactMap />
        <ContactWhy />
        <ContactFAQ />
        <ContactCTA />
      </main>
    </>
  );
}
