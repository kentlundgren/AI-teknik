---
name: kent-autohotkey
description: Recept för att ändra Kents AutoHotkey-skript (IT/AutoHotkey/kents_Autohotkey.ahk). Använd när Kent vill lägga till, ändra eller felsöka ett kommando, en hotstring, en snabbtangent eller en länkgenväg, nämner AutoHotkey eller .ahk, eller säger att ett --kommando inte fungerar.
---

# AutoHotkey-skriptet

Version 1.0 (2026-12-16)

## Var filen finns

- **Master:** `IT/AutoHotkey/kents_Autohotkey.ahk` i det här repot. Den kopieras inte någon annanstans.
- **GitHub:** [kents_Autohotkey.ahk](https://github.com/kentlundgren/AI-teknik/blob/main/IT/AutoHotkey/kents_Autohotkey.ahk)
- **Lokalt:** `C:\Users\kentl\OneDrive\AI\AI-teknik\IT\AutoHotkey\kents_Autohotkey.ahk`
- En genväg i Windows Autostart-mapp (`shell:startup`) pekar på masterfilen.

## Lägga till ett kommando

1. Läs `kents_Autohotkey.ahk` och [README.md](https://github.com/kentlundgren/AI-teknik/blob/main/IT/AutoHotkey/README.md) i samma mapp, och följ filens stil.
2. Kontrollera att kommandonamnet är ledigt.
3. Länkkommando: kontrollera först att adressen svarar och leder till rätt sida. Går den inte att nå (till exempel 403 eller 404), säg det innan något läggs in. Gissa inte.
4. Lägg in koden. Länkkommandon anropar hjälpfunktionen `OppnaIChrome`. Längre text klistras in med `KlistraIn`.
5. Skriv kommentarer som beskriver i detalj vad som händer.
6. Lägg till kommandot i listan i `VisaKommandon()`, i filens rubrikkommentar och i README.md.

```autohotkey
; Vad sidan är
::--namn::
{
    OppnaIChrome("https://exempel.se/sida/")
}
```

## Versionsrutinen

Höj versionen vid varje ändring av filen (1.3 blir 1.4) och sätt dagens datum:

1. `VERSION`, `SENAST ÄNDRAD` och `SENASTE ÄNDRING` i rubriken.
2. Raden `SkriptVersion :=` nära början av koden.
3. En ny rad överst i ändringsloggen.

Båda ställena (rubriken och `SkriptVersion`) ska alltid stämma överens.

## Release med färdigt program (.exe)

`.exe`-filen delas i en GitHub Release och committas inte (`*.exe` står i `.gitignore`). Skapa en release bara när Kent ber om det, eftersom den blir publik direkt.

1. Kent kompilerar `.ahk`-filen till `kents_Autohotkey.exe`. Kontrollera att filen innehåller rätt `SkriptVersion`.
2. Tagg `autohotkey-vX.Y` på `main`, titel "Kents AutoHotkey-skript X.Y", `.exe`-filen som bilaga.
3. Testa nedladdningslänken.
4. Uppdatera avsnittet "Prova utan att installera AutoHotkey" i README.md: versionsnummer, datum, länken till releasen och nedladdningslänken.

## Regler

- Repot är publikt: inga lösenord, och personnamn bara som initialer.
- Skriptet ska aldrig själv hämta eller köra kod från internet. Att öppna en sida i webbläsaren går bra.
- Spara som UTF-8 så att å, ä och ö blir rätt.
- Committa och pusha inte på eget initiativ. Visa ändringarna (diff) och vänta på Kents ja. Säger Kent ja: pusha till `main` och bekräfta mot GitHub att commiten finns.

## Provning

- **Molnsession (Linux):** AutoHotkey kan inte köras. Ändringen är oprovad tills Kent har testat den på sin Windows-dator. Säg det.
- **Lokal session på Kents dator:** syntaxen kan kontrolleras utan att skriptet körs (PowerShell):

  ```powershell
  & "C:\Program Files\AutoHotkey\v2\AutoHotkey64.exe" /ErrorStdOut /validate "C:\Users\kentl\OneDrive\AI\AI-teknik\IT\AutoHotkey\kents_Autohotkey.ahk"
  ```

  Funktionen provar Kent. Starta inte om hans körande skript utan att han ber om det.

## Avsluta alltid med påminnelsen

Varje svar där `.ahk`-filen har ändrats slutar med de här stegen, med det nya versionsnumret utskrivet:

1. `git pull` i Cursor, om ändringen har pushats från en annan miljö än Kents dator.
2. **Ctrl+Alt+R** laddar om skriptet.
3. **Ctrl+Alt+K** visar listan. Rubriken ska visa det nya versionsnumret.
4. Prova det nya eller ändrade kommandot.

## Felsökning: kommandot fungerar inte

1. Visar Ctrl+Alt+K ett äldre versionsnummer än filen? Då är skriptet inte omladdat.
2. Hjälper inte Ctrl+Alt+R: kontrollera vilken fil den körande processen använder och vart Autostart-genvägen pekar (PowerShell):

   ```powershell
   Get-CimInstance Win32_Process -Filter "Name LIKE 'AutoHotkey%'" | Select-Object CreationDate, CommandLine
   ```
