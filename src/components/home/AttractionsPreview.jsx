import { useState } from "react";
import { motion } from "framer-motion";
import AttractionCard from "@/components/attractions/AttractionCard";
import AttractionModal from "@/components/attractions/AttractionModal";
import { attractions } from "@/lib/attractions-data";

export default function AttractionsPreview() {
  const [selectedIndex, setSelectedIndex] = useState(null);

  return (
    <section className="py-16 md:py-24 bg-muted/50">
      <AttractionModal
        attractions={attractions}
        selectedIndex={selectedIndex}
        setSelectedIndex={setSelectedIndex}
        onClose={() => setSelectedIndex(null)} />
      
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12">
          
          <h2 className="text-slate-950 mb-3 text-2xl font-display md:text-4xl">Nabídka našich <span className="text-red-500">atrakcí</span>
          </h2>
          <p className="text-slate-600 mx-auto text-base font-body md:text-lg max-w-xl">Vyberte si atrakci pro Vaší akci ⬇️

          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {attractions.map((attraction, index) =>
          <div key={attraction.title} onClick={() => setSelectedIndex(index)} className="cursor-pointer h-full">
              <AttractionCard attraction={attraction} index={index} />
            </div>
          )}
        </div>
      </div>
    </section>);

}