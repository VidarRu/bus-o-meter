# Bus-o-metern v2 – design

Bygger vidare på `2026-12-04-bus-o-meter-design.md`.

## Varför
Version 1 hittar byråkratsvenska, men det är inte det största problemet i
bibliotekets kalendertexter. Problemet är att texterna är **trista**: textsnömos,
superlativ och förutsägbara formuleringar. En text kan ha du-tilltal och
utropstecken och ändå vara sömnig. Mätaren får inte luras av ytan.

Testfall från användaren (ska hamna i Fikarumsprat eller lägre, i dag 55 = Glimten i ögat):

> I december fyller vi biblioteket med glitter, pyssel och magi! Skapa stjärnor och
> dekorationer, låt fantasin flöda och kanske vågar du kliva upp på scenen för att
> sjunga, spela, berätta eller bjuda på något helt eget!

Det användaren vill se mer av: **en fråga till läsaren** eller **ett skämt i inledningen**.

## Mål
1. Nya regler som fångar trist text (källor nedan) och väger tyngre än byråkratreglerna.
2. Spaken flyttas upp till höger om mätaren. Man drar den ner och håller den kvar
   för att mäta. Ctrl/Cmd+Enter fungerar som snabbkommando. Inget resultat visas
   innan man har dragit i spaken.
3. När man hovrar över (eller fokuserar, eller trycker på) en anteckning markeras
   motsvarande ställen i texten.

## Anti-mål
- Ytliga knep (du, utropstecken, emojis) får inte ensamma ge en hög nivå.
- Spaken får inte bli ett hinder för den som använder tangentbordet.

## Nya regler (drar ner)
| Regel | Exempel | Källa |
|---|---|---|
| Evenemangsklyschor | Fri entré, Välkomna!, Passar alla åldrar, Missa inte, kul för hela familjen, för stora och små, något för alla, låt fantasin flöda, fyller … med, något helt eget, en värld av, dyk ner i, ta chansen, unik möjlighet | Användaren, WordStream m.fl. |
| Slitna/tomma superlativ | magi/magisk, spännande, intressant, fantastisk, härlig, unik, inspirerande, givande, trevlig, mysig stämning, underbar | Enchanting Marketing, Inc. |
| Fyllnadsord | verkligen, faktiskt, egentligen, helt enkelt, väldigt | Enchanting Marketing |
| "Det finns/det är … som" | "Det finns möjlighet att" → "Du kan" | Enchanting Marketing, Svarta listan |
| Svaga verb | hög andel är/finns/har/blir/sker | Enchanting Marketing, True Copy |
| Platt inledning | första meningen är lång, utan fråga, siffra, ljudord eller kontrast | Buffer, Hootsuite |
| Utropstecken i varannan mening | utropstecken utan innehåll = "ropar" | Humorråden (dosering) |

Fri entré och "Passar alla åldrar" är information, så tipset blir att säga det
med glimt ("Gratis – du behöver inte ens ta fram plånboken"), inte att ta bort det.

## Nya regler (drar upp)
| Regel | Källa |
|---|---|
| Fråga i inledningen (väger tungt) | Buffer, användaren |
| Konkreta detaljer: siffror, namn, sinnesord (doftar, knastrar, kladdig) | Enchanting Marketing, True Copy, Writer's Digest |
| Levande verb (smyga, knapra, viska, susa, slurpa) | Enchanting Marketing |
| Kontrast/vändning: "men", "fast", "utom", "förutom" i korta meningar | SPSP (benign violation), Writer's Digest |
| Avslutar med en uppmaning | Sveriges Kommunikatörer, True Copy |
| Tre-regeln: "X, Y och Z" ger ett tips om att göra sista ledet oväntat | Writer's Digest |

Plus: "Du före vi" ger ett tips när vi-formerna är fler än du-formerna.
Ändras: härlig*, magisk*, sagolik* flyttas från vardagsord till tomma superlativ;
"missa" tas bort som uppmaning. Plussidan får lägre tak så att ytan inte räcker.

## Spaken
- Lodrät spak till höger om mätaren (under mätaren på mobil), med röd knopp.
- Pekare (mus och finger): dra knoppen ner till botten och håll kvar i 1 sekund.
  Under tiden skakar spaken och en tryckmätare/ånga byggs upp. Släpper man för
  tidigt fjädrar spaken tillbaka och inget händer.
- Tangentbord: Ctrl+Enter / Cmd+Enter i textrutan. På själva spaken: Mellanslag/Enter.
- Före första dragningen: mätaren på noll, skylten säger "Dra i spaken!", anteckningarna tomma.
- Ändras texten efter en mätning blir anteckningarna gråa med beskedet
  "Texten har ändrats – dra i spaken igen". Markeringarna stängs av.

## Markering
- `analyze()` ger varje tips en lista `ranges: [{start, end}]` (teckenpositioner).
  Allmänna tips och tips om sådant som saknas får en tom lista.
- Textrutan får ett spegellager bakom sig (samma typsnitt, radbrytning och
  scroll) där markerade bitar ritas med `<mark>`. Texten går fortfarande att redigera.
- Hover, fokus (Tab) och tryck på en anteckning markerar; textrutan rullar
  till första träffen.

## Källor
Sveriges Kommunikatörer (Vässa pennan), True Copy (5 tips), Enchanting Marketing
(Weak words), Inc. (Badjectives), Writer's Digest (Comedy Writing Secrets – Triples),
Buffer och Hootsuite (hooks), SPSP/McGraw (benign violation), Time/Helitzer (THREES),
WordStream (överanvända fraser).
