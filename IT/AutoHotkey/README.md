# AutoHotkey

Kents AutoHotkey-skript (version 2). Filen [`kents_Autohotkey.ahk`](./kents_Autohotkey.ahk) är **master**: den ligger i repot och ska inte kopieras till andra platser.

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

## Observera

- Kräver AutoHotkey v2.0. Filen börjar med `#Requires AutoHotkey v2.0`.
- Spara filen som UTF-8 så att å, ä och ö blir rätt.
- Repot är publikt. Lägg inga lösenord eller privata uppgifter i skriptet.
- Skriptet laddar inte ned eller kör kod från internet.

## Repo

- GitHub: https://github.com/kentlundgren/AI-teknik/tree/main/IT/AutoHotkey
- Lokal sökväg: `C:\Users\kentl\OneDrive\AI\AI-teknik\IT\AutoHotkey`
