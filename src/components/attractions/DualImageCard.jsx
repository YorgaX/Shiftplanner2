import React from "react";
import { motion } from "framer-motion";

export default function DualImageCard({ image1, image2, title, description, badgeColor, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="group cursor-pointer"
    >
      <div className="bg-white rounded-2xl overflow-hidden shadow-lg transition-all hover:shadow-xl h-full flex flex-col">
        {/* Dual Image Container */}
        <div className="grid grid-cols-2 gap-0 h-56">
          <div className="relative overflow-hidden">
            <img
              src={image1}
              alt={title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
          </div>
          <div className="relative overflow-hidden">
            <img
              src={image2}
              alt={title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
          </div>
        </div>

        {/* Content */}
        <div className="p-6 flex flex-col flex-1">
          <h3 className="font-display text-foreground text-xl mb-2">
            {title}
          </h3>
          <p className="text-muted-foreground text-sm leading-relaxed flex-1">
            {description}
          </p>
        </div>
      </div>
    </motion.div>
  );
}