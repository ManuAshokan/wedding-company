import { Hero } from "@/components/sections/hero";
import { Manifesto } from "@/components/sections/manifesto";
import { Interlude } from "@/components/sections/interlude";
import { WorkGallery } from "@/components/sections/work-gallery";
import { FilmSection } from "@/components/sections/film-section";
import { Approach } from "@/components/sections/approach";
import { Testimonials } from "@/components/sections/testimonials";
import { Studio } from "@/components/sections/studio";
import { InquiryForm } from "@/components/sections/inquiry";
import { site } from "@/lib/content";

export default function Home() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: site.name,
    description: site.description,
    url: site.url,
    email: site.email,
    telephone: site.phone,
    image: `${site.url}/og.jpg`,
    logo: `${site.url}/icon.svg`,
    foundingDate: site.founded,
    priceRange: "$$$",
    areaServed: "Worldwide",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Santa Ynez",
      addressRegion: "CA",
      addressCountry: "US",
    },
    knowsAbout: [
      "Wedding photography",
      "Wedding films",
      "Documentary photography",
      "Editorial photography",
    ],
  };

  return (
    <>
      <Hero />
      <Manifesto />
      <Interlude />
      <WorkGallery />
      <FilmSection />
      <Approach />
      <Testimonials />
      <Studio />
      <InquiryForm />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
    </>
  );
}
