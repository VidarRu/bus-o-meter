# Bus-o-metern – design

## Syfte
Ett litet webbverktyg för kollegor som jobbar med programverksamhet på biblioteket.
De klistrar in en text (evenemangskalender, inlägg i sociala medier, text om
verksamheten) och får:

1. En stor mätare som visar hur "busig" texten är – hur mycket glimt i ögat,
   personligt tilltal och lekfullhet den har.
2. Konkreta pekpinnar om vad som kan ändras för att texten ska få mer glimt.

## Mål
- Gratis att driva, ingen språkmodell, ingen server. All analys sker i webbläsaren.
- Reglerna går att förklara: varje poäng och varje tips pekar på något i texten.
- Ordlistorna ligger i en egen fil som en icke-programmerare kan redigera på GitHub.
- Steampunk-design: koppar, polerad träpanel, rör, valv, vridspakar och den stora
  Bus-o-meter-mätaren i mitten.

## Icke-mål
- Ingen automatisk omskrivning av texten (pekpinnar räcker).
- Ingen AI/språkmodell i version 1 (kan bli en frivillig knapp senare).
- Ingen inloggning, ingen lagring av texter. Inget skickas någonstans.

## Anti-mål
- Mätaren får inte belöna spam: massor av utropstecken eller emojis ska ge
  ett "dosera"-tips, inte maxpoäng.
- Tipsen får inte vara nedlåtande. Tonen i verktyget ska själv ha glimten i ögat.

## Nivåer (0–100)
| Poäng | Nivå |
|---|---|
| 0–16 | Paragrafdamm |
| 17–33 | Protokollet |
| 34–50 | Fikarumsprat |
| 51–67 | Glimten i ögat |
| 68–84 | Busfröet |
| 85–100 | Full rulle i barnavdelningen |

## Regler (grundade i research)
Källor: Svarta listan (SB PM 2011:1), Socialstyrelsens Språkliga profil,
Afa Försäkrings skrivregler, Myndigheternas skrivregler, LIX, humorråd från
copywriting/biblioteks-SoMe.

Drar ner:
- Stela ord/fraser (Svarta listan + kommun-/biblioteksord) → visar ersättare.
- Substantivsjuka ("genomföra en", "göra en ändring", "vara i behov av").
- Passiv form på -as/-s ("anordnas", "erbjuds", "arrangeras").
- Långa meningar (> 25 ord) och högt LIX.
- Långa sammansatta ord (≥ 16 tecken).
- Opersonliga ord ("man", "deltagare", "besökare", "målgrupp").
- Organisationen först i inledningen ("Biblioteket arrangerar…").

Drar upp:
- Personligt tilltal: du/dig/din, ni/er, vi/oss.
- Uppmaningar i början av en mening ("Kom", "Ta med", "Häng med").
- Frågor till läsaren.
- Vardagsord/talspråk och ljudord/interjektioner.
- Utropstecken och emojis i lagom dos.
- Bokstavsrim (tre ord i rad med samma begynnelsebokstav, eller två
  intill varandra).
- Variation i meningslängd, korta slagkraftiga meningar.

Tips som reglerna inte kan mäta (ordvitsar, oväntade kontraster, självironi)
visas som allmänna "skruvtips".

## Approaches
1. **Statisk sida, vanilla HTML/CSS/JS, GitHub Pages (vald).** Inget byggsteg,
   gratis, ordlistor i egen JS-fil. Analysmotorn är en ren modul som kan testas
   med Node.
2. React/Vite + Vercel. Bortvald: byggsteg och beroenden utan vinst, Vercel ger
   inget utan serverdel.
3. Lokal språkmodell i webbläsaren (Transformers.js/WebLLM). Bortvald för v1:
   tung nedladdning, kräver WebGPU, svag svenska och humor i små modeller.

## Arkitektur
- `index.html` – sidan.
- `css/style.css` – steampunk-stilen (CSS-gradienter + inline SVG, inga bilder).
- `js/lexicon.js` – ordlistor (redigerbar av icke-programmerare).
- `js/analyzer.js` – ren analysfunktion `analyze(text)` → `{ score, level,
  signals, tips, stats }`. Fungerar i både webbläsare och Node.
- `js/app.js` – kopplar textrutan, mätaren och tipsen.
- `tests/analyzer.test.mjs` – Node-tester (`node --test`).
- `.github/workflows/pages.yml` – publicering till GitHub Pages.

## Lämnat åt byggaren
Exakta vikter i poängmodellen, exakt utseende på detaljer i steampunk-panelen,
typsnitt (systemtypsnitt/serif, inga externa anrop).
