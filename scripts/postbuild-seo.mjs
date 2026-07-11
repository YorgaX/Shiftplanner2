import fs from "node:fs";
import path from "node:path";

const distDir = path.resolve("dist");
const sourcePath = path.join(distDir, "index.html");
if (!fs.existsSync(sourcePath)) {
  throw new Error("Chybí dist/index.html. Nejprve spusťte Vite build.");
}

const business = {
  "@type": "LocalBusiness",
  "@id": "https://kolotocevocasek.cz/#business",
  name: "Kolotoče Vocásek",
  url: "https://kolotocevocasek.cz",
  telephone: "+420720167206",
  email: "atrakcevocasek@seznam.cz",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Bryksova 728/67",
    addressLocality: "Praha 9",
    postalCode: "19800",
    addressCountry: "CZ",
  },
};

const routes = [
  {
    route: "pronajem-atrakci",
    title: "Pronájem atrakcí po celé ČR | Kolotoče Vocásek",
    description: "Pronájem atrakcí na dětské dny, firemní akce, slavnosti, festivaly i oslavy. Doprava, montáž a obsluha po celé ČR. Nezávazná poptávka.",
    h1: "Pronájem atrakcí pro akce po celé České republice",
    breadcrumb: "Pronájem atrakcí",
    areaServed: { "@type": "Country", name: "Česká republika" },
    faq: [
      ["Kolik stojí pronájem atrakcí?", "Cena závisí na vybraných atrakcích, místě konání, délce akce, dopravě, obsluze a technických podmínkách. Po zaslání termínu a základních informací připravíme nezávaznou nabídku na míru."],
      ["Co je obvykle součástí pronájmu?", "Rozsah se domlouvá podle konkrétní atrakce. Může zahrnovat dopravu, montáž, obsluhu během akce, demontáž a odvoz. Přesný obsah nabídky vždy potvrdíme předem."],
      ["Jaké údaje potřebujete pro vytvoření nabídky?", "Nejdůležitější je termín, místo konání, typ akce, očekávaný počet a věk návštěvníků, délka programu a informace o prostoru či elektrickém připojení."],
      ["Lze pronajmout více atrakcí najednou?", "Ano. Atrakce lze kombinovat do zábavní zóny podle prostoru, typu publika a rozpočtu."],
      ["Jezdíte s atrakcemi po celé České republice?", "Ano, dopravu lze domluvit po celé České republice. Konkrétní dostupnost a cenu dopravy ověříme podle místa a termínu akce."],
    ],
    content: `
      <header><p>Zábava na míru pro každou akci</p><h1>Pronájem atrakcí pro akce po celé České republice</h1><p>Hledáte pronájem atrakcí pro dětský den, obecní slavnost, firemní akci, festival nebo soukromou oslavu? Kolotoče Vocásek přivezou vybrané atrakce na místo, zajistí montáž, domluvenou obsluhu a po skončení akce vše zase odvezou.</p></header>
      <section><h2>Atrakce k pronájmu pro děti i dospělé</h2><p>V nabídce jsou pouťové, dětské, adrenalinové i doplňkové atrakce. Vybrat lze jednu hlavní atrakci nebo sestavit celou zábavní zónu podle věku návštěvníků, velikosti prostoru, délky programu a očekávané návštěvnosti.</p></section>
      <section><h2>Pronájem atrakcí podle typu akce</h2><ul><li>Dětské dny, školy a rodinné akce</li><li>Firemní akce a family day</li><li>Obecní slavnosti, poutě a festivaly</li><li>Narozeniny a soukromé oslavy</li></ul></section>
      <section><h2>Oblíbené atrakce k pronájmu</h2><ul><li><a href="/atrakce/poutova-strelnice">Pouťová střelnice</a></li><li><a href="/atrakce/bungee-jumping">Bungee Jumping</a></li><li><a href="/atrakce/detske-nafukovaci-atrakce">Dětské nafukovací atrakce</a></li><li><a href="/atrakce/vodni-aquazorbing">Vodní aquazorbing</a></li><li><a href="/atrakce/silovy-trenazer-boxer">Silový trenažér Boxer</a></li><li><a href="/atrakce/cukrova-vata">Cukrová vata</a></li></ul></section>
      <section><h2>Jak probíhá pronájem atrakcí</h2><ol><li>Pošlete termín, místo konání, typ akce a počet návštěvníků.</li><li>Doporučíme atrakce a ověříme prostor, povrch, elektřinu a příjezd.</li><li>Domluvíme dopravu, montáž, provoz, obsluhu a demontáž.</li><li>V den akce atrakce připravíme a po skončení odvezeme.</li></ol></section>
      <section><h2>Atrakce po celé České republice</h2><p>Dopravu lze domluvit do Prahy, Středočeského kraje i dalších regionů Čech, Moravy a Slezska. Konkrétní dostupnost a podmínky ověříme podle místa, termínu a zvolených atrakcí.</p></section>`,
  },
  {
    route: "atrakce-na-akce-praha",
    title: "Atrakce na akce Praha | Pronájem atrakcí – Kolotoče Vocásek",
    description: "Atrakce na akce v Praze s dovozem, montáží a obsluhou. Pouťová střelnice, bungee jumping, nafukovací atrakce, aquazorbing, cukrová vata, DJ a další program.",
    h1: "Atrakce na akce v Praze",
    breadcrumb: "Atrakce na akce Praha",
    areaServed: [{ "@type": "City", name: "Praha" }, { "@type": "AdministrativeArea", name: "Středočeský kraj" }],
    faq: [
      ["Jaké atrakce jsou nejvhodnější na akci v Praze?", "Záleží na věku návštěvníků, prostoru a typu akce. Pro děti se často hodí nafukovací atrakce, cukrová vata, ledové tříště nebo malá střelnice. Pro firemní a větší veřejné akce lze přidat bungee jumping, pouťovou střelnici, Boxer, DJ a ozvučení."],
      ["Zajišťujete dopravu, montáž a obsluhu atrakcí?", "Ano. Po dohodě zajistíme dopravu na místo, bezpečnou montáž, obsluhu během akce i následnou demontáž a odvoz."],
      ["Kolik prostoru a elektřiny atrakce potřebují?", "Každá atrakce má jiné požadavky. U konkrétní sestavy předem sdělíme potřebné rozměry, příkon a vhodný povrch."],
      ["Kolik stojí pronájem atrakcí v Praze?", "Cena se odvíjí od vybraných atrakcí, délky akce, dopravy, obsluhy a technických podmínek. Po zaslání termínu a základních informací připravíme nezávaznou nabídku na míru."],
    ],
    content: `
      <header><p>Pronájem atrakcí Praha</p><h1>Atrakce na akce v Praze</h1><p>Hledáte atrakce na akci v Praze? Kolotoče Vocásek zajistí zábavní program pro dětské dny, firemní family day, městské slavnosti, školy, festivaly i soukromé oslavy. Atrakce přivezeme, připravíme, zajistíme obsluhu a po skončení akce odvezeme.</p></header>
      <section><h2>Pronájem atrakcí pro akce v Praze</h2><p>Pro rodinné a dětské akce doporučujeme nafukovací atrakce, cukrovou vatu, ledové tříště, malou střelnici nebo vodní aquazorbing. Na firemní akce, teambuildingy a větší slavnosti se hodí pouťová střelnice, bungee jumping, silový trenažér Boxer, DJ servis i občerstvení.</p></section>
      <section><h2>Doprava, montáž a obsluha</h2><p>Korespondenční adresu máme v Praze 9 a dopravu lze domluvit do všech pražských městských částí i do okolí Prahy. Předem ověříme příjezd, rozměry prostoru, povrch, elektrické připojení a další technické podmínky.</p></section>
      <section><h2>Doporučené atrakce na akce v Praze</h2><ul><li><a href="/atrakce/poutova-strelnice">Pouťová střelnice</a></li><li><a href="/atrakce/bungee-jumping">Bungee Jumping</a></li><li><a href="/atrakce/detske-nafukovaci-atrakce">Dětské nafukovací atrakce</a></li><li><a href="/atrakce/cukrova-vata">Cukrová vata</a></li><li><a href="/atrakce/ozvuceni-a-djing">Ozvučení a DJing</a></li></ul></section>
      <section><h2>Jak probíhá pronájem atrakcí</h2><ol><li>Pošlete termín, místo konání, typ akce a počet návštěvníků.</li><li>Doporučíme atrakce a ověříme prostor, elektřinu a příjezd.</li><li>Domluvíme dopravu, montáž a rozsah obsluhy.</li><li>Po akci atrakce demontujeme a odvezeme.</li></ol></section>`,
  },
];

