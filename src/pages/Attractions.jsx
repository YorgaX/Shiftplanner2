import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import AttractionCard from "../components/attractions/AttractionCard";
import AttractionModal from "../components/attractions/AttractionModal";
import { Star } from "lucide-react";
import { attractions } from "../lib/attractions-data";
import SEO from "@/components/SEO";
import { pageSeo } from "@/lib/seo-data";

const clickableAttractions = attractions;

export default function Attractions() {
  const [selectedIndex, setSelectedIndex] = useState(null);

  return (
    <div className="py-12 md:py-20">
      <SEO {...pageSeo.attractions} />
      <AttractionModal
        attractions={clickableAttractions}
        selectedIndex={selectedIndex}
        setSelectedIndex={setSelectedIndex}
        onClose={() => setSelectedIndex(null)}
      />
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 mb-14">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <div className="flex items-center justify-center gap-2 mb-3">
            <Star className="w-5 h-5 text-carnival-yellow fill-carnival-yellow" />
            <span className="text-carnival-purple font-body font-bold text-sm uppercase tracking-widest">
              Kompletní nabídka
            </span>
            <Star className="w-5 h-5 text-carnival-yellow fill-carnival-yellow" />
          </div>
          <h1 className="font-display text-foreground text-3xl md:text-5xl mb-4">
            Naše <span className="text-carnival-pink">atrakce</span>
          </h1>
          <p className="text-muted-foreground font-body text-base md:text-lg max-w-2xl mx-auto">
            Nabízíme široký výběr pouťových atrakcí pro každou příležitost.
            Od adrenalinových zážitků po sladké pochoutky.
          </p>
          <p className="mt-4 text-muted-foreground font-body text-sm md:text-base max-w-3xl mx-auto">
            Podrobnosti o dopravě, montáži a průběhu objednávky najdete na stránce <Link to="/pronajem-atrakci" className="font-bold text-carnival-purple underline decoration-carnival-yellow decoration-2 underline-offset-4 hover:text-carnival-pink">pronájem atrakcí po celé ČR</Link>. Pořádáte-li akci v hlavním městě, prohlédněte si také <Link to="/atrakce-na-akce-praha" className="font-bold text-carnival-purple underline decoration-carnival-yellow decoration-2 underline-offset-4 hover:text-carnival-pink">atrakce na akce v Praze</Link>.
          </p>
        </motion.div>
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {attractions.map((attraction, index) => (
            <div key={attraction.title} onClick={() => setSelectedIndex(index)} className="cursor-pointer h-full">
              <AttractionCard attraction={attraction} index={index} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}