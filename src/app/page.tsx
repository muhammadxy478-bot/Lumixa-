import React from "react";
import { Preloader } from "@/components/Preloader";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { AboutAgency } from "@/components/AboutAgency";
import { Services } from "@/components/Services";
import { ProjectEstimator } from "@/components/ProjectEstimator";
import { Portfolio } from "@/components/Portfolio";
import { Process } from "@/components/Process";
import { WhyUs } from "@/components/WhyUs";
import { Testimonials } from "@/components/Testimonials";
import { FAQ } from "@/components/FAQ";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { BRAND } from "@/data/siteData";

const ORGANIZATION_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: BRAND.name,
  url: BRAND.websiteUrl,
  email: BRAND.email,
  telephone: "+923292208744",
  description:
    "Digital technology agency building websites, mobile apps, smart AI assistants, custom business software, SEO, and modern brand identities.",
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(ORGANIZATION_SCHEMA),
        }}
      />
      <Preloader />
      <Navbar />
      <main>
        <Hero />
        <AboutAgency />
        <Services />
        <ProjectEstimator />
        <Portfolio />
        <Process />
        <WhyUs />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
