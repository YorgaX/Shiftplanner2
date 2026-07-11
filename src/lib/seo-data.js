import { slugify } from "./slugify";
import { attractions } from "./attractions-data";

export const SITE_URL = "https://kolotocevocasek.cz";
export const SITE_NAME = "Kolotoče Vocásek";
export const CONTACT_PHONE = "+420720167206";
export const CONTACT_EMAIL = "atrakcevocasek@seznam.cz";
export const INSTAGRAM_URL = "https://www.instagram.com/atrakce_kolotoce_av/";
export const LOGO_URL = "https://media.base44.com/images/public/69beaed509cde037121c999a/7d3ce24cb_Gemini_Generated_Image_qqr1haqqr1haqqr1.png";

export const pageSeo = {
  home: {
    path: "/",
    title: "Kolotoče Vocásek | Pouťové a zábavní atrakce po celé ČR",
    description:
      "Pronájem pouťových atrakcí pro obecní slavnosti, dětské dny, firemní akce, oslavy i festivaly. Střelnice, bungee jumping, aquazorbing, cukrová vata a další atrakce po celé ČR.",
    keywords:
      "pronájem pouťových atrakcí, pouťové atrakce pronájem, atrakce na dětský den, atrakce na obecní slavnosti, Kolotoče Vocásek",
  },
  attractions: {
    path: "/atrakce",
    title: "Nabídka atrakcí k pronájmu | Kolotoče Vocásek",
    description:
      "Kompletní nabídka pouťových atrakcí k pronájmu: pouťová střelnice, bungee jumping, aquazorbing, nafukovací atrakce, cukrová vata, ledové tříště, DJ a ozvučení.",
    keywords:
      "pouťové atrakce, pronájem atrakcí, pouťová střelnice, bungee jumping pronájem, cukrová vata na akci, nafukovací atrakce",
  },
  contact: {
    path: "/kontakt",
    title: "Nezávazná poptávka atrakcí | Kolotoče Vocásek",
    description:
      "Pošlete nezávaznou poptávku na pronájem pouťových atrakcí. Přijedeme na dětské dny, obecní slavnosti, firemní akce, oslavy i festivaly po celé České republice.",
    keywords:
      "poptávka atrakcí, pronájem atrakcí kontakt, Kolotoče Vocásek kontakt, atrakce na akci poptávka",
  },
};

