; =====================================================
; kents_Autohotkey.ahk  –  Kents AutoHotkey-skript (master)
; =====================================================
; VERSION:        1.3
; SENAST ÄNDRAD:  2026-12-16
; SENASTE ÄNDRING: Nytt länkkommando --aiforchefer som öppnar kursen
;                  "AI för chefer" i Chrome.
;
; Ändringslogg (nyast överst). Uppdatera versionen här OCH på raden
; SkriptVersion nedan varje gång filen ändras:
;   1.3  2026-12-16  Länkkommando: --aiforchefer (kursen AI för chefer).
;   1.2  2026-12-16  Versionsrad och ändringslogg överst.
;   1.1  2026-12-16  Länkkommandon: --vindkraft (två Chrome-flikar) och --ahk.
;   1.0  2026-12-16  Första versionen i repot, hämtad från fakta.ahk.
;                    Personnamn ersatt med initialer (LA).
; =====================================================
; Vad filen gör:
;   * Korta kommandon (hotstrings) som --short, --www, --swe m.fl.
;     Skriv kommandot + mellanslag/Enter så ersätts det av en färdig text.
;   * Längre promptgenvägar (--fraga, --fakta, --kk, --allt m.fl.)
;     som klistras in via urklippet.
;   * Länkkommandon (--vindkraft, --ahk, --aiforchefer) som öppnar
;     webbsidor i Chrome.
;   * Snabbtangenter: Ctrl+Alt+C (Claude), Ctrl+Alt+G (ChatGPT),
;     Ctrl+Alt+K (visa lista), Ctrl+Alt+R (ladda om skriptet).
;
; Så här används filen:
;   Det här är MASTER-filen. Den ligger i Git-repot och ska inte kopieras.
;   Skrivbordet har bara en genväg (.lnk) till den här filen, eller en
;   startfil med en enda rad:
;       #Include "C:\Users\kentl\OneDrive\AI\AI-teknik\IT\AutoHotkey\kents_Autohotkey.ahk"
;   Efter ändringar (t.ex. git pull): tryck Ctrl+Alt+R för att ladda om.
;
; Teckenkodning: spara som UTF-8 så att å, ä och ö blir rätt.
; =====================================================

; Kräver AutoHotkey version 2. Startar man med v1 visas ett fel.
#Requires AutoHotkey v2.0
; Bara en instans av skriptet åt gången. En ny start ersätter den gamla.
#SingleInstance Force

; Versionen som visas i rubriken på kommandolistan.
; Ska stämma med VERSION och SENAST ÄNDRAD i rubriken överst.
SkriptVersion := "1.3 (2026-12-16)"

; =====================================================
; Hjälpfunktion: klistrar in text via urklippet
; (radbrytningar skickar inte meddelandet i en chatt)
; =====================================================
KlistraIn(text) {
    sparat := ClipboardAll()   ; 1. Spara urklippets nuvarande innehåll
    A_Clipboard := text        ; 2. Lägg texten som ska klistras in i urklippet
    ClipWait(1)                ; 3. Vänta högst 1 s tills urklippet är klart
    Send("^v")                 ; 4. Skicka Ctrl+V = klistra in
    Sleep(200)                 ; 5. Ge programmet tid att hinna klistra in
    A_Clipboard := sparat      ; 6. Återställ det ursprungliga urklippet
}

; =====================================================
; Hjälpfunktion: öppnar en eller flera webbadresser i Chrome
; Varje adress blir en egen flik. Chrome öppnas om det inte redan körs.
; Använd:  OppnaIChrome("https://adress1", "https://adress2")
; =====================================================
OppnaIChrome(adresser*) {                  ; * = tar emot valfritt antal adresser
    kommando := "chrome.exe"               ; Windows hittar Chrome via sitt registrerade namn
    for adress in adresser                 ; Gå igenom varje adress
        kommando .= ' "' adress '"'        ; Lägg till adressen inom citattecken
    try {
        Run(kommando)                      ; Starta Chrome med alla adresser som flikar
    } catch {
        ; Hittas inte Chrome: öppna adresserna i standardwebbläsaren i stället
        for adress in adresser
            Run(adress)
    }
}

