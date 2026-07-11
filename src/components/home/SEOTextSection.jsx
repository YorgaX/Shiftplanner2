import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { CheckCircle2, MapPin, Sparkles } from "lucide-react";
import { eventLandingPages } from "@/lib/seo-data";

const benefits = [
  "pouťové atrakce s dovozem, montáží a obsluhou",
  "program pro dětské dny, obecní slavnosti, firemní akce i oslavy",
  "působnost po celé České republice",
  "pomoc s výběrem atrakcí podle prostoru, věku návštěvníků a typu akce",
];

export default function SEOTextSection() {
  return (
    <section className="py-14 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-5 h-5 text-carnival-yellow fill-carnival-yellow" />
              <span className="text-carnival-purple font-body font-bold text-sm uppercase tracking-widest">Pronájem atrakcí na akce</span>
            </div>
            <h2 className="font-display text-foreground text-2xl md:text-4xl mb-4">
              Pouťové atrakce pro děti i dospělé po celé ČR
            </h2>
            <p className="text-muted-foreground font-body text-base md:text-lg leading-relaxed mb-5">
              Kolotoče Vocásek zajišťují provoz a pronájem pouťových atrakcí pro obce, školy, firmy, spolky i soukromé pořadatele. Přivezeme zábavu na dětský den, obecní slavnost, firemní family day, narozeninovou oslavu, festival i venkovní kulturní akci.
            </p>
            <p className="text-muted-foreground font-body text-base leading-relaxed">
              V nabídce najdete pouťovou střelnici, bungee jumping, vodní aquazorbing, nafukovací atrakce, cukrovou vatu, ledové tříště, pouťové cukrovinky, ozvučení i DJ servis. Vše připravíme tak, aby měl pořadatel co nejméně starostí.
            </p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
            <div className="bg-muted/60 rounded-3xl p-6 md:p-8 border border-border shadow-sm">
              <h3 className="font-display text-carnival-purple text-2xl mb-5 flex items-center gap-2">
                <MapPin className="w-6 h-6" /> Co zajistíme
              </h3>
              <ul className="space-y-4 mb-7">
                {benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3 text-muted-foreground font-body">
                    <CheckCircle2 className="w-5 h-5 text-carnival-green shrink-0 mt-0.5" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-2">
                {eventLandingPages.map((page) => (
                  <Link
                    key={page.slug}
                    to={`/${page.slug}`}
                    className="rounded-full bg-white px-4 py-2 text-sm font-body font-bold text-carnival-purple border border-carnival-purple/15 hover:bg-carnival-yellow/30 transition-colors"
                  >
                    {page.title}
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