export const eventLandingPages = [
  {
    slug: "pronajem-atrakci",
    title: "Pronájem atrakcí",
    seoTitle: "Pronájem atrakcí po celé ČR | Kolotoče Vocásek",
    h1: "Pronájem atrakcí pro akce po celé České republice",
    eyebrow: "Zábava na míru pro každou akci",
    description:
      "Pronájem atrakcí na dětské dny, firemní akce, slavnosti, festivaly i oslavy. Doprava, montáž a obsluha po celé ČR. Nezávazná poptávka.",
    keywords:
      "pronájem atrakcí, atrakce k pronájmu, zábavní atrakce pronájem, pouťové atrakce pronájem, atrakce na akce",
    intro:
      "Hledáte spolehlivý pronájem atrakcí pro dětský den, obecní slavnost, firemní akci, festival nebo soukromou oslavu? Kolotoče Vocásek přivezou vybrané atrakce na místo, zajistí montáž, domluvenou obsluhu a po skončení akce vše zase odvezou.",
    sections: [
      "Vyberete si z pouťových, dětských, adrenalinových i doplňkových atrakcí. Nabídku lze sestavit jako jednu hlavní atrakci nebo jako kompletní zábavní zónu.",
      "Pomůžeme sladit výběr s věkem návštěvníků, velikostí prostoru, povrchem, dostupnou elektřinou, délkou programu a očekávanou návštěvností.",
      "Atrakce vozíme po celé České republice. Konkrétní dopravu, čas příjezdu, montáž, provoz a demontáž domluvíme předem podle místa a charakteru akce.",
    ],
    suitableAttractions: [
      "Pouťová střelnice",
      "Bungee Jumping",
      "Dětské nafukovací atrakce",
      "Vodní Aquazorbing",
      "Silový Trenažer – Boxer",
      "Cukrová vata",
    ],
    seoDetails: {
      badges: ["Působnost po celé ČR", "Montáž a obsluha", "Nezávazná poptávka"],
      programEyebrow: "Atrakce podle typu akce",
      programTitle: "Pronájem atrakcí pro děti, firmy, obce i soukromé akce",
      programDescription:
        "Každá událost má jiné návštěvníky, prostor i rozpočet. Proto doporučíme skladbu atrakcí podle konkrétního zadání, ne podle univerzálního balíčku.",
      eventTypes: [
        {
          title: "Dětské dny, školy a rodinné akce",
          text: "Nafukovací atrakce, cukrová vata, ledové tříště, menší střelnice nebo aquazorbing pro děti různého věku.",
        },
        {
          title: "Firemní akce a family day",
          text: "Soutěžní a adrenalinové atrakce, Boxer, střelnice, bungee jumping, DJ a doplňkový program pro zaměstnance i jejich rodiny.",
        },
        {
          title: "Obecní slavnosti, poutě a festivaly",
          text: "Atraktivní program pro vyšší návštěvnost, který pomůže vytvořit pouťovou atmosféru a udržet návštěvníky v areálu déle.",
        },
        {
          title: "Narozeniny a soukromé oslavy",
          text: "Menší mobilní atrakce a občerstvení pro zahrady, dvory, pronajaté areály i venkovní oslavy.",
        },
      ],
      steps: [
        "Pošlete termín, místo konání, typ akce a přibližný počet návštěvníků.",
        "Doporučíme vhodné atrakce a ověříme prostor, povrch, příjezd a elektrické připojení.",
        "Domluvíme rozsah dopravy, montáže, provozu, obsluhy a demontáže.",
        "V den akce atrakce připravíme a po skončení je zase odvezeme.",
      ],
      coverageEyebrow: "Působnost po celé republice",
      coverageTitle: "Atrakce k pronájmu po celé ČR",
      coverageText:
        "Dopravu lze domluvit do Prahy, Středočeského kraje i dalších regionů České republiky. Cena dopravy a organizační podmínky se vždy odvíjejí od konkrétního místa, zvolených atrakcí a délky akce.",
      coverageText2:
        "Před potvrzením rezervace společně ověříme příjezd techniky, rozměry prostoru, povrch, elektřinu a případná omezení areálu.",
      areas: [
        "Praha", "Střední Čechy", "Čechy", "Morava", "Slezsko", "Města a obce", "Školy a firmy", "Festivaly a areály"
      ],
      recommendedTitle: "Oblíbené atrakce k pronájmu",
      faqTitle: "Časté dotazy k pronájmu atrakcí",
      ctaTitle: "Poptáváte pronájem atrakcí na svou akci?",
      faq: [
        {
          question: "Kolik stojí pronájem atrakcí?",
          answer: "Cena závisí na vybraných atrakcích, místě konání, délce akce, dopravě, obsluze a technických podmínkách. Po zaslání termínu a základních informací připravíme nezávaznou nabídku na míru.",
        },
        {
          question: "Co je obvykle součástí pronájmu?",
          answer: "Rozsah se domlouvá podle konkrétní atrakce. Může zahrnovat dopravu, montáž, obsluhu během akce, demontáž a odvoz. Přesný obsah nabídky vždy potvrdíme předem.",
        },
        {
          question: "Jaké údaje potřebujete pro vytvoření nabídky?",
          answer: "Nejdůležitější je termín, místo konání, typ akce, očekávaný počet a věk návštěvníků, délka programu a informace o prostoru či elektrickém připojení.",
        },
        {
          question: "Jak dlouho před akcí je vhodné atrakce rezervovat?",
          answer: "Čím dříve, tím lépe, zejména u víkendových termínů a v hlavní sezoně. Dostupnost konkrétních atrakcí se potvrzuje podle zvoleného data.",
        },
        {
          question: "Lze pronajmout více atrakcí najednou?",
          answer: "Ano. Atrakce lze kombinovat do zábavní zóny podle prostoru, typu publika a rozpočtu. Pomůžeme vybrat sestavu, která se nebude zbytečně překrývat.",
        },
        {
          question: "Jezdíte s atrakcemi po celé České republice?",
          answer: "Ano, dopravu lze domluvit po celé České republice. Konkrétní dostupnost a cenu dopravy ověříme podle místa a termínu akce.",
        },
      ],
    },
  },
  {
    slug: "atrakce-na-akce-praha",
    title: "Atrakce na akce Praha",
    seoTitle: "Atrakce na akce Praha | Pronájem atrakcí – Kolotoče Vocásek",
    h1: "Atrakce na akce v Praze",
    eyebrow: "Pronájem atrakcí Praha",
    description:
      "Atrakce na akce v Praze s dovozem, montáží a obsluhou. Pouťová střelnice, bungee jumping, nafukovací atrakce, aquazorbing, cukrová vata, DJ a další program.",
    keywords:
      "atrakce na akce Praha, pronájem atrakcí Praha, pouťové atrakce Praha, zábavní atrakce Praha, atrakce na dětský den Praha",
    intro:
      "Hledáte atrakce na akci v Praze? Kolotoče Vocásek zajistí zábavní program pro dětské dny, firemní family day, městské slavnosti, školy, festivaly i soukromé oslavy. Atrakce přivezeme, bezpečně připravíme, zajistíme obsluhu a po skončení akce odvezeme.",
    sections: [
      "Pro rodinné a dětské akce v Praze doporučujeme nafukovací atrakce, cukrovou vatu, ledové tříště, malou střelnici nebo vodní aquazorbing. Sestavu přizpůsobíme věku návštěvníků, prostoru a předpokládané návštěvnosti.",
      "Na firemní akce, teambuildingy a větší slavnosti se hodí pouťová střelnice, bungee jumping, silový trenažér Boxer, DJ servis i občerstvení. Program lze sestavit jako jednu hlavní atrakci nebo jako celý zábavní koutek.",
      "Korespondenční adresu máme v Praze 9 a dopravu lze domluvit do všech pražských městských částí i do okolí Prahy. Předem ověříme příjezd, rozměry prostoru, povrch, elektrické připojení a další technické podmínky.",
    ],
    suitableAttractions: ["Pouťová střelnice", "Bungee Jumping", "Dětské nafukovací atrakce", "Cukrová vata", "Ozvučení & DJing", "Vodní Aquazorbing"],
    localSeo: {
      eventTypes: [
        {
          title: "Dětské dny a školní akce",
          text: "Barevné a bezpečné atrakce pro děti, které se hodí na školní hřiště, zahrady, sportovní areály i veřejná prostranství. Pomůžeme vybrat sestavu podle věku dětí a délky programu.",
        },
        {
          title: "Firemní akce a family day",
          text: "Soutěžní a adrenalinové atrakce pro zaměstnance i rodiny. Program může doplnit DJ, ozvučení, cukrová vata nebo ledové tříště.",
        },
        {
          title: "Městské slavnosti a festivaly",
          text: "Atrakce pro vyšší návštěvnost, které pomohou vytvořit pouťovou atmosféru a udržet návštěvníky v areálu déle.",
        },
        {
          title: "Narozeniny a soukromé oslavy",
          text: "Menší mobilní atrakce a občerstvení pro zahrady, dvory nebo pronajaté areály v Praze a okolí.",
        },
      ],
      steps: [
        "Pošlete termín, místo konání, typ akce a očekávaný počet návštěvníků.",
        "Doporučíme vhodné atrakce a ověříme prostor, elektřinu, příjezd a další podmínky.",
        "Domluvíme dopravu, čas příjezdu, montáž a rozsah obsluhy.",
        "Po akci atrakce bezpečně demontujeme a odvezeme.",
      ],
      districts: [
        "Praha 1", "Praha 2", "Praha 3", "Praha 4", "Praha 5", "Praha 6", "Praha 7", "Praha 8", "Praha 9", "Praha 10",
        "Letňany", "Bohnice", "Holešovice", "Černý Most", "Hostivař", "Modřany", "Stodůlky", "Zličín",
      ],
      faq: [
        {
          question: "Jaké atrakce jsou nejvhodnější na akci v Praze?",
          answer: "Záleží na věku návštěvníků, prostoru a typu akce. Pro děti se často hodí nafukovací atrakce, cukrová vata, ledové tříště nebo malá střelnice. Pro firemní a větší veřejné akce lze přidat bungee jumping, pouťovou střelnici, Boxer, DJ a ozvučení.",
        },
        {
          question: "Zajišťujete dopravu, montáž a obsluhu atrakcí?",
          answer: "Ano. Po dohodě zajistíme dopravu na místo, bezpečnou montáž, obsluhu během akce i následnou demontáž a odvoz.",
        },
        {
          question: "Kolik prostoru a elektřiny atrakce potřebují?",
          answer: "Každá atrakce má jiné požadavky. U konkrétní sestavy předem sdělíme potřebné rozměry, příkon a vhodný povrch. Technické údaje jsou uvedené také u detailů jednotlivých atrakcí.",
        },
        {
          question: "Kolik stojí pronájem atrakcí v Praze?",
          answer: "Cena se odvíjí od vybraných atrakcí, délky akce, dopravy, obsluhy a technických podmínek. Po zaslání termínu a základních informací připravíme nezávaznou cenovou nabídku na míru.",
        },
        {
          question: "Jak dlouho před akcí je vhodné atrakce rezervovat?",
          answer: "Doporučujeme poslat poptávku co nejdříve, zejména pro víkendové termíny v hlavní sezoně. Dostupnost konkrétních atrakcí vždy potvrdíme podle zvoleného data.",
        },
        {
          question: "Lze atrakce využít i ve vnitřních prostorách?",
          answer: "Některé ano, pokud prostor splňuje potřebné rozměry, výšku, přístup a elektrické podmínky. Vhodnost konkrétní atrakce ověříme předem.",
        },
      ],
    },
  },
  {
    slug: "pronajem-atrakci-na-detsky-den",
    title: "Pronájem atrakcí na dětský den",
    h1: "Pronájem atrakcí na dětský den",
    description:
      "Zajistíme bezpečnou a barevnou zábavu na dětský den. Nafukovací atrakce, cukrová vata, ledové tříště, střelnice i další atrakce s obsluhou po celé ČR.",
    intro:
      "Dětský den má být veselý, přehledný a bezpečný. Přivezeme atrakce, které děti zabaví na dlouhé hodiny, a zároveň se postaráme o odbornou montáž, obsluhu i odvoz po skončení akce.",
    sections: [
      "Na dětské dny se skvěle hodí dětské nafukovací atrakce, cukrová vata, ledové tříště, menší střelnice nebo vodní aquazorbing. Podle prostoru a věku dětí doporučíme vhodnou kombinaci atrakcí.",
      "Atrakce vozíme po celé České republice. Hodí se pro školy, školky, městské části, obce, spolky i firmy, které pořádají family day pro zaměstnance a jejich děti.",
    ],
    suitableAttractions: ["Dětské nafukovací atrakce", "Cukrová vata", "Ledové tříště", "Malá střelnice", "Vodní Aquazorbing"],
  },
  {
    slug: "poutove-atrakce-na-obecni-slavnosti",
    title: "Pouťové atrakce na obecní slavnosti",
    h1: "Pouťové atrakce na obecní slavnosti",
    description:
      "Pouťové atrakce pro obecní slavnosti, poutě, posvícení a městské akce. Přivezeme atrakce, občerstvení, DJ servis i zkušenou obsluhu.",
    intro:
      "Obecní slavnosti a poutě potřebují program, který přitáhne rodiny s dětmi i dospělé návštěvníky. Kolotoče Vocásek zajistí klasickou pouťovou atmosféru, atrakce i doplňkové služby.",
    sections: [
      "Pro větší obecní akce doporučujeme kombinovat více typů zábavy: střelnici, bungee jumping, nafukovací atrakce, cukrovou vatu, ledové tříště a ozvučení s DJem.",
      "Po domluvě připravíme řešení podle prostoru, očekávané návštěvnosti, dostupné elektřiny a charakteru akce. Atrakce přivezeme, postavíme, obsloužíme a po akci zase odvezeme.",
    ],
    suitableAttractions: ["Pouťová střelnice", "Bungee Jumping", "Dětské nafukovací atrakce", "Cukrová vata", "Ozvučení & DJing"],
  },
  {
    slug: "atrakce-na-firemni-akci",
    title: "Atrakce na firemní akci a family day",
    h1: "Atrakce na firemní akci a family day",
    description:
      "Zábavní atrakce na firemní akce, teambuildingy a family day. Bungee jumping, boxer, střelnice, DJ, občerstvení a atrakce pro děti.",
    intro:
      "Firemní akce nemusí být jen občerstvení a hudba. Díky atrakcím vytvoříte program, který hosty aktivně zapojí a přirozeně rozproudí atmosféru.",
    sections: [
      "Pro firemní akce se hodí adrenalinové i soutěžní atrakce, například bungee jumping, silový trenažér Boxer nebo pouťová střelnice. Pro rodinné firemní dny doplníme i atrakce pro děti.",
      "Součástí může být také ozvučení a DJing. Pomůžeme zvolit sestavu atrakcí podle počtu účastníků, místa konání a délky programu.",
    ],
    suitableAttractions: ["Bungee Jumping", "Silový Trenažer – Boxer", "Pouťová střelnice", "Ozvučení & DJing", "Dětské nafukovací atrakce"],
  },
  {
    slug: "atrakce-na-narozeninovou-oslavu",
    title: "Atrakce na narozeninovou oslavu",
    h1: "Atrakce na narozeninovou oslavu",
    description:
      "Pronájem atrakcí na narozeninové oslavy pro děti i dospělé. Nafukovací atrakce, cukrová vata, střelnice, ledové tříště a zábava na míru.",
    intro:
      "Chystáte narozeninovou oslavu a chcete, aby si ji hosté opravdu užili? Přivezeme atrakce, které promění zahradu, areál nebo venkovní prostor ve veselou malou pouť.",
    sections: [
      "Pro dětské oslavy doporučujeme nafukovací atrakce, cukrovou vatu a ledové tříště. Pro větší děti a dospělé se hodí malá střelnice, Boxer nebo další soutěžní atrakce.",
      "Rádi poradíme s výběrem podle prostoru, věku hostů i rozpočtu. Vše připravíme tak, aby pořadatel měl co nejméně starostí.",
    ],
    suitableAttractions: ["Dětské nafukovací atrakce", "Cukrová vata", "Ledové tříště", "Malá střelnice", "Silový Trenažer – Boxer"],
  },
];

export const attractionSlugs = attractions.map((attraction) => ({
  title: attraction.title,
  slug: slugify(attraction.title),
}));

export function getAttractionBySlug(slug) {
  return attractions.find((attraction) => slugify(attraction.title) === slug);
}

export function getEventLandingBySlug(slug) {
  return eventLandingPages.find((page) => page.slug === slug);
}

export function getAbsoluteUrl(path = "/") {
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${cleanPath}`;
}

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: SITE_NAME,
  url: SITE_URL,
  logo: LOGO_URL,
  image: LOGO_URL,
  telephone: CONTACT_PHONE,
  email: CONTACT_EMAIL,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Bryksova 728/67",
    addressLocality: "Praha 9",
    postalCode: "19800",
    addressCountry: "CZ",
  },
  areaServed: {
    "@type": "Country",
    name: "Česká republika",
  },
  sameAs: [INSTAGRAM_URL],
  priceRange: "$$",
};

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  url: SITE_URL,
  inLanguage: "cs-CZ",
};
