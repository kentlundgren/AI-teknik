# AutoHotkey

Kents AutoHotkey-skript. Filen [`kents_Autohotkey.ahk`](./kents_Autohotkey.ahk) är **master**: den ligger i repot och ska inte kopieras till andra platser.

## Prova utan att installera AutoHotkey

Skriptet finns också som ett färdigt program för Windows.

1. Ladda ner [kents_Autohotkey.exe](https://github.com/kentlundgren/AI-teknik/releases/latest/download/kents_Autohotkey.exe).
2. Dubbelklicka på filen. Windows kan varna, eftersom programmet inte är signerat. Välj då **Mer information** och **Kör ändå**, om du litar på avsändaren. Källkoden finns i [kents_Autohotkey.ahk](https://github.com/kentlundgren/AI-teknik/blob/main/IT/AutoHotkey/kents_Autohotkey.ahk).
3. Skriv `--datum` följt av mellanslag i till exempel Anteckningar. Kommandot byts mot dagens datum.
4. Tryck **Ctrl+Alt+K** för att se alla kommandon.

Programmet avslutas genom att högerklicka på den gröna ikonen med ett H nere vid klockan och välja **Exit**.

## Innehåll

| Fil | Vad den gör |
| --- | ----------- |
| [`kents_Autohotkey.ahk`](https://github.com/kentlundgren/AI-teknik/blob/main/IT/AutoHotkey/kents_Autohotkey.ahk) | Korta kommandon (`--short`, `--www`, `--swe` m.fl.), längre promptgenvägar (`--fraga`, `--fakta`, `--kk`, `--allt` m.fl.), länkkommandon som öppnar webbsidor i Chrome (`--vindkraft`, `--ahk`, `--aiforchefer`) och snabbtangenter (Ctrl+Alt+C/G/K/R) |

## Så här används den på Kents dator

1. Kör `git pull` i `C:\Users\kentl\OneDrive\AI\AI-teknik`.
2. Dubbelklicka på en **genväg** (`.lnk`) till `kents_Autohotkey.ahk` på skrivbordet. Alternativt en startfil med en enda rad:

   ```
   #Include "C:\Users\kentl\OneDrive\AI\AI-teknik\IT\AutoHotkey\kents_Autohotkey.ahk"
   ```

3. Vill du att skriptet startar med Windows: lägg genvägen i startmappen (Win+R, skriv `shell:startup`).
4. Efter varje ändring: tryck **Ctrl+Alt+R** för att ladda om skriptet.

## Ändra skriptet i en ny session

Starta sessionen med repot `AI-teknik` och skriv vad som ska ändras, till exempel "lägg till ett länkkommando `--namn` som öppnar den här adressen". Två filer beskriver rutinen:

- [AGENTS.md](https://github.com/kentlundgren/AI-teknik/blob/main/AGENTS.md), avsnittet "AutoHotkey": var master ligger och påminnelsen om omladdning.
- Skillen [kent-autohotkey](https://github.com/kentlundgren/AI-teknik/blob/main/.claude/skills/kent-autohotkey/SKILL.md): hur ett kommando läggs till, versionsrutinen, provning och felsökning.

Efter en ändring av `.ahk`-filen:

1. Kör `git pull`, om ändringen har pushats från en annan miljö än den egna datorn.
2. Tryck **Ctrl+Alt+R**. Utan omladdning kör AutoHotkey den gamla versionen.
3. Tryck **Ctrl+Alt+K** och kontrollera att rubriken visar det nya versionsnumret.
4. Prova det nya kommandot.

## Observera

- Två olika versionsnummer:
  - **Programmet** AutoHotkey måste vara version 2.0 eller senare. Därför börjar filen med `#Requires AutoHotkey v2.0`.
  - **Skriptet** har ett eget versionsnummer, till exempel 1.3. Det står överst i `.ahk`-filen och i rubriken på kommandolistan (Ctrl+Alt+K), och höjs vid varje ändring.
- Spara filen som UTF-8 så att å, ä och ö blir rätt.
- Repot är publikt. Lägg inga lösenord eller privata uppgifter i skriptet.
- Skriptet laddar inte ned eller kör kod från internet.

## Repo

- GitHub: https://github.com/kentlundgren/AI-teknik/tree/main/IT/AutoHotkey
- Lokal sökväg: `C:\Users\kentl\OneDrive\AI\AI-teknik\IT\AutoHotkey`
