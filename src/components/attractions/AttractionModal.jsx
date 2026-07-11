import React from "react";
import { X, ChevronLeft, ChevronRight, Phone, Mail } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import ImageGallery from "./ImageGallery";

export default function AttractionModal({ attractions, selectedIndex, setSelectedIndex, onClose }) {
  if (selectedIndex === null || selectedIndex === undefined) return null;

  const attraction = attractions[selectedIndex];
  if (!attraction) return null;

  const total = attractions.length;
  const hasPrev = selectedIndex > 0;
  const hasNext = selectedIndex < total - 1;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={onClose}>
      
      <div
        className="bg-card rounded-3xl overflow-hidden shadow-2xl max-w-lg w-full border border-border relative max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}>
        
        {/* Image */}
        <div className="relative h-80">
          {attraction.images && attraction.images.length > 0 ?
          <ImageGallery images={attraction.images} title={attraction.title} /> :

          <img
            src={attraction.image}
            alt={`${attraction.title} – detail atrakce`}
            className="w-full h-full object-contain" />

          }
          <div className="absolute top-3 right-3">
            <Badge className={`${attraction.badgeColor} font-body font-bold text-xs border-0`}>
              {attraction.category}
            </Badge>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="absolute top-3 left-3 bg-black/40 hover:bg-black/60 text-white rounded-full p-1.5 transition-colors">
            
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-3 overflow-y-auto">
          <h2 className="font-display text-foreground text-2xl mb-2">{attraction.title}</h2>
          {attraction.techTitle &&
            <div className="mb-3">
              <p className="text-sm font-body font-bold">{attraction.techTitle}</p>
              {attraction.techSubtitle && <p className="text-sm">{attraction.techSubtitle}</p>}
            </div>
          }
          <p className="text-muted-foreground font-body text-sm leading-relaxed text-justify hyphens-auto">
            {attraction.longDescription || attraction.description}
          </p>
          {attraction.techParams &&
            <div className="mt-3">
              <p className="text-sm font-body font-bold text-foreground">{attraction.techParamsTitle || "Technické údaje:"} <span className="font-normal text-muted-foreground">(příkon atrakce a rozměry)</span></p>
              <p className="text-foreground text-sm">{attraction.techParams}</p>
            </div>
          }
        </div>

        {/* Footer — always visible */}
        <div className="px-3 py-3 border-t border-border flex items-center justify-between gap-1">
          <button
            type="button"
            onClick={() => setSelectedIndex(selectedIndex - 1)}
            disabled={!hasPrev}
            className="flex items-center gap-0.5 text-xs font-body font-bold text-carnival-purple hover:text-carnival-pink transition-colors disabled:opacity-30 disabled:cursor-default disabled:pointer-events-none shrink-0">
            <ChevronLeft className="w-4 h-4" /> <span className="hidden sm:inline">Předchozí</span><span className="sm:hidden">Před.</span>
          </button>

          <div className="flex items-center gap-1.5 mx-auto">
            <a
              href="tel:+420720167206"
              className="inline-flex items-center justify-center gap-1 bg-carnival-purple text-white font-body font-bold text-xs px-2.5 py-1.5 rounded-lg hover:bg-carnival-purple/90 transition-colors">
              <Phone className="w-3.5 h-3.5" /> <span className="hidden sm:inline">Telefon</span><span className="sm:hidden">Tel.</span>
            </a>
            <a
              href="mailto:atrakcevocasek@seznam.cz"
              className="inline-flex items-center justify-center gap-1 bg-carnival-yellow text-carnival-purple font-body font-bold text-xs px-2.5 py-1.5 rounded-lg hover:bg-carnival-yellow/90 transition-colors">
              <Mail className="w-3.5 h-3.5" /> Email
            </a>
          </div>

          <button
            type="button"
            onClick={() => setSelectedIndex(selectedIndex + 1)}
            disabled={!hasNext}
            className="flex items-center gap-0.5 text-xs font-body font-bold text-carnival-purple hover:text-carnival-pink transition-colors disabled:opacity-30 disabled:cursor-default disabled:pointer-events-none shrink-0">
            <span className="hidden sm:inline">Další</span><span className="sm:hidden">Další</span> <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>);

}