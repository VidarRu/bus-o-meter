# Bus-o-metern
Har din text glimten i ögat?

Bus-o-metern är ett litet webbverktyg för dig som skriver texter till bibliotekets evenemangskalender, sociala medier eller verksamhetsbeskrivningar. Klistra in en text, **dra ner spaken bredvid mätaren och håll kvar** (eller tryck <kbd>Ctrl</kbd>+<kbd>Enter</kbd>, <kbd>⌘</kbd>+<kbd>Enter</kbd> på Mac). Då ser du hur busig texten är, från **Paragrafdamm** till **Full rulle i barnavdelningen**. Mekanikern ger dig sedan konkreta tips på vad du kan skruva bort och skruva upp. Om du håller musen över ett tips lyser motsvarande ställe i texten upp.

**Ingen text lämnar din dator.** Allt räknas ut med regler direkt i webbläsaren, utan AI, cookies eller lagring.

## Nivåerna

| Poäng | Nivå |
|---|---|
| 0–16 | Paragrafdamm |
| 17–33 | Protokollet |
| 34–50 | Fikarumsprat |
| 51–67 | Glimten i ögat |
| 68–84 | Busfröet |
| 85–100 | Full rulle i barnavdelningen |

## Vad mätaren tittar på

Det största problemet i evenemangstexter är sällan byråkratsvenska, utan att texten är **trist**: textsnömos, superlativ och förutsägbara formuleringar. Därför väger de reglerna tyngst.

**Drar ner:**
- klyschor som *Fri entré*, *Välkomna!*, *Passar alla åldrar* och *låt fantasin flöda*
- tomma superlativ som *magi*, *spännande* och *fantastisk*
- en platt inledning och utropstecken i varannan mening
- fyllnadsord och svaga verb (*är/finns/har*)
- stela myndighetsord (*erhålla*, *äger rum*), substantivsjuka och passiv form
- långa meningar och opersonliga ord (*deltagare*, *målgrupp*)

**Drar upp:**
- **en fråga i inledningen**, vilket väger tyngst
- konkreta detaljer (siffror, namn, sinnesord), levande verb och vändningar
- du-tilltal och uppmaningar, gärna som sista mening
- vardagsord, ljudord (*psst*, *mums*), bokstavsrim och korta meningar

Mätaren hittar också uppräkningar i tre led och föreslår att du gör det sista ledet oväntat.

Mätaren förstår inte riktiga skämt. Den ser tecken på en lekfull ton, och därför finns också verkstadstips om ofarliga regelbrott, överdrifter och vändningar.

## Lägg till egna ord

Alla ordlistor finns i [`js/lexicon.js`](js/lexicon.js). Öppna filen på GitHub, klicka på pennan och lägg till en rad, till exempel:

```js
{ hitta: 'vederbörlig*', byt: 'rätt' },
```

En `*` betyder ”vilken ändelse som helst”. Spara med ”Commit changes”, så uppdateras sidan av sig själv efter någon minut.

## Publicering

Sidan publiceras med GitHub Pages varje gång något hamnar på `main`. Inställningen behöver bara göras en gång: gå till **Settings → Pages → Build and deployment → Source** och välj **GitHub Actions**.

## Köra lokalt

```bash
python3 -m http.server 8000
```

Öppna sedan http://localhost:8000. Testerna körs med `npm test` och kräver Node 22.

## Källor

**Klarspråk och myndighetssvenska:**
- [Svarta listan, SB PM 2011:1 (Regeringskansliet)](https://www.regeringen.se/contentassets/7ea8845f72304d098640272782e5bc26/svarta-listan---ord-och-fraser-som-kan-ersattas-i-forfattningssprak/)
- [Socialstyrelsen: Språklig profil](https://www.socialstyrelsen.se/globalassets/sharepoint-dokument/dokument-webb/ovrigt/spraklig-profil.pdf)
- [Myndigheternas skrivregler](https://regeringen.se/contentassets/5b473488ef174cff9d6dc405f9da6f1b/myndigheternas-skrivregler)
- [Afa Försäkring: Så här bygger du upp din text](https://www.afaforsakring.se/varumarke/tonalitet-och-sprak/skrivregler/sa-har-bygger-du-upp-din-text)
- [Språkbanken om LIX](https://spraakbanken.gu.se/en/node/4487)

**Engagerande och rolig text:**
- [Sveriges Kommunikatörer: Vässa pennan](https://www.sverigeskommunikatorer.se/kunskap/nyheter/vassa-pennan---sa-skriver-du-content-ux-och-copy-som-engagerar-din-malgrupp)
- [True Copy: 5 tips för att skriva copy som engagerar](https://www.truecopy.se/skriva-copy-som-engagerar/)
- [Enchanting Marketing: Weak words](https://enchantingmarketing.com/weak-words)
- [Inc.: Avoid badjectives](https://www.inc.com/joel-schwartzberg/avoid-badjectives-other-tips-for-using-adjectives-in-business-writing.html)
- [Writer's Digest: Comedy Writing Secrets – Triples](https://writersdigest.com/there-are-no-rules/comedy-writing-secrets-triples)
- [Buffer: Social media hooks](https://buffer.com/resources/social-media-hooks/)
- [SPSP: What theory best explains humor? (McGraw m.fl.)](https://www.spsp.org/news-center/blog/warren-barsky-mcgraw-humor-theory)
- [WordStream: Most overused marketing phrases](https://www.wordstream.com/blog/most-overused-marketing-phrases)