function createJsonLd(config, canonical) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${canonical}#service`,
        name: config.h1,
        description: config.description,
        url: canonical,
        provider: business,
        areaServed: config.areaServed,
        serviceType: "Pronájem pouťových a zábavních atrakcí",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Úvod", item: "https://kolotocevocasek.cz" },
          { "@type": "ListItem", position: 2, name: config.breadcrumb, item: canonical },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: config.faq.map(([question, answer]) => ({
          "@type": "Question",
          name: question,
          acceptedAnswer: { "@type": "Answer", text: answer },
        })),
      },
    ],
  };
}

function renderStaticContent(config) {
  return `
<main style="max-width:1100px;margin:40px auto;padding:0 20px;font-family:Arial,sans-serif;line-height:1.65;color:#2f2140">
  <nav aria-label="Drobečková navigace"><a href="/">Úvod</a> / ${config.breadcrumb}</nav>
  <article>
    ${config.content}
    <section><h2>Časté dotazy</h2>${config.faq.map(([q, a]) => `<h3>${q}</h3><p>${a}</p>`).join("")}</section>
    <p><a href="/kontakt">Zaslat nezávaznou poptávku</a> · <a href="tel:+420720167206">+420 720 167 206</a></p>
  </article>
</main>`;
}

for (const config of routes) {
  const canonical = `https://kolotocevocasek.cz/${config.route}`;
  const jsonLd = createJsonLd(config, canonical);
  const staticContent = renderStaticContent(config);
  let html = fs.readFileSync(sourcePath, "utf8");

  html = html
    .replace(/<title>.*?<\/title>/s, `<title>${config.title}</title>`)
    .replace(/<meta name="description" content="[^"]*"\s*\/>/, `<meta name="description" content="${config.description}" />`)
    .replace(/<link rel="canonical" href="[^"]*"\s*\/>/, `<link rel="canonical" href="${canonical}" />`)
    .replace(/<meta property="og:title" content="[^"]*"\s*\/>/, `<meta property="og:title" content="${config.title}" />`)
    .replace(/<meta property="og:description" content="[^"]*"\s*\/>/, `<meta property="og:description" content="${config.description}" />`)
    .replace(/<meta property="og:url" content="[^"]*"\s*\/>/, `<meta property="og:url" content="${canonical}" />`)
    .replace(/<meta name="twitter:title" content="[^"]*"\s*\/>/, `<meta name="twitter:title" content="${config.title}" />`)
    .replace(/<meta name="twitter:description" content="[^"]*"\s*\/>/, `<meta name="twitter:description" content="${config.description}" />`)
    .replace("</head>", `  <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${staticContent}</div>`);

  const targetDir = path.join(distDir, config.route);
  fs.mkdirSync(targetDir, { recursive: true });
  fs.writeFileSync(path.join(targetDir, "index.html"), html);
  console.log(`SEO HTML vytvořeno: dist/${config.route}/index.html`);
}
