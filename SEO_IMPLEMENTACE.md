# SEO úpravy — Kolotoče Vocásek

Do projektu byla doplněna první vlna SEO optimalizace:

## Co bylo přidáno

- SEO titulky a meta popisky pro hlavní stránky:
  - `/`
  - `/atrakce`
  - `/kontakt`
- Open Graph a Twitter meta tagy pro lepší sdílení odkazů.
- Canonical URL adresy.
- JSON-LD strukturovaná data pro firmu Kolotoče Vocásek.
- `robots.txt` s odkazem na sitemapu.
- rozšířená `sitemap.xml`.
- nový favicon soubor `public/favicon.svg`.
- hlavní hero nadpis byl změněn z `h2` na `h1`.
- lepší alt texty u karet atrakcí.
- správný e-mail v detailu atrakce.
- přidána SEO textová sekce na homepage.

## Nové SEO stránky

### Detailní stránky atrakcí

Každá atrakce má novou samostatnou URL:

- `/atrakce/poutova-strelnice`
- `/atrakce/bungee-jumping`
- `/atrakce/vodni-aquazorbing`
- `/atrakce/cukrova-vata`
- `/atrakce/ledove-triste`
- `/atrakce/stanek-s-poutovymi-cukrovinkami`
- `/atrakce/detske-nafukovaci-atrakce`
- `/atrakce/mala-strelnice`
- `/atrakce/silovy-trenazer-boxer`
- `/atrakce/pivni-servis-pujceni-vycepniho-zarizeni`
- `/atrakce/ozvuceni-a-djing`

### Landing pages podle typu akce

- `/pronajem-atrakci-na-detsky-den`
- `/poutove-atrakce-na-obecni-slavnosti`
- `/atrakce-na-firemni-akci`
- `/atrakce-na-narozeninovou-oslavu`
- `/atrakce-na-akce-praha`

## Po nasazení na Netlify

Po nahrání webu na Netlify doporučuji:

1. Ověřit, že funguje:
   - `https://kolotocevocasek.cz/robots.txt`
   - `https://kolotocevocasek.cz/sitemap.xml`
2. Nahrát sitemapu do Google Search Console.
3. Zkontrolovat indexaci hlavních URL.
4. Později zvážit prerender/statický export, protože jde o React SPA.

## Lokální spuštění

```bat
npm install
npm run dev
```

Produkční build:

```bat
npm run build
```

Hotový web vznikne ve složce `dist`.


## Prioritní lokální stránka pro Prahu

- `/atrakce-na-akce-praha` má vlastní title, H1, meta description, lokální obsah, FAQ a strukturovaná data.
- Původní URL `/pronajem-atrakci-praha-a-stredni-cechy` je přesměrována 301.
- Build vytváří statické HTML `dist/atrakce-na-akce-praha/index.html`, aby byl hlavní obsah dostupný bez čekání na JavaScript.
