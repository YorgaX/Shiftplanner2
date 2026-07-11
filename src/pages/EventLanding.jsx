import React from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Building2,
  CalendarCheck2,
  CheckCircle2,
  ChevronDown,
  MapPinned,
  Phone,
  Send,
  ShieldCheck,
  Star,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import SEO from "@/components/SEO";
import AttractionCard from "@/components/attractions/AttractionCard";
import { attractions } from "@/lib/attractions-data";
import { getEventLandingBySlug, SITE_NAME, SITE_URL } from "@/lib/seo-data";
import PageNotFound from "@/lib/PageNotFound";

export default function EventLanding() {
  const { slug } = useParams();
  const page = getEventLandingBySlug(slug);

  if (!page) return <PageNotFound />;

  const selectedAttractions = attractions.filter((attraction) => page.suitableAttractions.includes(attraction.title));
  const path = `/${page.slug}`;
  const details = page.seoDetails || page.localSeo;
  const faq = details?.faq || [];

  const serviceJsonLd = {
    "@type": "Service",
    "@id": `${SITE_URL}${path}#service`,
    name: page.h1,
    description: page.description,
    url: `${SITE_URL}${path}`,
    image: selectedAttractions[0]?.image,
    provider: {
      "@type": "LocalBusiness",
      "@id": `${SITE_URL}/#business`,
      name: "Kolotoče Vocásek",
      url: SITE_URL,
      telephone: "+420720167206",
      email: "atrakcevocasek@seznam.cz",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Bryksova 728/67",
        addressLocality: "Praha 9",
        postalCode: "19800",
        addressCountry: "CZ",
      },
    },
    areaServed: page.localSeo
      ? [{ "@type": "City", name: "Praha" }, { "@type": "AdministrativeArea", name: "Středočeský kraj" }]
      : { "@type": "Country", name: "Česká republika" },
    serviceType: "Pronájem pouťových a zábavních atrakcí",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Atrakce k pronájmu",
      itemListElement: selectedAttractions.map((attraction) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: attraction.title,
        },
      })),
    },
  };

  const breadcrumbJsonLd = {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Úvod", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: page.h1, item: `${SITE_URL}${path}` },
    ],
  };

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      serviceJsonLd,
      breadcrumbJsonLd,
      ...(faq.length
        ? [{
            "@type": "FAQPage",
            mainEntity: faq.map((item) => ({
              "@type": "Question",
              name: item.question,
              acceptedAnswer: { "@type": "Answer", text: item.answer },
            })),
          }]
        : []),
    ],
  };

  return (
    <div className="bg-gradient-to-b from-white to-muted/60 py-12 md:py-20">
      <SEO
        title={page.seoTitle || `${page.title} | ${SITE_NAME}`}
        description={page.description}
        keywords={page.keywords || `${page.title}, pronájem atrakcí, pouťové atrakce, zábavní atrakce, Kolotoče Vocásek`}
        path={path}
        image={selectedAttractions[0]?.image}
        jsonLd={jsonLd}
      />

      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <nav aria-label="Drobečková navigace" className="mb-8">
          <Link to="/" className="inline-flex items-center gap-2 text-carnival-purple font-body font-bold hover:text-carnival-pink">
            <ArrowLeft className="w-4 h-4" /> Zpět na úvod
          </Link>
        </nav>

        <motion.header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center max-w-4xl mx-auto mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Star className="w-5 h-5 text-carnival-yellow fill-carnival-yellow" />
            <span className="text-carnival-purple font-body font-bold text-sm uppercase tracking-widest">
              {page.eyebrow || "Atrakce na míru"}
            </span>
            <Star className="w-5 h-5 text-carnival-yellow fill-carnival-yellow" />
          </div>
          <h1 className="font-display text-foreground text-3xl md:text-5xl mb-5">{page.h1}</h1>
          <p className="text-muted-foreground font-body text-lg md:text-xl leading-relaxed">{page.intro}</p>
          {details && (
            <div className="mt-7 flex flex-wrap justify-center gap-3 text-sm font-body font-bold">
              <span className="inline-flex items-center gap-2 rounded-full bg-white border border-carnival-purple/15 px-4 py-2 text-carnival-purple">
                <MapPinned className="w-4 h-4" /> {details.badges?.[0] || "Praha a okolí"}
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-white border border-carnival-purple/15 px-4 py-2 text-carnival-purple">
                <ShieldCheck className="w-4 h-4" /> {details.badges?.[1] || "Montáž a obsluha"}
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-white border border-carnival-purple/15 px-4 py-2 text-carnival-purple">
                <CalendarCheck2 className="w-4 h-4" /> {details.badges?.[2] || "Nezávazná poptávka"}
              </span>
            </div>
          )}
        </motion.header>

        <section aria-label="Výhody pronájmu" className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-14">
          {page.sections.map((section, index) => (
            <motion.article
              key={section}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="bg-white rounded-2xl p-6 shadow-lg border border-carnival-purple/10"
            >
              <CheckCircle2 className="w-8 h-8 text-carnival-green mb-4" />
              <p className="text-muted-foreground font-body leading-relaxed">{section}</p>
            </motion.article>
          ))}
          <motion.aside
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: page.sections.length * 0.08 }}
            className="bg-gradient-to-br from-carnival-purple to-carnival-pink rounded-2xl p-6 shadow-lg text-white"
          >
            <h2 className="font-display text-carnival-yellow text-2xl mb-3">Nezávazná poptávka</h2>
            <p className="font-body text-white/85 leading-relaxed mb-5">
              Pošlete nám termín, místo a přibližný počet návštěvníků. Navrhneme vhodné atrakce a řešení na míru.
            </p>
            <Button asChild className="bg-carnival-yellow text-carnival-purple hover:bg-carnival-yellow/90 font-display font-bold rounded-full">
              <Link to={`/kontakt?zdroj=${encodeURIComponent(page.slug)}`}>
                <Send className="w-4 h-4 mr-2" /> Zaslat poptávku
              </Link>
            </Button>
          </motion.aside>
        </section>

        {details && (
          <>
            <section className="mb-14" aria-labelledby="typy-akci">
              <div className="text-center mb-8">
                <span className="text-carnival-purple font-body font-bold text-sm uppercase tracking-widest">{details.programEyebrow || "Program podle typu akce"}</span>
                <h2 id="typy-akci" className="font-display text-foreground text-2xl md:text-4xl mt-2 mb-3">
                  {details.programTitle || "Pronájem atrakcí pro akce v Praze"}
                </h2>
                <p className="text-muted-foreground font-body text-base md:text-lg max-w-3xl mx-auto">
                  {details.programDescription || "Každá akce potřebuje jinou skladbu programu. Vybereme atrakce podle věku hostů, velikosti prostoru, očekávané návštěvnosti a charakteru události."}
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {details.eventTypes.map((item, index) => (
                  <motion.article
                    key={item.title}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.06 }}
                    className="bg-white rounded-2xl p-6 md:p-7 shadow-md border border-border"
                  >
                    <Building2 className="w-7 h-7 text-carnival-purple mb-3" />
                    <h3 className="font-display text-foreground text-xl md:text-2xl mb-3">{item.title}</h3>
                    <p className="text-muted-foreground font-body leading-relaxed">{item.text}</p>
                  </motion.article>
                ))}
              </div>
            </section>

            <section className="mb-14 bg-carnival-purple text-white rounded-3xl p-6 md:p-10 shadow-xl" aria-labelledby="jak-probiha-pronajem">
              <div className="grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-8 items-start">
                <div>
                  <span className="text-carnival-yellow font-body font-bold text-sm uppercase tracking-widest">Od poptávky po odvoz</span>
                  <h2 id="jak-probiha-pronajem" className="font-display text-white text-2xl md:text-4xl mt-2 mb-4">Jak probíhá pronájem atrakcí</h2>
                  <p className="font-body text-white/80 leading-relaxed">
                    Předem si ujasníme technické podmínky i časový plán, aby montáž a provoz atrakcí na místě proběhly hladce.
                  </p>
                </div>
                <ol className="space-y-4">
                  {details.steps.map((step, index) => (
                    <li key={step} className="flex items-start gap-4 bg-white/10 rounded-2xl p-4 border border-white/10">
                      <span className="shrink-0 w-8 h-8 rounded-full bg-carnival-yellow text-carnival-purple font-display font-bold flex items-center justify-center">{index + 1}</span>
                      <span className="font-body text-white/90 leading-relaxed">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </section>

            <section className="mb-14 bg-white rounded-3xl p-6 md:p-9 shadow-lg border border-border" aria-labelledby="pusobnost">
              <div className="flex flex-col lg:flex-row gap-8 items-start">
                <div className="lg:w-1/2">
                  <span className="text-carnival-purple font-body font-bold text-sm uppercase tracking-widest">{details.coverageEyebrow || "Doprava po Praze"}</span>
                  <h2 id="pusobnost" className="font-display text-foreground text-2xl md:text-4xl mt-2 mb-4">{details.coverageTitle || "Atrakce pro Prahu a okolí"}</h2>
                  <p className="text-muted-foreground font-body leading-relaxed mb-4">
                    {details.coverageText || "Dopravu atrakcí lze domluvit do celé Prahy i přilehlých částí Středočeského kraje. Při přípravě nabídky zohledníme dostupnost místa, možnost příjezdu techniky, povrch, prostor a elektrické připojení."}
                  </p>
                  <p className="text-muted-foreground font-body leading-relaxed">
                    {details.coverageText2 || "Pořádáte-li akci mimo Prahu, ozvěte se také — Kolotoče Vocásek působí po celé České republice."}
                  </p>
                </div>
                <div className="lg:w-1/2 flex flex-wrap gap-2" aria-label="Oblasti působnosti">
                  {(details.areas || details.districts).map((district) => (
                    <span key={district} className="rounded-full bg-muted px-4 py-2 text-sm font-body font-bold text-carnival-purple border border-carnival-purple/10">
                      {district}
                    </span>
                  ))}
                </div>
              </div>
            </section>
          </>
        )}

        <section className="mb-14" aria-labelledby="doporucene-atrakce">
          <div className="text-center mb-8">
            <h2 id="doporucene-atrakce" className="font-display text-foreground text-2xl md:text-4xl mb-3">
              {details?.recommendedTitle || (page.localSeo ? "Doporučené atrakce na akce v Praze" : "Doporučené atrakce")}
            </h2>
            <p className="text-muted-foreground font-body text-base md:text-lg max-w-2xl mx-auto">
              Pro tento typ akce se nejčastěji hodí tyto atrakce. Výběr vždy přizpůsobíme prostoru, počasí a návštěvnosti.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {selectedAttractions.map((attraction, index) => (
              <AttractionCard key={attraction.title} attraction={attraction} index={index} />
            ))}
          </div>
        </section>

        {faq.length > 0 && (
          <section className="mb-14 max-w-4xl mx-auto" aria-labelledby="faq-pronajem">
            <div className="text-center mb-8">
              <span className="text-carnival-purple font-body font-bold text-sm uppercase tracking-widest">Praktické informace</span>
              <h2 id="faq-pronajem" className="font-display text-foreground text-2xl md:text-4xl mt-2">{details?.faqTitle || "Časté dotazy k atrakcím na akce v Praze"}</h2>
            </div>
            <div className="space-y-4">
              {faq.map((item) => (
                <details key={item.question} className="group bg-white rounded-2xl shadow-md border border-border p-5 md:p-6">
                  <summary className="cursor-pointer list-none flex items-center justify-between gap-4 font-display text-foreground text-lg md:text-xl">
                    {item.question}
                    <ChevronDown className="w-5 h-5 shrink-0 text-carnival-purple transition-transform group-open:rotate-180" />
                  </summary>
                  <p className="mt-4 text-muted-foreground font-body leading-relaxed">{item.answer}</p>
                </details>
              ))}
            </div>
          </section>
        )}

        {details && (
          <section className="mb-14 text-center" aria-labelledby="souvisejici-stranky">
            <h2 id="souvisejici-stranky" className="font-display text-foreground text-2xl md:text-3xl mb-5">Další možnosti podle typu akce</h2>
            <div className="flex flex-wrap justify-center gap-3">
              <Link className="rounded-full bg-white border border-carnival-purple/15 px-4 py-2 font-body font-bold text-carnival-purple hover:bg-carnival-yellow/25" to="/pronajem-atrakci-na-detsky-den">Atrakce na dětský den</Link>
              <Link className="rounded-full bg-white border border-carnival-purple/15 px-4 py-2 font-body font-bold text-carnival-purple hover:bg-carnival-yellow/25" to="/atrakce-na-firemni-akci">Atrakce na firemní akci</Link>
              <Link className="rounded-full bg-white border border-carnival-purple/15 px-4 py-2 font-body font-bold text-carnival-purple hover:bg-carnival-yellow/25" to="/poutove-atrakce-na-obecni-slavnosti">Atrakce na obecní slavnosti</Link>
              {page.slug !== "pronajem-atrakci" && (
                <Link className="rounded-full bg-white border border-carnival-purple/15 px-4 py-2 font-body font-bold text-carnival-purple hover:bg-carnival-yellow/25" to="/pronajem-atrakci">Pronájem atrakcí po celé ČR</Link>
              )}
              <Link className="rounded-full bg-white border border-carnival-purple/15 px-4 py-2 font-body font-bold text-carnival-purple hover:bg-carnival-yellow/25" to="/atrakce">Kompletní nabídka atrakcí</Link>
            </div>
          </section>
        )}

        <section className="bg-white rounded-3xl p-6 md:p-8 shadow-xl border border-border text-center">
          <h2 className="font-display text-foreground text-2xl md:text-3xl mb-4">
            {details?.ctaTitle || (page.localSeo ? "Poptáváte atrakce na akci v Praze?" : "Chcete poradit s výběrem?")}
          </h2>
          <p className="text-muted-foreground font-body leading-relaxed max-w-3xl mx-auto mb-6">
            Pošlete nám termín, místo konání, typ akce a přibližný počet návštěvníků. Navrhneme vhodnou sestavu a ověříme technické podmínky.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button asChild size="lg" className="bg-carnival-purple hover:bg-carnival-purple/90 text-white font-display font-bold rounded-full">
              <Link to={`/kontakt?zdroj=${encodeURIComponent(page.slug)}`}><Send className="w-5 h-5 mr-2" /> Zaslat poptávku</Link>
            </Button>
            <Button asChild size="lg" className="bg-green-400 hover:bg-green-300 text-green-950 font-display font-bold rounded-full">
              <a href="tel:+420720167206"><Phone className="w-5 h-5 mr-2" /> Zavolat</a>
            </Button>
          </div>
        </section>
      </div>
    </div>
  );
}
