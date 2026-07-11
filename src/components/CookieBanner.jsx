import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Cookie } from "lucide-react";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cookie_consent");
    if (!consent) setVisible(true);
  }, []);

  const accept = () => {
    localStorage.setItem("cookie_consent", "accepted");
    setVisible(false);
  };

  const decline = () => {
    localStorage.setItem("cookie_consent", "declined");
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="fixed bottom-4 left-4 right-4 md:left-auto md:right-6 md:max-w-md z-50 bg-white border border-border rounded-2xl shadow-2xl p-5"
        >
          <div className="flex items-start gap-3 mb-4">
            <Cookie className="w-6 h-6 text-carnival-yellow shrink-0 mt-0.5" />
            <div>
              <h3 className="font-display text-foreground text-base mb-1">Používáme cookies 🍪</h3>
              <p className="text-muted-foreground font-body text-sm leading-relaxed">
                Tento web používá cookies pro sledování návštěvnosti (Google Analytics). 
                Vaše data nám pomáhají web zlepšovat.
              </p>
            </div>
          </div>
          <div className="flex gap-2 justify-end">
            <Button
              variant="outline"
              size="sm"
              onClick={decline}
              className="font-body text-xs"
            >
              Odmítnout
            </Button>
            <Button
              size="sm"
              onClick={accept}
              className="bg-carnival-purple text-white hover:bg-carnival-purple/90 font-body text-xs"
            >
              Přijmout vše
            </Button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}