# PRD: Min skill-samling

**Version 0.5 · 2026-12-30 · utkast, byggsteg 1–4 är byggda**

En sida som visar mina skills samlade, där jag kan rangordna och kommentera dem. Det jag tycker ska sedan kunna läsas av [skill-analys](https://github.com/kentlundgren/AI-teknik/blob/main/.claude/skills/skill-analys/SKILL.md) vid nästa körning.

## Varför

Mina skills ligger på flera ställen: i Claude-kontot, globalt i Claude Code, i flera repon och i Grok. Jag saknar en gemensam överblick, och jag vet därför inte säkert vilka som överlappar, vilka som är inaktuella och vilka jag värderar högst. Den befintliga [Skills-sidan](https://kentlundgren.github.io/AI-teknik/Skills/) förklarar hur skills fungerar. Den visar inte min samling.

## Mål för version 1

1. Alla skills i en lista, med källan angiven på varje.
2. Jag kan dra korten till en egen rangordning.
3. Jag kan sätta värde, status och kommentar på varje skill.
4. Jag väljer själv vilka skills som visas publikt.
5. Skill-analys kan läsa min ordning och mina omdömen.

Utanför version 1: backend, inloggning, användningsstatistik och redigering av själva `SKILL.md`-filerna.

## Källor till katalogen

<a id="tabell-1"></a>**Tabell 1. Varifrån skills hämtas**

| Källa | Hur | Anmärkning |
| --- | --- | --- |
| Globala Claude Code-skills (`~/.claude/skills/`) | Skript läser disken | Många är pekare till en fullversion i ett repo |
| Claude-kontot (`~/.claude/skills/synced/`) | Skript läser disken | Antas vara en synkad kopia av kontot, kontrolleras i steg 1 |
| Projektens `.claude/skills/` | Skript läser disken | Reporna anges i en konfigurationsfil |
| Grok i molnet | Manuell lista i JSON | Går inte att läsa från datorn |

Samma skill finns ofta i flera källor, till exempel som pekare och som fullversion. Katalogen visar den som ett kort med flera källor. Version och datum tas från fullversionen. Poster med samma namn som ändå skiljer sig åt markeras, så att jag ser vilka kopior som har glidit isär.

## Korten

<a id="tabell-2"></a>**Tabell 2. Fält på varje kort**

| Fält | Synlighet | Ursprung |
| --- | --- | --- |
| Namn | publik | `SKILL.md` |
| Kort beskrivning | publik | `SKILL.md`, kan skrivas över av mig |
| Källa | publik | skriptet |
| Version | publik | `SKILL.md`, tom om den saknas |
| Senast ändrad | publik | `SKILL.md`, annars Git-historiken |
| Kategori | publik | jag |
| Värde 1–5 | privat | jag |
| Status: aktiv, historisk eller rensas | privat | jag |
| Kommentar | privat | jag |
| Publik: ja eller nej | privat | jag, förvalt nej |

## Publikt och privat

Repot är publikt. Därför gäller:

- En ny skill är dold tills jag markerar den som publik. Undantag: skills i en mapp som redan är publik (`"publik": true` i källkonfigurationen) visas direkt, och kortet byggs då bara av det som står i den mappen. Enskilda namn kan undantas med `"utom"`.
- Rangordning och kommentarer går att använda direkt på sidan. De sparas i besökarens egen webbläsare.
- En publik beskrivning kan jag skriva om, eftersom originalet ibland nämner saker som inte hör hemma på en öppen sida.
- De privata filerna läggs i `.gitignore` **innan de skapas första gången**.
- Sidan skickar ingenting till någon server.

<a id="tabell-3"></a>**Tabell 3. Datafiler i `Skills/samling/`**

| Fil | Innehåll | Skrivs av | I Git |
| --- | --- | --- | --- |
| `skills.json` | De publika korten, i min ordning | skriptet | ja |
| `skills_privat.json` | Ordning, värde, status, kommentar, publikval, kategori och egna beskrivningar | sidan (export) | nej |
| `katalog_privat.json` | Hela katalogen, även dolda skills | skriptet | nej |

Varje fil har en enda skribent. Då kan en ny körning av skriptet aldrig skriva över mina kommentarer.

## Så används den

1. Jag kör skriptet. Det bygger `katalog_privat.json` och `skills.json`.
2. Jag öppnar sidan och laddar in de två privata filerna med en knapp.
3. Jag drar, betygsätter och kommenterar. Ändringarna sparas i webbläsaren direkt.
4. Jag exporterar `skills_privat.json` och sparar den i mappen.
5. Jag kör skriptet igen, så att publikval och ordning slår igenom i `skills.json`.
6. Jag committar och pushar.

Utan privata filer visar sidan bara de publika korten.

## Arkitektur och moduler

Två moduler bär nästan allt beteende. Övrig kod ritar och tar emot klick.

### Katalogbyggaren (Python)

**Gränssnitt:** `bygg_katalog(kallor, omdomen) -> (hela_katalogen, publika_katalogen, varningar)`

Bakom gränssnittet döljs inläsning av frontmatter, sammanslagning av pekare och kopior, datum, sortering och filtrering av det privata.

- **Seam:** källorna skickas in. Två adaptrar finns från början, mapp på disk och manuell lista.
- **Invariant:** en skill utan uttryckligt publikval finns aldrig i den publika katalogen, och inga privata fält gör det.
- **Fel:** en trasig `SKILL.md` eller en saknad mapp ger en varning med sökväg och stoppar inte körningen. Saknas `skills_privat.json` vid första körningen är inga skills publika. Är filen oläsbar, eller saknas den fast `skills.json` redan har kort, stoppar körningen så att den publika katalogen inte töms.

### Samlingens tillstånd (JavaScript)

**Gränssnitt:** `ladda(katalog, omdomen)`, `flytta(id, plats)`, `bedom(id, falt)`, `visa(filter, sortering)`, `exportera()`

Bakom gränssnittet döljs sammanfogningen av katalog och omdömen, rangordningen och sparandet. En ny skill hamnar sist. En skill som försvunnit behåller sina omdömen och markeras som borttagen.

- **Seam:** lagringen skickas in. I version 1 är det webbläsarens lagring, i testerna en lagring i minnet och senare en backend.
- **Invariant:** filter och sortering ändrar aldrig den sparade rangordningen.
- **Fel:** en importfil med fel format avvisas med en förklaring, och det befintliga tillståndet ligger kvar.

Skillens `id` bygger på namnet och ändras inte, eftersom omdömena hänger på det.

### Test

Båda modulerna testas bara genom sina gränssnitt. Katalogbyggaren testas med påhittade skills i en testmapp.

## Sidan

- `index.html`, `styles.css`, `tillstand.js` (samlingens tillstånd) och `script.js`, utan byggsteg och ramverk.
- Fungerar med mus, tangentbord och på mobil (375 px bredd). Varje kort kan flyttas också med knappar.
- Kommentarer visas som ren text, aldrig som HTML.
- Hörnlänkarna `{ } GitHub` och `</> teknik`, ankare på rubriker, versionsrad och README, enligt repots regler.
- Länk från Skills-sidan.

## Ändringar i skill-analys

- Läser `katalog_privat.json` och `skills_privat.json` när de finns.
- Kan bara läsa mina omdömen när den körs på min dator (till exempel i Claude Code). Grok i molnet ser dem inte, eftersom filerna inte finns på GitHub. Där får jag ladda upp `skills_privat.json` själv.
- Frågar före varje radering, även för skills på raderingslistan.
- Skiljer på det som gäller alla AI-verktyg och det som bara gäller Grok.

## Byggsteg och acceptanskriterier

1. **Skydd och katalog.** `.gitignore` uppdaterad, skriptet ger de två katalogerna. *Klart när* en testskill utan publikval saknas i `skills.json` och inga privata fält finns där.
2. **Sidan läsande.** Korten visas med filter och sortering. *Klart när* sidan fungerar på GitHub Pages utan privata filer.
3. **Redigering.** Dra, betygsätta, kommentera, importera och exportera. *Klart när* export följd av import ger samma läge.
4. **Skill-analys.** *Klart när* en körning nämner mina omdömen och inte raderar något utan ett ja.

## Version 2: backend

En databas med inloggning, till exempel Supabase, så att omdömena följer med mellan dator och mobil. Den blir en ny adapter för lagringen. Valet görs efter att version 1 har använts en tid.

## Öppna frågor

1. Ska den publika sidan visa korten i min rangordning, eller i bokstavsordning? Utkastet utgår från min rangordning.
2. Behövs ett SPEC.md-steg före kodningen? Mitt förslag är nej: gränssnitten och datafilerna står här, och projektet är litet.
