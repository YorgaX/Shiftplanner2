import React from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Phone, Send, Sparkles, Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import SEO from "@/components/SEO";
import { getAttractionBySlug, SITE_NAME } from "@/lib/seo-data";
import { slugify } from "@/lib/slugify";
import PageNotFound from "@/lib/PageNotFound";

export default function AttractionDetail() {
  const { slug } = useParams();
  const attraction = getAttractionBySlug(slug);

  if (!attraction) return <PageNotFound />;

  const path = `/atrakce/${slugify(attraction.title)}`;
  const seoTitle = `${attraction.title} k pronájmu | ${SITE_NAME}`;
  const seoDescription = `${attraction.description} Pronájem atrakce ${attraction.title} pro dětské dny, obecní slavnosti, firemní akce i oslavy po celé ČR.`;
  const images = attraction.images?.length ? attraction.images : [attraction.image];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${attraction.title} k pronájmu`,
    description: seoDescription,
    provider: {
      "@type": "LocalBusiness",
      name: "Kolotoče Vocásek",
      telephone: "+420720167206",
      email: "atrakcevocasek@seznam.cz",
    },
    areaServed: "Česká republika",
    image: attraction.image,
    serviceType: "Pronájem pouťových atrakcí",
  };

  return (
    <div className="py-12 md:py-20 bg-gradient-to-b from-white to-muted/50">
      <SEO
        title={seoTitle}
        description={seoDescription}
        keywords={`${attraction.title} pronájem, ${attraction.title} k pronájmu, pouťové atrakce, atrakce na akci`}
        path={path}
        image={attraction.image}
        jsonLd={jsonLd}
      />

      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <Link to="/atrakce" className="inline-flex items-center gap-2 text-carnival-purple font-body font-bold mb-8 hover:text-carnival-pink">
          <ArrowLeft className="w-4 h-4" /> Zpět na všechny atrakce
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          <motion.div initial={{ opacity: 0, x: -25 }} animate={{ opacity: 1, x: 0 }}>
            <div className="bg-white rounded-3xl overflow-hidden shadow-xl border border-border">
              <img
                src={images[0]}
                alt={`${attraction.title} k pronájmu – Kolotoče Vocásek`}
                className="w-full h-72 md:h-[420px] object-cover"
              />
              {images.length > 1 && (
                <div className="grid grid-cols-3 gap-2 p-3">
                  {images.slice(1, 4).map((image, index) => (
                    <img
                      key={image}
                      src={image}
                      alt={`${attraction.title} – fotografie ${index + 2}`}
                      className="h-24 w-full rounded-xl object-cover"
                    />
                  ))}
                </div>
              )}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 25 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-5 h-5 text-carnival-yellow fill-carnival-yellow" />
              <Badge className={`${attraction.badgeColor} font-body font-bold border-0`}>
                {attraction.category}
              </Badge>
            </div>

            <h1 className="font-display text-foreground text-3xl md:text-5xl mb-5">
              {attraction.title} <span className="text-carnival-pink">k pronájmu</span>
            </h1>

            <p className="text-muted-foreground font-body text-lg leading-relaxed mb-6">
              {attraction.description}
            </p>

            <div className="bg-white rounded-2xl p-6 shadow-lg border border-carnival-purple/10 mb-6">
              <h2 className="font-display text-carnival-purple text-2xl mb-3">Popis atrakce</h2>
              <p className="text-muted-foreground font-body leading-relaxed text-justify">
                {attraction.longDescription || attraction.description}
              </p>
            </div>

            {attraction.techParams && (
              <div className="bg-carnival-yellow/20 rounded-2xl p-5 border border-carnival-yellow/40 mb-6">
                <div className="flex items-center gap-2 mb-2">
                  <Zap className="w-5 h-5 text-carnival-purple" />
                  <h2 className="font-display text-carnival-purple text-xl">Technické údaje</h2>
                </div>
                {attraction.techTitle && <p className="font-body font-bold text-foreground">{attraction.techTitle}</p>}
                {attraction.techSubtitle && <p className="font-body text-muted-foreground mb-2">{attraction.techSubtitle}</p>}
                <p className="font-body text-foreground">{attraction.techParams}</p>
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-3">
              <Button asChild size="lg" className="bg-carnival-purple hover:bg-carnival-purple/90 text-white font-display font-bold rounded-full">
                <Link to={`/kontakt?atrakce=${encodeURIComponent(attraction.title)}`}>
                  <Send className="w-5 h-5 mr-2" /> Poptat atrakci
                </Link>
              </Button>
              <Button asChild size="lg" className="bg-green-400 hover:bg-green-300 text-green-950 font-display font-bold rounded-full">
                <a href="tel:+420720167206">
                  <Phone className="w-5 h-5 mr-2" /> Zavolat
                </a>
              </Button>
            </div>
          </motion.div>
        </div>

        <section className="mt-14 bg-white rounded-3xl p-6 md:p-8 shadow-lg border border-border">
          <h2 className="font-display text-foreground text-2xl md:text-3xl mb-4">
            Kam se {attraction.title.toLowerCase()} hodí?
          </h2>
          <p className="text-muted-foreground font-body leading-relaxed mb-4">
            Tato atrakce je vhodná pro dětské dny, obecní slavnosti, poutě, firemní akce, narozeninové oslavy i venkovní festivaly. Vždy poradíme s umístěním, potřebným prostorem a vhodnou kombinací dalších atrakcí.
          </p>
          <p className="text-muted-foreground font-body leading-relaxed">
            Kolotoče Vocásek zajistí dovoz, montáž, obsluhu i následnou demontáž. Stačí nám poslat termín, místo konání a představu o programu.
          </p>
          <p className="text-muted-foreground font-body leading-relaxed mt-4">
            Přečtěte si, jak probíhá <Link to="/pronajem-atrakci" className="font-bold text-carnival-purple underline decoration-carnival-yellow decoration-2 underline-offset-4 hover:text-carnival-pink">pronájem atrakcí po celé České republice</Link>. Chystáte-li událost v hlavním městě, podívejte se také na <Link to="/atrakce-na-akce-praha" className="font-bold text-carnival-purple underline decoration-carnival-yellow decoration-2 underline-offset-4 hover:text-carnival-pink">pronájem atrakcí na akce v Praze</Link>.
          </p>
        </section>
      </div>
    </div>
  );
}
