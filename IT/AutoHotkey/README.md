# AutoHotkey

Kents AutoHotkey-skript. Filen [`kents_Autohotkey.ahk`](./kents_Autohotkey.ahk) är **master**: den ligger i repot och ska inte kopieras till andra platser.

## Prova utan att installera AutoHotkey

Skriptet finns också som ett färdigt program för Windows. **Just nu kan version 1.3 (2026-12-16) laddas ner**, från releasen [Kents AutoHotkey-skript 1.3](https://github.com/kentlundgren/AI-teknik/releases/tag/autohotkey-v1.3).

En release är en namngiven version med en färdig fil att ladda ner ([GitHub, u.å.](https://docs.github.com/en/repositories/releasing-projects-on-github/about-releases)). Den uppdateras inte av sig själv: `.ahk`-filen i repot kan vara nyare än programmet i releasen. Alla versioner som har släppts finns under [Releases](https://github.com/kentlundgren/AI-teknik/releases).

1. Ladda ner [kents_Autohotkey.exe, version 1.3](https://github.com/kentlundgren/AI-teknik/releases/download/autohotkey-v1.3/kents_Autohotkey.exe).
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

## Så hanteras .exe-filen

`.exe`-filen byggs av `.ahk`-filen och delas i en [release](https://github.com/kentlundgren/AI-teknik/releases). Den läggs **inte** in i repot:

- **I repot** ligger det som skrivs och ändras för hand (`.ahk`-filen och README). Ändringarna syns rad för rad.
- **I en release** ligger det som byggs av de filerna (`.exe`-filen).
- En binärfil i repot sparas i historiken för varje ny version, så att repot växer. Den kan inte jämföras rad för rad, och den kan börja skilja sig från filen i releasen.
- Raden `*.exe` i [.gitignore](https://github.com/kentlundgren/AI-teknik/blob/main/.gitignore) gör att Git hoppar över programfiler i hela repot, så att de inte följer med i en commit av misstag.

Ny version, steg för steg:

1. Ändra `.ahk`-filen och höj versionen.
2. Högerklicka på `.ahk`-filen och välj **Compile Script**, så byggs en ny `.exe`-fil.
3. Skapa en [ny release](https://github.com/kentlundgren/AI-teknik/releases/new) med en ny tagg, till exempel `autohotkey-v1.4`, och bifoga `.exe`-filen.
4. Ändra versionsnumret, datumet och länkarna i avsnittet "Prova utan att installera AutoHotkey" ovan.

## Källor

GitHub (u.å.) *About releases*. Tillgänglig på: [https://docs.github.com/en/repositories/releasing-projects-on-github/about-releases](https://docs.github.com/en/repositories/releasing-projects-on-github/about-releases) (hämtad 2026-12-16). *(GitHubs egen beskrivning av vad en release är och hur den hänger ihop med taggar.)*

## Repo

- GitHub: https://github.com/kentlundgren/AI-teknik/tree/main/IT/AutoHotkey
- Lokal sökväg: `C:\Users\kentl\OneDrive\AI\AI-teknik\IT\AutoHotkey`
