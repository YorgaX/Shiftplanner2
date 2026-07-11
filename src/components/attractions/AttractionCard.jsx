import React from "react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { slugify } from "@/lib/slugify";

export default function AttractionCard({ attraction, index }) {
  const detailPath = `/atrakce/${slugify(attraction.title)}`;
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="group h-full"
    >
      <div className="bg-card rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-border h-full flex flex-col">
        {/* Image */}
        <div className="relative h-56 overflow-hidden bg-black/5">
          {attraction.cardImageMode === "contain" && (
            <img
              src={attraction.image}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 h-full w-full scale-110 object-cover blur-xl opacity-45"
            />
          )}
          <img
            src={attraction.image}
            alt={`${attraction.title} k pronájmu – Kolotoče Vocásek`}
            className={
              attraction.cardImageMode === "contain"
                ? "relative z-[1] w-full h-full object-contain p-1 group-hover:scale-[1.02] transition-transform duration-500"
                : "relative z-[1] w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            }
          />
          <div className="absolute z-[2] top-3 right-3">
            <Badge className={`${attraction.badgeColor} font-body font-bold text-xs border-0`}>
              {attraction.category}
            </Badge>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 flex flex-col flex-1">
          <h3 className="font-display text-foreground text-xl mb-2">
            {attraction.title}
          </h3>
          <p className="text-muted-foreground font-body text-sm leading-relaxed flex-1">
            {attraction.description}
          </p>
          <Link
            to={detailPath}
            onClick={(event) => event.stopPropagation()}
            className="mt-4 inline-flex items-center justify-center rounded-full bg-carnival-purple px-4 py-2 text-sm font-body font-bold text-white hover:bg-carnival-purple/90 transition-colors"
          >
            Detail atrakce
          </Link>
        </div>
      </div>
    </motion.div>
  );
}