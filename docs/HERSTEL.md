# Het originele ontwerp herstellen

Het originele ontwerp is de live versie van 1 januari 2027:
commit `b520e8b2badb382c612b816d26be02fe67818969`, Vercel-deployment
`dpl_D7Q53o95hjogWB89X3td854M9xWZ`.

Op die dag is gecontroleerd dat de zes live pagina's byte voor byte gelijk
waren aan een build van deze commit, en dat een schone kloon uit de losse
back-up dezelfde website oplevert.

## Waar staat de back-up?

| Back-up | Plaats |
|---|---|
| Branch `backup-original-design-v1` | GitHub (nooit wijzigen of verwijderen) |
| Tag `original-design-v1` | GitHub; controleer met `git ls-remote --tags origin` of hij bestaat |
| `leven-voorbij-grenzen-original-design-v1.bundle` | Bij de eigenaar: de complete repository in één bestand |
| `leven-voorbij-grenzen-original-design-v1-gebouwde-site.tar.gz` | Bij de eigenaar: de gebouwde website |
| Eerdere deployments | Vercel, zolang Vercel ze bewaart |

Er is geen database, geen externe opslag en er zijn geen eigen
omgevingsvariabelen. Buiten GitHub staan alleen de instellingen hieronder.

## Instellingen buiten GitHub

- **Vercel-project** `leven-voorbij-grenzen`, framework Astro, Node 26,
  productiebranch `main`, geen omgevingsvariabelen.
- **Domeinen in dat project**: `leven-voorbij-grenzen.nl` en
  `living-beyond-borders.com`; beide `www`-adressen sturen met een 308 door
  naar het adres zonder `www`.
- **DNS** van `leven-voorbij-grenzen.nl`: nameservers `ns.zxcs.nl`,
  `ns.zxcs.be` en `ns.zxcs.eu`; A-record naar `76.76.21.21`. Mailrecords en
  de DNS van `living-beyond-borders.com` zijn hier niet vastgelegd.

## Herstellen

Alle stappen wijzigen de live website. Doe ze alleen na uitdrukkelijk akkoord
van de eigenaar.

1. **Snelst**: Vercel, project `leven-voorbij-grenzen`, Deployments, kies een
   productiedeployment van commit `b520e8b`, Instant Rollback. Op het gratis
   plan kan dit mogelijk alleen naar de vorige productieversie.
2. **Via Git** (blijvend, zonder geschiedenis te wissen):

   ```bash
   git switch main && git pull
   git restore --source=origin/backup-original-design-v1 --staged --worktree .
   git commit -m "Origineel ontwerp herstellen"
   git push
   ```

   Bestanden die later zijn toegevoegd, verwijdert dit ook. Kijk daarom vóór
   de commit met `git status` wat er verandert.
3. **Zonder GitHub**: `git clone leven-voorbij-grenzen-original-design-v1.bundle`
   en daarna `git switch --detach original-design-v1`. Zet dit in een nieuwe
   repository en koppel die aan Vercel.

Controleer daarna beide domeinen, alle pagina's, `/robots.txt` en
`/sitemap-index.xml`.
