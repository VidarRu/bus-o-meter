# Bus-o-metern
Har din text glimten i ögat?

Bus-o-metern är ett litet webbverktyg för dig som skriver texter till bibliotekets evenemangskalender, sociala medier eller verksamhetsbeskrivningar. Klistra in en text, dra i spaken och se hur busig den är, från **Paragrafdamm** till **Full rulle i barnavdelningen**. Mekanikern ger dig sedan konkreta tips på vad du kan skruva bort och skruva upp.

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

**Drar ner:** stela ord som *erhålla*, *äger rum* och *kostnadsfritt*, substantivsjuka (*göra en ändring*), passiv form (*anordnas*, *erbjuds*), långa meningar (över 25 ord), långa ord, opersonliga ord (*deltagare*, *målgrupp*) och inledningar av typen ”Biblioteket arrangerar …”.

**Drar upp:** du, ni och vi, uppmaningar (”Kom!”, ”Ta med …”), frågor, vardagsord, ljudord (*psst*, *mums*), bokstavsrim, korta meningar och lagom med utropstecken och emojis. Om det blir för många ropar mätaren ”dosera!”.

Mätaren kan inte förstå riktiga skämt. Den ser bara tecken på en lekfull ton, och därför finns också allmänna ”verkstadstips”.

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

- [Svarta listan, SB PM 2011:1 (Regeringskansliet)](https://www.regeringen.se/contentassets/7ea8845f72304d098640272782e5bc26/svarta-listan---ord-och-fraser-som-kan-ersattas-i-forfattningssprak/)
- [Socialstyrelsen: Språklig profil](https://www.socialstyrelsen.se/globalassets/sharepoint-dokument/dokument-webb/ovrigt/spraklig-profil.pdf)
- [Myndigheternas skrivregler](https://regeringen.se/contentassets/5b473488ef174cff9d6dc405f9da6f1b/myndigheternas-skrivregler)
- [Afa Försäkring: Så här bygger du upp din text](https://www.afaforsakring.se/varumarke/tonalitet-och-sprak/skrivregler/sa-har-bygger-du-upp-din-text)
- [Språkbanken om LIX](https://spraakbanken.gu.se/en/node/4487)