; =====================================================
; Textbitar: skrivs en gång och används av flera genvägar
; =====================================================
TxtFraga := "
(LTrim
Innan du börjar: ställ de frågor du behöver för att göra rätt, högst fem. Vänta på mina svar. Gissa inte.
)"

TxtFakta := "
(LTrim
Hitta inte på fakta, siffror, källor eller citat. Skilj på tre saker: det som är verifierat, det som är din tolkning och det som är okänt. Saknas ett svar, skriv att det saknas.
)"

TxtForklara := "
(LTrim
Förklara förkortningar, facktermer och egennamn första gången de förekommer, i en kort parentes. Hämta förklaringen ur källan. Gissa inte. Finns ingen förklaring, skriv det.
)"

TxtTon := "
(LTrim
Skriv naturlig svenska med korrekt å, ä och ö. Rubriker skrivs med gemener utom första ordet, egennamn och förkortningar. Undvik typiska AI-mönster: onödiga förbehåll, tillägg av typen 'det är X, inte Y', avslutande sammanfattningar som upprepar texten och fraser som 'det är viktigt att komma ihåg'.
)"

TxtGranska := "
(LTrim
Granska min text som en kritisk läsare. Säg vad som är oklart, vad som saknar stöd och var argumentationen brister. Skriv inte om texten, utan lista vad jag bör ändra och varför.
)"

TxtKK := "
(LTrim
Följ Kents källstandard (skillen kent-referens) för alla källor:
1. Harvardform i löptext: (författare/organisation, år, s. X) sist i meningen. Aldrig en etikett som PM, rapporten eller källan.
2. Länka första hänvisningen till varje källa, och länka till rätt sida i PDF med #page=N.
3. Öppna och verifiera varje källa och länk innan du använder den. Hitta aldrig på metadata, sidnummer, DOI eller år.
4. Avsluta med en alfabetisk och osiffrad referenslista. Varje källa är en egen post.
5. Skriv ut hela webbadressen efter varje post, som en klickbar länk. DOI skrivs som https://doi.org/...
6. Ange hämtdatum för webbkällor som kan ändras.
7. Efter varje post: en kort kursiv parentes som säger vad källan innehåller och varför den är med. Skriv inte vad du har läst eller vad källan saknar.
8. Behöver du fler detaljer: läs den fullständiga standarden. I Claude Code finns den i skillen kent-referens-skill (~/.claude/skills/kent-referens-skill/SKILL.md). I claude.ai och Cowork heter skillen kent-referens. Finns ingen av dem i den här miljön: be mig klistra in standarden.
)"

; =====================================================
; Korta kommandon (vanliga textgenvägar)
; Skriv kommandot och tryck mellanslag eller Enter
; =====================================================
::--short::Svara med högst en kort mening.
::--www::Sök på flera tillförlitliga webbplatser och ange källänk i svaret.
::--swe::Översätt till svenska.
::--eng::Översätt till engelska.
::--cot::Resonera steg för steg och avsluta med en slutsats.
::--q::Citera ordagrant ur källan som du hämtar uppgifterna från.
::--tell::Berätta vad som ska ändras i texten. Skriv inte ut den igen.
::--table::Visa svaret som en tabell.
::--ul::Använd en punktlista i svaret.
::--kle::Du känner till Kent Lundgrens bakgrund.
::--laa::Du känner till LA:s bakgrund.

; Dagens datum, till exempel 2026-12-15
::--datum::
{
    SendText(FormatTime(, "yyyy-MM-dd"))
}

; =====================================================
; Längre promptgenvägar, var för sig
; =====================================================
::--fraga::
{
    KlistraIn(TxtFraga)
}

::--fakta::
{
    KlistraIn(TxtFakta)
}

::--forklara::
{
    KlistraIn(TxtForklara)
}

::--ton::
{
    KlistraIn(TxtTon)
}

::--granska::
{
    KlistraIn(TxtGranska)
}

::--kk::
{
    KlistraIn(TxtKK)
}

; =====================================================
; Kombination: fråga, fakta, förklara och ton på en gång
; Vill du ha med källstandarden: lägg till  "`n`n" TxtKK
; =====================================================
::--allt::
{
    KlistraIn(TxtFraga "`n`n" TxtFakta "`n`n" TxtForklara "`n`n" TxtTon)
}

