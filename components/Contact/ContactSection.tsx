"use client";

import ContactHero from "./ContactHero";
import ContactCards from "./ContactCards";
import ContactEnquiry from "./ContactEnquiry";
import ContactForm from "./ContactForm";
import ContactMap from "./ContactMap";
import ContactWhy from "./ContactWhy";
import ContactFAQ from "./ContactFAQ";
import ContactCTA from "./ContactCTA";

export default function ContactSection() {
  return (
    <>
      <ContactHero />
      <ContactCards />
      <ContactEnquiry />
      <ContactForm />
      <ContactMap />
      <ContactWhy />
      <ContactFAQ />
      <ContactCTA />
    </>
  );
}
