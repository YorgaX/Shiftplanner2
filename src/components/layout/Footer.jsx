import React from "react";
import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";
import { eventLandingPages } from "@/lib/seo-data";

export default function Footer() {
  return (
    <footer className="bg-carnival-purple text-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {/* Brand */}
          <div className="text-left">
            <h3 className="font-display text-carnival-yellow text-xl mb-3">
              KOLOTOČE VOCÁSEK
            </h3>
            <div className="text-white/70 font-body text-sm leading-relaxed mb-3">
              <p className="font-bold">Korespondenční Adresa:</p>
              <p>Bryksova 728/67</p>
              <p>Praha 9 19800</p>
              <p>IČO: 21141916</p>
            </div>
            <p className="text-white/70 font-body text-sm leading-relaxed">
              Provoz a pronájem pouťových atrakcí po celé České republice. Zábava pro děti i dospělé na každé akci.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col items-center text-center">
            <div>
              <h4 className="font-display text-carnival-yellow text-xl mb-3">
                Rychlé odkazy
              </h4>
              <ul className="space-y-2">
                <li>
                  <Link to="/" onClick={() => window.scrollTo(0, 0)} className="text-white/70 hover:text-carnival-yellow transition-colors text-sm font-body">
                    Úvod
                  </Link>
                </li>
                <li>
                  <Link to="/atrakce" className="text-white/70 hover:text-carnival-yellow transition-colors text-sm font-body">
                    Naše atrakce
                  </Link>
                </li>
                <li>
                  <Link to="/kontakt" className="text-white/70 hover:text-carnival-yellow transition-colors text-sm font-body">
                    Kontakt
                  </Link>
                </li>
              </ul>

              <h4 className="font-display text-carnival-yellow text-lg mt-6 mb-3">
                Atrakce podle akce
              </h4>
              <ul className="space-y-2">
                {eventLandingPages.map((page) => (
                  <li key={page.slug}>
                    <Link to={`/${page.slug}`} className="text-white/70 hover:text-carnival-yellow transition-colors text-sm font-body">
                      {page.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contact */}
          <div className="flex flex-col items-center text-center md:items-end md:text-right md:pr-4">
            <h4 className="font-display text-carnival-yellow text-xl mb-3 md:-translate-x-8">
              Kontakt
            </h4>
            <ul className="space-y-3 flex flex-col items-center md:items-end pl-1 ml-1">
              <li>
                <a href="tel:+420720167206" className="flex items-center gap-2 text-white/70 hover:text-carnival-yellow transition-colors text-sm font-body cursor-pointer">
                  <Phone className="w-4 h-4 text-carnival-yellow" />
                  +420 720 167 206
                </a>
              </li>
              <li>
                <a href="mailto:atrakcevocasek@seznam.cz" className="flex items-center gap-2 text-white/70 hover:text-carnival-yellow transition-colors text-sm font-body cursor-pointer">
                  <Mail className="w-4 h-4 text-carnival-yellow" />
                  atrakcevocasek@seznam.cz
                </a>
              </li>
              <li>
                <a href="https://maps.google.com/?q=Bryksova+728/67+Praha+9" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-white/70 hover:text-carnival-yellow transition-colors text-sm font-body cursor-pointer">
                  <MapPin className="w-4 h-4 text-carnival-yellow" />
                  Česká republika
                </a>
              </li>
            </ul>
          </div>


        </div>

        <div className="mt-10 pt-6 border-t border-white/10 text-center">
          <p className="text-white/50 text-xs font-body">
            © {new Date().getFullYear()} Kolotoče Vocásek | Web vytvořil Jiří Karmazin
          </p>
        </div>
      </div>
    </footer>);

}