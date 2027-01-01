# CLAUDE.md: Leven voorbij grenzen

Communiceer met de eigenaar in het Nederlands. Deze repository is openbaar:
zet er nooit wachtwoorden, sleutels of klantgegevens in.

## Project

Statische tweetalige boekwebsite in Astro, gehost op Vercel. Geen database,
geen formulieren, geen analytics. Opbouw en beheer: `README.md`.

| | |
|---|---|
| Live (NL / EN) | https://leven-voorbij-grenzen.nl / https://living-beyond-borders.com |
| Vercel-team en -project | `nomadweb-online` / `leven-voorbij-grenzen` |
| Productiebranch | `main`: elke push gaat direct live |
| Redesign | branch `redesign` |
| Origineel ontwerp | commit `b520e8b`, branch `backup-original-design-v1`; zie `docs/HERSTEL.md` |

De branch `hallmark-redesign` is een eerder ontwerp en staat los van dit traject.

## Veiligheidsregels

Werk uitsluitend in `redesign`. Controleer voor elke push met
`git branch --show-current`. Zonder uitdrukkelijk akkoord van de eigenaar nooit:

- `redesign` samenvoegen met `main`, naar `main` pushen of `main` wijzigen;
- een deployment naar productie promoten of terugdraaien;
- instellingen, domeinen of omgevingsvariabelen van het live Vercel-project wijzigen;
- DNS-records wijzigen;
- back-ups, tags, branches of oude deployments verwijderen;
- iets doen dat extra kosten geeft.

Ga er nooit van uit dat een deploy veilig is; controleer eerst branch en project.

## Behouden bij het redesign

Het redesign gaat over uiterlijk, layout, typografie, kleur en gebruiksgemak.
Behoud alle teksten, pagina's, adressen en slugs, beelden, metagegevens,
gestructureerde gegevens, doorverwijzingen (`vercel.json`), navigatie,
privacypagina's en functies, tenzij de eigenaar om een wijziging vraagt.
Inhoud staat in `src/content/`, `src/i18n/talen.ts` en `src/config/site.ts`.

Begin niet met een nieuw ontwerp voordat de eigenaar de richting heeft gegeven.

## Klantpreview

Vercel-project `leven-voorbij-grenzen-preview`, gekoppeld aan deze repository.
Het bouwt alleen `redesign` (Ignored Build Step) en staat los van het live
project. De Vercel-login staat daar uit; `middleware.ts` vraagt het wachtwoord.

- **Adres**: https://preview.leven-voorbij-grenzen.nl/, gekoppeld aan de branch
  `redesign`. Werkt pas als het DNS-record (CNAME `preview`) bij de
  DNS-beheerder staat. Elke push naar `redesign` werkt de preview bij.
- **Wachtwoord**: `middleware.ts`. Gebruikersnaam `preview` (of `PREVIEW_USER`);
  wachtwoord in `PREVIEW_PASSWORD` van het previewproject. De eigenaar voert
  het zelf in. Zonder deze variabele geeft de preview een 503.
- **Niet indexeren**: `src/lib/omgeving.ts` behandelt de branch `redesign` altijd
  als voorbeeldversie, met `noindex` in de pagina's en een afsluitende
  `robots.txt`. De middleware voegt een `X-Robots-Tag` toe.
- **Let op**: gebruik niet `leven-voorbij-grenzen-preview.vercel.app`. Dat adres
  toont de allereerste deployment en wordt niet vanzelf bijgewerkt.
- **Mail**: de knop bij Boekupdates opent alleen het mailprogramma van de
  bezoeker. Komt er een formulier (`formulierActie`), zorg dan dat de preview
  naar een testlijst stuurt, nooit naar de echte lijst.
- **Koppelingen**: gebruik in de preview alleen testsleutels en geen live analytics.

## Ontwikkelen

Node 22 of nieuwer.

```bash
npm ci
npm run dev
npm run build
```

`npm run build` controleert ook de types; dit moet slagen voor elke push.
Controleer op mobiel, tablet en desktop, in beide talen.

## Publiceren na akkoord

1. Haal wijzigingen van `main` in `redesign` en controleer de preview.
2. Laat de eigenaar de preview uitdrukkelijk goedkeuren.
3. Zet een nieuwe tag of back-upbranch op de dan geldende `main`.
4. Verwijder `middleware.ts` en het pakket `@vercel/functions`. Blijven ze
   staan, dan laat de middleware de live adressen door, maar loopt elk bezoek
   er onnodig doorheen.
5. Maak een pull request van `redesign` naar `main` en voeg die samen.
6. Controleer beide domeinen: geen wachtwoord, `index, follow`, canonical,
   hreflang, `/robots.txt`, `/sitemap-index.xml` en de doorverwijzingen.

Gaat er iets mis: `docs/HERSTEL.md`.
