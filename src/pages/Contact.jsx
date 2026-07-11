import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Phone, Mail, MapPin, Send, Star, CalendarDays, Users, PartyPopper } from "lucide-react";
import { toast } from "sonner";
import { useLocation } from "react-router-dom";
import SEO from "@/components/SEO";
import { pageSeo } from "@/lib/seo-data";

const initialForm = {
  name: "",
  phone: "",
  email: "",
  eventDate: "",
  eventPlace: "",
  attraction: "",
  visitors: "",
  message: "",
};

const encode = (data) => new URLSearchParams(data).toString();

export default function Contact() {
  const location = useLocation();
  const [form, setForm] = useState(initialForm);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const attractionFromUrl = params.get("atrakce");
    if (attractionFromUrl) {
      setForm((prev) => ({ ...prev, attraction: attractionFromUrl }));
    }
  }, [location.search]);

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const cleanedForm = Object.fromEntries(
      Object.entries(form).map(([key, value]) => [key, typeof value === "string" ? value.trim() : value])
    );

    if (!cleanedForm.name || !cleanedForm.phone || !cleanedForm.eventPlace || !cleanedForm.message) {
      toast.error("Vyplňte prosím jméno, telefon, místo konání a zprávu.");
      return;
    }

    setSending(true);
    setSent(false);

    try {
      await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encode({
          "form-name": "poptavka-vocasek",
          "bot-field": "",
          ...cleanedForm,
        }),
      });

      toast.success("Poptávka byla odeslána! Brzy se vám ozveme.");
      setSent(true);
      setForm(initialForm);
    } catch (error) {
      toast.error("Poptávku se nepodařilo odeslat. Zkuste to prosím znovu nebo zavolejte.");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="py-12 md:py-20">
      <SEO {...pageSeo.contact} />
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-14"
        >
          <div className="flex items-center justify-center gap-2 mb-3">
            <Star className="w-5 h-5 text-carnival-yellow fill-carnival-yellow" />
            <span className="text-carnival-purple font-body font-bold text-sm uppercase tracking-widest">
              Nezávazná poptávka
            </span>
            <Star className="w-5 h-5 text-carnival-yellow fill-carnival-yellow" />
          </div>
          <h1 className="font-display text-foreground text-3xl md:text-5xl mb-4">
            <span className="text-carnival-pink">Kontaktujte</span> nás
          </h1>
          <div className="max-w-3xl mx-auto leading-relaxed text-center">
            <p className="text-muted-foreground font-body text-lg md:text-xl mb-1">
              <span className="text-carnival-purple font-bold">🎪 Rádi vám poradíme s výběrem atrakcí</span>
            </p>
            <p className="text-muted-foreground font-body text-base md:text-lg mb-1">
              a <span className="text-carnival-pink font-bold">připravíme nabídku na míru</span>
            </p>
            <p className="text-muted-foreground font-body text-sm md:text-base">
              pro vaši akci.
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="order-2 lg:order-1"
          >
            <div className="bg-gradient-to-br from-carnival-purple to-carnival-pink rounded-2xl p-8 md:p-10 text-white h-full shadow-xl">
              <h3 className="font-display text-carnival-yellow text-2xl mb-6">
                Kontaktní údaje
              </h3>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-carnival-yellow" />
                  </div>
                  <div>
                    <p className="font-body font-bold text-sm text-white/60 uppercase tracking-wider mb-1">Telefon</p>
                    <p className="font-body font-bold text-lg">+420 720 167 206</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-carnival-yellow" />
                  </div>
                  <div>
                    <p className="font-body font-bold text-sm text-white/60 uppercase tracking-wider mb-1">E-mail</p>
                    <p className="font-body font-bold text-lg">atrakcevocasek@seznam.cz</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-carnival-yellow" />
                  </div>
                  <div>
                    <p className="font-body font-bold text-sm text-white/60 uppercase tracking-wider mb-1">Oblast</p>
                    <p className="font-body font-bold text-lg">Přijedeme kamkoliv po celé České republice 🇨🇿</p>
                  </div>
                </div>
              </div>

              <div className="mt-10 pt-6 border-t border-white/10">
                <p className="text-white/75 font-body text-sm leading-relaxed">
                  Provozujeme pouťové atrakce po celé ČR. Rádi přijedeme kamkoli —
                  na obecní slavnosti, firemní akce, narozeninové oslavy i festivaly.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Netlify Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="order-1 lg:order-2"
          >
            <form
              name="poptavka-vocasek"
              method="POST"
              data-netlify="true"
              onSubmit={handleSubmit}
              className="bg-white rounded-2xl p-6 md:p-8 shadow-xl border border-carnival-purple/10 h-full"
            >
              <input type="hidden" name="form-name" value="poptavka-vocasek" />
              <p className="hidden" aria-hidden="true">
                <label>
                  Toto pole nevyplňujte: <input name="bot-field" tabIndex="-1" autoComplete="off" />
                </label>
              </p>

              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-carnival-yellow/30 flex items-center justify-center">
                  <PartyPopper className="w-6 h-6 text-carnival-purple" />
                </div>
                <div>
                  <h2 className="font-display text-foreground text-2xl">Poptávkový formulář</h2>
                  <p className="font-body text-sm text-muted-foreground">Napište nám pár údajů a ozveme se zpátky.</p>
                </div>
              </div>

              {sent && (
                <div className="mb-5 rounded-xl bg-green-50 border border-green-200 px-4 py-3 text-green-800 font-body text-sm">
                  Děkujeme, poptávka byla odeslána. Brzy se vám ozveme.
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Jméno a příjmení *</Label>
                  <Input
                    id="name"
                    name="name"
                    value={form.name}
                    onChange={(e) => updateField("name", e.target.value)}
                    required
                    minLength={2}
                    placeholder="Jan Novák"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">Telefon *</Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => updateField("phone", e.target.value)}
                    required
                    minLength={9}
                    placeholder="+420 777 123 456"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">E-mail</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={(e) => updateField("email", e.target.value)}
                    placeholder="vas@email.cz"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="eventDate" className="flex items-center gap-1">
                    <CalendarDays className="w-4 h-4" /> Termín akce
                  </Label>
                  <Input
                    id="eventDate"
                    name="eventDate"
                    type="date"
                    value={form.eventDate}
                    onChange={(e) => updateField("eventDate", e.target.value)}
                  />
                </div>

                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="eventPlace">Místo konání *</Label>
                  <Input
                    id="eventPlace"
                    name="eventPlace"
                    value={form.eventPlace}
                    onChange={(e) => updateField("eventPlace", e.target.value)}
                    required
                    placeholder="Město, obec nebo areál"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="attraction">Požadovaná atrakce</Label>
                  <Input
                    id="attraction"
                    name="attraction"
                    value={form.attraction}
                    onChange={(e) => updateField("attraction", e.target.value)}
                    placeholder="Např. střelnice, bungee, vláček…"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="visitors" className="flex items-center gap-1">
                    <Users className="w-4 h-4" /> Počet návštěvníků
                  </Label>
                  <Input
                    id="visitors"
                    name="visitors"
                    value={form.visitors}
                    onChange={(e) => updateField("visitors", e.target.value)}
                    placeholder="Např. 100–200 lidí"
                  />
                </div>

                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="message">Zpráva *</Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={form.message}
                    onChange={(e) => updateField("message", e.target.value)}
                    required
                    minLength={10}
                    rows={5}
                    placeholder="Napište nám, jakou akci plánujete a co byste potřebovali zajistit."
                  />
                </div>
              </div>

              <Button
                type="submit"
                disabled={sending}
                className="mt-6 w-full bg-carnival-purple hover:bg-carnival-purple/90 text-white font-display font-bold text-lg rounded-full py-6 shadow-lg"
              >
                <Send className="w-5 h-5 mr-2" />
                {sending ? "Odesílám…" : "Zaslat poptávku"}
              </Button>

              <p className="mt-4 text-center text-xs text-muted-foreground font-body">
                Odesláním formuláře odešlete poptávku přes Netlify Forms.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
