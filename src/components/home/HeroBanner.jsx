import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Star, MousePointerClick, Truck, PackageCheck, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

const steps = [
{
  number: "1",
  icon: MousePointerClick,
  title: "Pestrá nabídka atrakcí",
  description: "Vyberete si atrakci, která se hodí na Vaší akci. Nabízíme široký výběr pro děti i dospělé.",
  bg: "bg-carnival-yellow",
  iconColor: "text-carnival-purple"
},
{
  number: "2",
  icon: Truck,
  title: "Složíme a dodáme obsluhu",
  description: "Atrakci odborně připravíme na Vámi vybraném místě a dodáme proškolenou obsluhu.",
  bg: "bg-carnival-orange",
  iconColor: "text-white"
},
{
  number: "3",
  icon: PackageCheck,
  title: "Demontáž a odvoz",
  description: "Po skončení akce atrakci kompletně rozebereme a odvezeme. Jednoduše a bez starostí.",
  bg: "bg-carnival-pink",
  iconColor: "text-white"
},
{
  number: "4",
  icon: ShieldCheck,
  title: "Bezpečnost",
  description: "Máme osvědčení o bezpečnosti atrakcí a zařízení prochází pravidelnou kontrolou.",
  bg: "bg-carnival-green",
  iconColor: "text-white"
}];


export default function HeroBanner() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-carnival-purple via-primary to-carnival-pink min-h-[calc(100vh-120px)] flex items-center">
      {/* Decorative blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-10 w-32 h-32 bg-carnival-yellow/15 rounded-full blur-2xl" />
        <div className="absolute bottom-10 right-10 w-40 h-40 bg-carnival-orange/15 rounded-full blur-2xl" />
        <div className="absolute top-1/2 left-1/2 w-24 h-24 bg-carnival-pink/15 rounded-full blur-xl" />
        {[...Array(5)].map((_, i) =>
        <motion.div
          key={i}
          className="absolute w-2 h-2 bg-carnival-yellow rounded-full"
          style={{
            top: `${15 + i * 15}%`,
            left: `${5 + i * 17}%`
          }}
          animate={{ y: [0, -12, 0], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 2.5 + i * 0.5, repeat: Infinity, delay: i * 0.4 }} />

        )}
      </div>

      <div className="relative w-full px-4 md:px-8 lg:px-12 pt-3 pb-20 md:py-24 lg:py-10">
        <div className="flex flex-col lg:flex-row gap-12 md:gap-8 lg:gap-12 items-center lg:items-stretch">

          {/* LEFT — Hlavní nápis */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex-1 flex flex-col justify-center">
            
            <div className="flex items-center gap-2 mb-4">
              <Star className="w-4 h-4 text-carnival-yellow fill-carnival-yellow" />
              <span className="text-carnival-yellow font-body font-bold text-xs uppercase tracking-widest">
                Zábava pro celou rodinu
              </span>
              <Star className="w-4 h-4 text-carnival-yellow fill-carnival-yellow" />
            </div>

            <h1 className="font-display text-white text-3xl sm:text-4xl md:text-5xl xl:text-6xl leading-tight mb-4">
              PROVOZ A PRONÁJEM
              <br />
              <span className="text-carnival-yellow">POUŤOVÝCH ATRAKCÍ</span>
              <br />
              PO CELÉ ČESKÉ REPUBLICE
            </h1>

            <p className="text-white/80 font-body text-sm md:text-base mb-6 text-left leading-relaxed">
              Zajistíme kompletní zábavní program pro každou příležitost. Naše atrakce pobaví děti i dospělé. Od oslav po velké poutě, po celé České republice. Fantazii se meze nekladou! 🎈
            </p>

            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-3">
              <Button
                asChild
                size="lg"
                className="lg:hidden bg-carnival-orange text-white hover:bg-carnival-orange/90 font-display font-bold text-lg px-4 rounded-full shadow-lg shadow-black/20 border-2 border-white/40 tracking-wide">
                <Link to="/atrakce" className="flex items-center gap-2">
                  <span>🎪</span>
                  Zobrazit atrakce
                  <span>🎢</span>
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                className="bg-carnival-yellow text-carnival-purple hover:bg-carnival-yellow/90 font-display font-bold text-lg px-4 sm:px-8 rounded-full shadow-lg shadow-black/20 border-2 border-white/40 tracking-wide">
                
                <Link to="/kontakt" className="flex items-center gap-2">
                  <span>🎠</span>
                  Zaslat poptávku
                  <span>🎡</span>
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                className="bg-green-400 text-green-900 hover:bg-green-300 font-display font-bold text-lg px-4 sm:px-8 rounded-full shadow-lg shadow-black/20 border-2 border-green-200/50 tracking-wide">
                
                <a href="tel:+420720167206" className="flex items-center gap-2">
                  <span>📞</span>
                  Zavolat 😊
                </a>
              </Button>
            </div>
          </motion.div>

          {/* RIGHT — 3 kroky */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex-1 flex flex-col justify-center gap-4">
            
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-5 border border-white/20">
              <h3 className="font-display text-carnival-yellow text-xl mb-4 text-center">
                Proč si pronajmout atrakci u nás?
              </h3>
              <div className="flex flex-col gap-4">
                {steps.map((step, index) => {
                  const Icon = step.icon;
                  return (
                    <motion.div
                      key={step.number}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 + index * 0.12 }}
                      className="flex items-start gap-4">
                      
                      <div className={`w-12 h-12 ${step.bg} rounded-xl flex flex-col items-center justify-center shrink-0 shadow-md`}>
                        <span className={`font-display text-xs ${step.iconColor} leading-none mb-0.5`}>{step.number}</span>
                        <Icon className={`w-4 h-4 ${step.iconColor}`} />
                      </div>
                      <div>
                        <h4 className="font-display text-white text-base mb-0.5">{step.title}</h4>
                        <p className="text-white/70 font-body text-sm leading-snug">{step.description}</p>
                      </div>
                    </motion.div>);

                })}
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>);

}