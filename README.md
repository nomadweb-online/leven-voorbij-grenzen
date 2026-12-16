# Leven voorbij grenzen: de boekwebsite

De website voor het boek in wording *Leven voorbij grenzen!* van Jan van Kuijk,
in het Nederlands en in het Engels (*Living Beyond Borders!*).
Gebouwd met [Astro](https://astro.build): een programma dat van losse onderdelen
gewone, snelle HTML-pagina's maakt. Er draait geen database en geen
WordPress-achtig beheerscherm; je past bestanden aan en publiceert opnieuw.

---

## 1. Lokaal bekijken

Je hebt [Node.js](https://nodejs.org) nodig (versie 22 of nieuwer).

```bash
npm install
```

```bash
npm run dev
```

Open daarna http://localhost:4321 in je browser. Wijzigingen in de bestanden
zie je direct terug.

Andere opdrachten:

| Opdracht | Wat het doet |
|---|---|
| `npm run build` | Controleert de code en bouwt de definitieve website in de map `dist/` |
| `npm run preview` | Toont de gebouwde versie uit `dist/`, zoals hij online komt |

---

## 2. Waar staat wat?

```
src/
├── config/
│   └── site.ts          ← BOEKGEGEVENS per taal (edities.nl, edities.en),
│                           contact, boekupdates, vindbaarheid
├── i18n/talen.ts        ← alle koppen, knoppen en menu's in beide talen,
│                           plus de adressen van de pagina's per taal
├── content/
│   ├── nl/              ← de lopende Nederlandse teksten (Markdown)
│   │   ├── herkenning.md
│   │   ├── over-het-boek.md
│   │   ├── auteur.md
│   │   └── leesfragment.md
│   ├── en/              ← dezelfde teksten in het Engels
│   ├── inhoud.ts        ← proloog, vijf delen, hoofdstukken, epiloog (nl en en)
│   ├── fotos.ts         ← welke foto waar staat, met alt-tekst en bijschrift (nl en en)
│   └── leesfragment.ts  ← verdeelt het fragment in alinea's, voorproefje op de homepage
├── assets/
│   ├── fotos/           ← de foto's
│   └── cover/
│       ├── nl/          ← cover van Leven voorbij grenzen!
│       └── en/          ← cover van Living Beyond Borders!
├── components/          ← herbruikbare onderdelen (kop, voet, cover, delen ...)
│   └── paginas/         ← de pagina's zelf (Home, Leesfragment, Privacy),
│                           één keer gebouwd en gebruikt voor beide talen
├── layouts/Basis.astro  ← paginatitel, metagegevens, taalverwijzingen
├── pages/               ← de adressen: index, leesfragment, privacy, 404
│   └── en/              ← de Engelse adressen: /en/, /en/excerpt/, /en/privacy/
└── styles/global.css    ← kleuren, letters en maten
```

---

## 3. Aanpassen

### Teksten
Open een bestand in `src/content/nl/` (Nederlands) of `src/content/en/`
(Engels). Een witregel begint een nieuwe alinea. `*schuin*` maakt tekst
cursief. Koppen, knopteksten en menu's staan voor beide talen in
`src/i18n/talen.ts`, onder `nl` en onder `en`; zoek daar op de tekst die je
wilt veranderen.

### De Engelse versie
De Engelse website staat onder `/en/` en heeft dezelfde opbouw als de
Nederlandse. Rechtsboven staat een taalknop die naar dezelfde pagina in de
andere taal gaat. Iets veranderen in de opmaak doe je één keer, in
`src/components/paginas/`; het geldt dan voor beide talen. Engelse teksten
pas je aan in `src/content/en/`, `src/i18n/talen.ts` (deel `en`),
`src/content/inhoud.ts` (`delenEn`) en bij `edities.en` in
`src/config/site.ts`.

Let op: het Engelse leesfragment is een vertaling van het Nederlandse
manuscript, en dat staat er ook bij. Zodra er Engelse manuscripttekst is,
vervang je de tekst in `src/content/en/leesfragment.md` en pas je de
noot aan (`fragment.noot` in `talen.ts`). De Engelse hoofdstuktitels zijn
werktitels.

### Boekgegevens, verkooplinks en bestelknop
Alles staat in `src/config/site.ts` bij `edities`, apart voor de Nederlandse
(`nl`) en de Engelse (`en`) uitgave. Vul in wat bekend is:
`ondertitel`, `verschijningsdatum` (als `'2027-05-01'`), `uitgever`, `isbn`,
`prijs`. Lege velden worden op de website en in de gestructureerde gegevens
automatisch weggelaten.

Zodra je bij `verkooplinks` een link toevoegt, verschijnt in de opening een
bestelknop:

```ts
verkooplinks: [{ naam: 'Bestel het boek', url: 'https://...' }],
```

### De echte boekcover
Zet het coverbestand (JPG, PNG of WebP, liefst minstens 1000 pixels hoog) in
`src/assets/cover/nl/` voor de Nederlandse en in `src/assets/cover/en/` voor
de Engelse uitgave. Meer hoef je niet te doen: de website gebruikt de cover
overal in die taal en behoudt de verhoudingen. Zet per map maar één
afbeelding neer; vervang je een cover, verwijder dan de oude. Is een map
leeg, dan toont de website een typografisch titelblok.

### Foto's
1. Zet de nieuwe foto in `src/assets/fotos/` met een beschrijvende naam.
2. Open `src/content/fotos.ts`, importeer hem bovenaan en zet hem op de
   gewenste plek (openingsfoto, auteursfoto of in de lijst `beelden`).
3. Schrijf een `alt` (wat is er te zien?) en eventueel een `bijschrift`,
   allebei in het Nederlands (`nl`) en het Engels (`en`).
4. Valt een gezicht weg bij het bijsnijden? Pas `positie` aan, bijvoorbeeld
   `'50% 30%'` (horizontaal, verticaal) om meer van de bovenkant te tonen.
5. Werk `FOTOS.md` bij met de bron.

Grote originelen zijn prima: bij het bouwen maakt Astro automatisch kleine,
moderne versies.

### Inhoudsopgave
`src/content/inhoud.ts`. Nummering en titels van de hoofdstukken staan daar per deel.

### Kleuren en letters
Bovenaan `src/styles/global.css` staan alle kleuren als variabelen
(`--papier`, `--inkt`, `--blauw`, `--geel`, `--label`). Blauw en geel komen uit de cover. Verandert de cover,
stem de kleuren daar opnieuw op af. Controleer het contrast, bijvoorbeeld met
https://webaim.org/resources/contrastchecker/ (lopende tekst minstens 4,5 : 1).

---

## 4. Boekupdates koppelen (later)

Nu opent de knop "Vraag een bericht bij verschijnen" het mailprogramma van de
bezoeker, met een bericht aan info@travel-food-creativeliving.com.

Zodra je een inschrijfdienst gebruikt (bijvoorbeeld MailerLite, Brevo of Mailchimp):

1. Maak bij die dienst een lijst "Boekupdates Leven voorbij grenzen" en een
   ingebed formulier met alleen naam en mailadres, met dubbele bevestiging (double opt-in).
2. Kopieer uit de HTML-code van dat formulier het adres achter `action="..."`
   en de veldnamen (`name="..."`).
3. Vul in `src/config/site.ts` bij `boekupdates` in: `dienst`, `formulierActie`,
   `veldNaam`, `veldEmail` en eventuele verborgen velden.

De website toont dan een gewoon formulier dat rechtstreeks naar de dienst gaat.
De dienst toont zelf de bevestiging, pas na verwerking. Het formulieradres is
openbaar en geen geheim; **zet nooit API-sleutels in de bestanden**. Heb je
voor een koppeling toch een sleutel nodig, dan hoort die in de
omgevingsvariabelen van Vercel en is er een kleine serverfunctie nodig.
De privacypagina past zich automatisch aan, maar lees hem na.

---

## 5. Vindbaarheid: proefversie of gepubliceerd

In `src/config/site.ts` bij `site`:

- `indexeerbaar: false` (nu): zoekmachines worden gevraagd de site niet op te
  nemen (`noindex` en een afsluitende `robots.txt`).
- `indexeerbaar: true`: de site mag gevonden worden.
- `domeinen`: de Nederlandse site staat op https://leven-voorbij-grenzen.nl,
  de Engelse op https://living-beyond-borders.com (zonder `/en/` in het adres).
  `vercel.json` zorgt dat het Engelse domein de Engelse pagina's toont, en dat
  `/en/...` op het Nederlandse domein doorstuurt naar het Engelse domein.
- `domeinenActief: true`: zet dit pas aan als beide domeinen in Vercel op
  *Valid Configuration* staan. Dan gaat de taalwissel naar het andere domein,
  krijgt elke pagina een canonical en hreflang naar het juiste domein, en wordt
  er een sitemap gemaakt (`/sitemap-index.xml`) die ook in `robots.txt` staat.

Voorbeeldversies op Vercel (previews) worden altijd afgeschermd, ook als
`indexeerbaar` op `true` staat.

---

## 6. Online zetten met GitHub en Vercel

### Eenmalig: naar GitHub

> De code staat al op GitHub in
> https://github.com/nomadweb-online/leven-voorbij-grenzen (branch `main`).
> De stappen hieronder heb je alleen nodig voor een nieuw project.

1. Maak op https://github.com/new een nieuwe, lege repository, bijvoorbeeld
   `leven-voorbij-grenzen` (privé mag). Vink geen README aan.
2. Open een terminal in deze projectmap en voer uit (vervang `JOUWNAAM`):

```bash
git init
```

```bash
git add .
```

```bash
git commit -m "Eerste versie van de boekwebsite"
```

```bash
git branch -M main
```

```bash
git remote add origin https://github.com/JOUWNAAM/leven-voorbij-grenzen.git
```

```bash
git push -u origin main
```

De map `node_modules/` en `dist/` gaan niet mee (zie `.gitignore`); die maakt Vercel zelf.

### Eenmalig: Vercel verbinden
1. Log in op https://vercel.com met je GitHub-account.
2. Kies **Add New… → Project** en selecteer de repository.
3. Vercel herkent Astro automatisch (Build command `npm run build`, map `dist`).
   Klik op **Deploy**.
4. Na een minuut krijg je een adres als `leven-voorbij-grenzen.vercel.app`.
5. Eigen domein: **Settings → Domains**, voeg het domein toe en volg de
   DNS-instructies. Vul het domein daarna ook in bij `domein` in `site.ts`.

### Latere wijzigingen online zetten
Elke wijziging die je naar GitHub stuurt, zet Vercel automatisch online:

```bash
git add .
```

```bash
git commit -m "Korte omschrijving van de wijziging"
```

```bash
git push
```

Wil je eerst kijken? Werk in een aparte branch (`git switch -c nieuwe-tekst`)
en push die. Vercel maakt dan een voorbeeldversie met een eigen adres. Bevalt
het, voeg de branch dan samen met `main` (op GitHub via een pull request).
Ook kun je kleine tekstwijzigingen direct op github.com in de browser maken.

---

## Skill: Hallmark

In `.claude/skills/hallmark/` staat de design-skill
[Hallmark](https://github.com/Nutlope/hallmark) (versie 2.0.0, MIT-licentie,
zie het `LICENSE`-bestand in die map). Claude Code laadt hem vanzelf in elke
sessie die met deze repository werkt. Je roept hem aan met
`/hallmark audit <pad>` (alleen een rapport) of `/hallmark redesign <pad>`
(een nieuw ontwerp dat de inhoud behoudt). Hallmark gebruik je alleen als je
hem bij naam noemt; gewone wijzigingen gaan in de stijl van deze website.
In `.hallmark/` houdt de skill zijn eigen logboek bij.

Bijwerken: vervang de map door de nieuwste versie uit de Hallmark-repository.
