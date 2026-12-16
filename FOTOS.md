# Overzicht van gebruikte foto's

Alle foto's komen van de eigen websites van Jan van Kuijk en Szilvia. Ze staan
als bronbestand in `src/assets/fotos/`. Bij het bouwen maakt Astro daar
automatisch kleinere AVIF-, WebP- en JPG-versies van in meerdere breedtes.

Voorbereiding: elk bronbestand is omgezet naar JPG (kwaliteit 88), met de
langste zijde begrensd op 2000 pixels. Er is niets aan de beelden zelf veranderd.

Fotocredits: op de bronpagina's staan bij deze foto's geen fotocredits en geen
alt-teksten. In de footer staat daarom: "Foto's uit het eigen archief van
Szilvia en Jan." Pas dit aan als een foto door iemand anders is gemaakt.

| Bestand in project | Waar op de site | Bronpagina | Oorspronkelijke afbeelding | Credit |
|---|---|---|---|---|
| `jan-werkt-met-laptop-aan-het-water.jpg` (1920×1440) | Opening en deelvoorbeeld op sociale media | https://myownway2go.nl/ (homepage) en aangeleverd in de opdracht | https://myownway2go.nl/wp-content/uploads/2019-03-20-16.12.38.webp | geen vermeld |
| `jan-aan-zijn-bureau.jpg` (1125×1500) | Over de auteur | https://travel-food-creativeliving.com/how-hungary-changed-my-life/ (ook op https://myownway2go.nl/mijn-pad/) | https://travel-food-creativeliving.com/wp-content/uploads/2026/10/Hongarije-1.webp | geen vermeld |
| `szilvia-en-jan-in-de-volgepakte-auto.jpg` (1474×1196) | Een leven in beelden | https://travel-food-creativeliving.com/slow-travelling-were-staying-a-little-longer/ | https://travel-food-creativeliving.com/wp-content/uploads/2026/10/1-kopie.webp | geen vermeld |
| `szilvia-en-jan-op-een-uitkijkpunt.jpg` (1024×768) | Een leven in beelden | https://travel-food-creativeliving.com/who-are-szilvia-and-jan/ | https://travel-food-creativeliving.com/wp-content/uploads/2026/10/2026-san-marino-rotated.webp | geen vermeld |
| `citroenen-op-de-markt-in-palermo.jpg` (1440×1920) | Een leven in beelden | https://travel-food-creativeliving.com/our-first-week-in-palermo-first-impressions-of-the-city/ | https://travel-food-creativeliving.com/wp-content/uploads/2026/12/2026-12-05-13-23-09-compressed.webp | geen vermeld |
| `koffie-en-tiramisu-aan-zee-in-palermo.jpg` (1440×1920) | Een leven in beelden | https://travel-food-creativeliving.com/our-first-week-in-palermo-first-impressions-of-the-city/ | https://travel-food-creativeliving.com/wp-content/uploads/2026/12/2026-12-05-15-41-24-compressed.webp | geen vermeld |

## Keuzes en voorzichtigheid bij bijschriften

- **Plaatsnamen**: alleen Palermo wordt genoemd, omdat die twee foto's in het
  artikel over de eerste week in Palermo staan. Bij de andere foto's staat geen
  plaats of datum, omdat die niet betrouwbaar vast te stellen was. De
  bestandsnaam van de foto op het uitkijkpunt noemt San Marino, maar dat is op
  het beeld zelf niet met zekerheid te zien.
- **Bewust niet gebruikt**:
  - `Naturally-brightened-cafe-laptop-portrait.png`: een mooi portret, maar de
    bestandsnaam doet vermoeden dat het beeld bewerkt is. Is het een gewone foto,
    dan is het een prima alternatieve auteursfoto.
  - `Affectionate-seaside-couple-selfie.png`: te klein (687 pixels) voor een groot beeld.
  - Historische archiefbeelden (zoals de boom uit 1972) en kleine illustraties van
    de pagina "Mijn pad".
- **Niet kunnen ophalen**: een aantal foto's op myownway2go.nl (onder andere
  "Een huis in Hongarije", "Fietsen in Hongarije mei 2006" en de profielfoto uit
  2019) gaven een tijdelijke beveiligingspagina in plaats van de afbeelding. Wil
  je die gebruiken, zet ze dan zelf in `src/assets/fotos/` (zie README).
