---
name: skill-analys
description: "Analysera användarens skills objektivt och subjektivt. Visar användning, värdering, utvecklingspotential och rensningskandidater. Bygger vidare på tidigare analyser. Aktiveras när användaren ber om skill-analys, skillanalys, analysera mina skills eller liknande."
metadata:
  type: workflow
  version: "1.0"
  purpose: Recurring meta-analysis of the user's skills with both usage tracking and subjective value
  created: 2026-12-30
---

# Skill-analys

Producera en tydlig, konsekvent rapport över användarens skills varje gång han ber om en "skill-analys".

**Aktuellt antal skills (Grok):** 48 (efter att användaren tagit bort två skills för att komma under maxgränsen på 50).

## När du ska använda detta skill
- Användaren skriver "skill-analys", "analysera mina skills", "vilka skills används mest/minst" eller liknande.

## Arbetsgång

1. Läs in den senaste analysen från `references/usage-and-value.md` (om den finns).
2. Uppdatera loggen med eventuell ny information från den aktuella konversationen (vilka skills som använts, nya värderingar användaren nämner).
3. Producera rapporten enligt formatet nedan.
4. Lägg till 1–2 konkreta förslag på hur själva analysen kan förbättras nästa gång.
5. Spara den uppdaterade loggen i `references/usage-and-value.md`.

## Rapportformat

### Översikt
Kort sammanfattning (antal skills, närmar vi oss 50-gränsen?).

### Skills med högt subjektivt värde
Lista skills som användaren uttryckligen värderar högt, även om de används sällan.  
Exempel: `lordags-dagens-dubbel`, `kolstad-land-besok`.

### Mest använda (bedömt)
Topp 5 baserat på tillgänglig information och mönster.

### Minst använda + lågt värde
Topp 5 kandidater för eventuell borttagning (låg användning + lågt uttryckt värde + inte uppdaterad på länge).

### Utvecklingspotential
Skills som användaren vill göra bättre över tid.

### Förbättringsförslag för nästa analys
1–2 konkreta idéer (t.ex. "lägg till datum för senaste uppdatering", "be användaren sätta värde 1–5 på 3 skills").

## Viktiga principer

- Skilj alltid på **objektiv användning** och **subjektiv värdering**.
- En skill med låg användning men högt värde ska inte föreslås för borttagning.
- Bygg alltid vidare på tidigare analys – upprepa inte från noll.
- Var transparent om vad som är uppmätt och vad som är bedömt.

## Cross-references

- Lokal Grok-version: Denna skill finns också som en Grok-skill (`skill-analys`) för användaren.
- Använd `controllerutangranser-blog-generator` om du vill skriva ett inlägg om meta-användning av skills.
- Använd `ai-minne-formagor-organisation` när analysen handlar om hur skills, minne och organisation hänger ihop.

## Referenser

Ingen extern källa. Analysen bygger på användarens egna skills och uttryckta värderingar.