; =====================================================
; Hela källskillen från en textfil (ändra sökvägen vid behov)
; =====================================================
::--kkfull::
{
    fil := A_MyDocuments "\kent-referens.txt"
    if !FileExist(fil) {
        MsgBox("Hittar inte filen: " fil)
        return
    }
    KlistraIn(FileRead(fil, "UTF-8"))
}

; =====================================================
; Länkar: skriv kommandot och tryck mellanslag eller Enter
; Kommandot raderas och webbsidorna öppnas i Chrome
; =====================================================

; Vindkraftskalkylen i en flik och Länsstyrelsens vindbrukskarta i en annan
::--vindkraft::
{
    OppnaIChrome("https://kentlundgren.github.io/Vindkraft/vindkraftskalkyl/"
               , "https://ext-webbgis.lansstyrelsen.se/vbk/")
}

; AutoHotkey-mappen i Kents repo på GitHub
::--ahk::
{
    OppnaIChrome("https://github.com/kentlundgren/AI-teknik/tree/main/IT/AutoHotkey")
}

; Kursen "AI för chefer" (mappen i Kents repo Studier på GitHub)
; Så här går det till:
;   1. Du skriver --aiforchefer följt av mellanslag, Enter eller ett annat
;      avslutande tecken. Först då reagerar AutoHotkey.
;   2. AutoHotkey raderar det du skrev, så att inget blir kvar i texten.
;   3. Koden mellan klamrarna { } körs. Den anropar hjälpfunktionen
;      OppnaIChrome (längre upp i filen) med en enda adress.
;   4. OppnaIChrome startar chrome.exe med adressen som ny flik. Körs
;      Chrome redan hamnar fliken i det öppna fönstret. Går Chrome inte
;      att starta öppnas adressen i standardwebbläsaren i stället.
; Skriptet hämtar ingenting självt, det ber bara webbläsaren visa sidan.
::--aiforchefer::
{
    OppnaIChrome("https://github.com/kentlundgren/Studier/tree/main/2026_host/AI_for_chefer")
}

; =====================================================
; Visa alla kommandon i en ruta
; Skriv --kommandon  eller tryck Ctrl+Alt+K
; =====================================================
VisaKommandon() {
    lista := "
    (LTrim
    KORTA KOMMANDON
    --short    högst en kort mening
    --www      sök på flera webbplatser, med källänk
    --swe      översätt till svenska
    --eng      översätt till engelska
    --cot      resonera steg för steg
    --q        citera ordagrant ur källan
    --tell     säg vad som ska ändras
    --table    visa som tabell
    --ul       punktlista
    --kle      Kents bakgrund
    --laa      LA:s bakgrund
    --datum    dagens datum

    LÄNGRE PROMPTAR
    --fraga    ställ frågor först
    --fakta    inga påhittade uppgifter
    --forklara förklara termer
    --ton      naturlig svenska
    --granska  kritisk granskning av min text
    --kk       källstandarden, kort
    --kkfull   källstandarden, hela filen
    --allt     fraga + fakta + forklara + ton

    LÄNKAR (öppnas i Chrome)
    --vindkraft vindkraftskalkyl + Länsstyrelsens karta
    --ahk      AutoHotkey-mappen på GitHub
    --aiforchefer kursen AI för chefer på GitHub

    GENVÄGAR
    Ctrl+Alt+C  öppna Claude
    Ctrl+Alt+G  öppna ChatGPT
    Ctrl+Alt+K  visa den här listan
    Ctrl+Alt+R  ladda om skriptet
    )"
    MsgBox(lista, "Mina kommandon - version " SkriptVersion)
}

::--kommandon::
{
    VisaKommandon()
}


; =====================================================
; Genvägar (hotkeys)
; ^ = Ctrl, ! = Alt
; =====================================================
^!c::Run("https://claude.ai")        ; Ctrl+Alt+C öppnar Claude
^!g::Run("https://chatgpt.com")      ; Ctrl+Alt+G öppnar ChatGPT
^!r::Reload()                        ; Ctrl+Alt+R laddar om skriptet
^!k::VisaKommandon()                 ; Ctrl+Alt+K visar alla kommandon
