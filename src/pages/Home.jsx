import React from "react";
import HeroBanner from "../components/home/HeroBanner";
import AttractionsPreview from "../components/home/AttractionsPreview";
import CTASection from "../components/home/CTASection";
import SEOTextSection from "../components/home/SEOTextSection";
import SEO from "@/components/SEO";
import { pageSeo, organizationJsonLd, websiteJsonLd } from "@/lib/seo-data";

export default function Home() {
  return (
    <div>
      <SEO {...pageSeo.home} jsonLd={[organizationJsonLd, websiteJsonLd]} />
      <HeroBanner />
      <AttractionsPreview />
      <SEOTextSection />
      <CTASection />
    </div>
  );
}