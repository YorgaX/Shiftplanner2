import React from "react";
import { motion } from "framer-motion";
import { MousePointerClick, Truck, PackageCheck, Phone, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const steps = [
  {
    number: "1",
    icon: MousePointerClick,
    title: "Vyberte si atrakci",
    description:
      "Vyberete si u nás atrakci, která se hodí na Vaší akci. Nabízíme široký výběr pro děti i dospělé.",
    bg: "bg-carnival-yellow",
    iconColor: "text-carnival-purple",
  },
  {
    number: "2",
    icon: Truck,
    title: "Složíme a dodáme obsluhu",
    description:
      "Atrakci na Vámi vybraném místě odborně složíme a dodáme proškolenou obsluhu. O nic se nestaráte.",
    bg: "bg-carnival-pink",
    iconColor: "text-white",
  },
  {
    number: "3",
    icon: PackageCheck,
    title: "Demontáž a odvoz",
    description:
      "Po skončení akce kompletně demontujeme a odvezeme. Jednoduše a bez starostí.",
    bg: "bg-carnival-orange",
    iconColor: "text-white",
  },
  {
    number: "4",
    icon: ShieldCheck,
    title: "Bezpečnost na prvním místě",
    description:
      "Všechny atrakce pravidelně kontrolujeme a splňují přísné bezpečnostní normy. Proškolená obsluha dohlíží na bezpečný provoz po celou dobu akce.",
    bg: "bg-carnival-green",
    iconColor: "text-white",
  },
];

export default function StepsSection() {
  return (
    <section className="py-8 md:py-12 bg-background">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-8"
        >
          <h2 className="font-display text-foreground text-2xl md:text-3xl mb-1">
            Proč si pronajmout atrakci{" "}
            <span className="text-carnival-yellow">u nás?</span>
          </h2>
          <p className="text-muted-foreground font-body text-sm md:text-base max-w-xl mx-auto">
            Čtyři důvody, proč si vybrat právě nás
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.12, duration: 0.4 }}
              >
                <div className="bg-card rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300 border border-border p-6 flex gap-5 items-start h-full">
                  <div className={`w-14 h-14 ${step.bg} rounded-2xl flex flex-col items-center justify-center shrink-0 shadow`}>
                    <span className={`font-display text-xs ${step.iconColor} leading-none mb-0.5`}>{step.number}</span>
                    <Icon className={`w-5 h-5 ${step.iconColor}`} />
                  </div>
                  <div>
                    <h3 className="font-display text-foreground text-base mb-1">
                      {step.title}
                    </h3>
                    <p className="text-muted-foreground font-body text-sm leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-8 flex flex-col sm:flex-row gap-3 justify-center items-center"
        >
          <Button
            asChild
            size="lg"
            className="bg-carnival-purple hover:bg-carnival-purple/90 text-white font-body font-bold rounded-full px-8 shadow-lg"
          >
            <Link to="/kontakt">
              <Phone className="w-4 h-4 mr-2" />
              Nezávazně poptat
            </Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-2 border-carnival-purple text-carnival-purple hover:bg-carnival-purple/5 font-body font-bold rounded-full px-8"
          >
            <Link to="/atrakce">Prohlédnout atrakce</Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}