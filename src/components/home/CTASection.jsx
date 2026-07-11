import React from "react";
import { motion } from "framer-motion";
import { Phone, PartyPopper } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function CTASection() {
  return (
    <section className="py-16 md:py-20 bg-gradient-to-r from-carnival-purple via-carnival-pink to-carnival-orange relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/3" />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 md:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <PartyPopper className="w-12 h-12 text-carnival-yellow mx-auto mb-4" />
          <h2 className="font-display text-white text-2xl md:text-4xl mb-4">
            Chystáte akci?
          </h2>
          <p className="text-white/80 font-body text-base md:text-lg mb-8 max-w-2xl mx-auto">
            Kontaktujte nás a společně naplánujeme ten nejlepší zábavní program
            pro vaši firemní akci, obecní slavnost nebo soukromou oslavu.
          </p>
          <Button
            size="lg"
            className="bg-carnival-yellow text-carnival-purple hover:bg-carnival-yellow/90 font-body font-bold text-base px-8 rounded-full shadow-lg"
            onClick={() => window.location.href = 'tel:+420720167206'}
          >
            <Phone className="w-5 h-5 mr-2" />
            Kontaktujte nás
          </Button>
        </motion.div>
      </div>
    </section>
  );
}