// =====================================================================
//  BUS-O-METERNS ORDFÖRRÅD
// =====================================================================
//  Här bor alla ordlistor som mätaren använder. Du kan redigera filen
//  direkt på GitHub (pennan uppe till höger) – ingen programmering krävs.
//
//  Små regler:
//   • Skriv orden med små bokstäver.
//   • En stjärna * betyder "vilken ändelse som helst".
//     "erhåll*" hittar alltså erhålla, erhåller, erhållit, erhållits …
//   • Mellanslag fungerar: "äger rum" hittar "äger rum".
//   • "byt" är ett ersättningsord, "råd" är ett tips med egna ord.
//   • Glöm inte kommatecknet efter varje rad, och citattecknen runt orden.
//
//  Källor: Svarta listan (Regeringskansliet, SB PM 2011:1), Socialstyrelsens
//  Språkliga profil, Afa Försäkrings skrivregler och Myndigheternas skrivregler.
// =====================================================================

// Stela ord och fraser → enklare alternativ.
export const STELA_ORD = [
  { hitta: 'erhåll*', byt: 'få' },
  { hitta: 'tillhandahåll*', byt: 'ge, låna ut eller ha' },
  { hitta: 'förelig*', byt: 'finnas' },
  { hitta: 'utgör*', byt: 'är' },
  { hitta: 'avseende', byt: 'om' },
  { hitta: 'beträffande', byt: 'om' },
  { hitta: 'angående', byt: 'om' },
  { hitta: 'äga rum', byt: 'vara, bli eller hända' },
  { hitta: 'äger rum', byt: 'är, blir eller händer' },
  { hitta: 'ägde rum', byt: 'var eller hände' },
  { hitta: 'kostnadsfri*', byt: 'gratis' },
  { hitta: 'avgiftsfri*', byt: 'gratis' },
  { hitta: 'ingen föranmälan krävs', byt: 'Du behöver inte anmäla dig – bara kom!' },
  { hitta: 'föranmälan', byt: 'anmäl dig' },
  { hitta: 'anmälan sker', byt: 'anmäl dig' },
  { hitta: 'i syfte att', byt: 'för att' },
  { hitta: 'i samband med', byt: 'när eller vid' },
  { hitta: 'i enlighet med', byt: 'enligt' },
  { hitta: 'med anledning av', byt: 'eftersom' },
  { hitta: 'inom ramen för', byt: 'i' },
  { hitta: 'i form av', byt: 'som' },
  { hitta: 'under förutsättning att', byt: 'om' },
  { hitta: 'i den mån', byt: 'om' },
  { hitta: 'i dagsläget', byt: 'nu' },
  { hitta: 'i nuläget', byt: 'nu' },
  { hitta: 'för närvarande', byt: 'just nu' },
  { hitta: 'framgent', byt: 'framöver' },
  { hitta: 'med fördel', byt: 'gärna' },
  { hitta: 'utan dröjsmål', byt: 'genast' },
  { hitta: 'omgående', byt: 'direkt' },
  { hitta: 'samt', byt: 'och' },
  { hitta: 'därmed', byt: 'så (eller stryk)' },
  { hitta: 'härmed', råd: 'stryk det, det behövs inte' },
  { hitta: 'således', byt: 'alltså eller så' },
  { hitta: 'emellertid', byt: 'men' },
  { hitta: 'huruvida', byt: 'om' },
  { hitta: 'torde', byt: 'bör nog' },
  { hitta: 'därtill', byt: 'dessutom' },
  { hitta: 'jämte', byt: 'med' },
  { hitta: 'eljest', byt: 'annars' },
  { hitta: 'envar', byt: 'alla' },
  { hitta: 'erforderlig*', byt: 'som behövs' },
  { hitta: 'erlägg*', byt: 'betala' },
  { hitta: 'nyttja*', byt: 'använda' },
  { hitta: 'tillställ*', byt: 'skicka eller ge' },
  { hitta: 'avsänd*', byt: 'skicka' },
  { hitta: 'inkomma*', byt: 'skicka in' },
  { hitta: 'påbörja*', byt: 'börja' },
  { hitta: 'införskaffa*', byt: 'skaffa eller köpa' },
  { hitta: 'anskaffa*', byt: 'skaffa' },
  { hitta: 'inneha*', byt: 'ha' },
  { hitta: 'inhämta*', byt: 'ta reda på' },
  { hitta: 'vederbörande', byt: 'du (eller den det gäller)' },
  { hitta: 'nedanstående', byt: 'det här' },
  { hitta: 'ovanstående', byt: 'det här' },
  { hitta: 'ovannämnd*', byt: 'den' },
  { hitta: 'dylik*', byt: 'sådan' },
  { hitta: 'deltaga', byt: 'vara med' },
  { hitta: 'deltagande', byt: 'att vara med' },
  { hitta: 'anordna*', byt: 'ordna, fixa eller bjuda in till' },
  { hitta: 'arrangera*', byt: 'ordna eller bjuda in till' },
  { hitta: 'arrangemang*', råd: 'säg vad det är: kalas, träff, pysselkväll …' },
  { hitta: 'aktiviteten', råd: 'säg vad ni gör: pyssel, läsning, spel …' },
  { hitta: 'aktiviteter', råd: 'säg vad ni gör: pyssel, läsning, spel …' },
  { hitta: 'verksamheten', råd: 'säg vad ni gör, eller skriv ”vi”' },
  { hitta: 'information om', byt: 'vi berättar om' },
  { hitta: 'informera*', byt: 'berätta' },
  { hitta: 'underrätta*', byt: 'berätta' },
  { hitta: 'meddela*', byt: 'berätta' },
  { hitta: 'uppmana*', byt: 'be' },
  { hitta: 'hänvisa*', byt: 'tipsa om' },
  { hitta: 'åtgärd*', råd: 'säg vad som faktiskt görs' },
  { hitta: 'tillgodose*', byt: 'ordna' },
  { hitta: 'förfrågan', byt: 'fråga' },
  { hitta: 'sker', byt: 'blir eller händer' },
];

// Substantivsjuka: verb som gjorts om till substantiv och behöver ett
// extra hjälpverb. Skriv hellre verbet direkt.
export const SUBSTANTIVSJUKA = [
  { hitta: 'genomför* en', råd: 'skriv verbet direkt – ”undersöka” i stället för ”genomföra en undersökning”' },
  { hitta: 'genomförande*', byt: 'att göra' },
  { hitta: 'göra en ändring', byt: 'ändra' },
  { hitta: 'göra en kontroll', byt: 'kontrollera' },
  { hitta: 'göra en bedömning', byt: 'bedöma' },
  { hitta: 'göra en genomgång', byt: 'gå igenom' },
  { hitta: 'göra en presentation', byt: 'presentera' },
  { hitta: 'göra besök', byt: 'besöka' },
  { hitta: 'hålla en presentation', byt: 'berätta om' },
  { hitta: 'ge en presentation', byt: 'berätta om' },
  { hitta: 'ge en beskrivning', byt: 'beskriva' },
  { hitta: 'i behov av', byt: 'behöva' },
  { hitta: 'ta beslut', byt: 'bestämma' },
  { hitta: 'fatta beslut', byt: 'bestämma' },
  { hitta: 'lägga fram ett förslag', byt: 'föreslå' },
  { hitta: 'vidta* åtgärder', byt: 'göra något' },
  { hitta: 'ta del av', byt: 'läsa, se eller lyssna på' },
  { hitta: 'ha* möjlighet att', byt: 'kan' },
  { hitta: 'ges möjlighet att', byt: 'får' },
  { hitta: 'komma till användning', byt: 'användas' },
];

// Passiv form: vanliga passiva verb i evenemangstexter. Dessutom fångas
// alla ord på -eras/-erades (arrangeras, presenteras, serveras …).
export const PASSIVA_VERB = [
  'anordnas', 'anordnades', 'erbjuds', 'erbjöds', 'genomförs', 'genomfördes',
  'tillhandahålls', 'krävs', 'bjuds', 'hålls', 'hölls', 'meddelas', 'avslutas',
  'inleds', 'påbörjas', 'planeras', 'begränsas', 'välkomnas', 'ombeds',
  'förväntas', 'tillämpas', 'visas', 'ges', 'gavs', 'anmäls', 'bokas',
  'debiteras', 'arrangeras', 'öppnas', 'stängs',
];

// Opersonliga ord som håller läsaren på armlängds avstånd.
export const OPERSONLIGA_ORD = [
  'man', 'deltagare*', 'besökare*', 'målgrupp*', 'allmänhet*', 'berörda',
  'brukare*', 'låntagare*', 'personer', 'individ*', 'medborgare*',
  'invånare*', 'kommuninvånare*',
];

// Inledningar där organisationen står först ("Biblioteket arrangerar …").
export const ORGANISATIONSORD = [
  'biblioteket', 'stadsbiblioteket', 'huvudbiblioteket', 'kommunen',
  'förvaltningen', 'kulturförvaltningen', 'enheten', 'avdelningen',
  'verksamheten', 'arrangören', 'filialen', '*biblioteket',
];
export const STELA_INLEDNINGAR = ['i samarbete med', 'inom ramen för', 'med anledning av'];

// Personligt tilltal. Du-formerna väger lite tyngre.
export const TILLTAL_DU = ['du', 'dig', 'din', 'ditt', 'dina', 'ni', 'er', 'ert', 'era'];
export const TILLTAL_VI = ['vi', 'oss', 'vår', 'vårt', 'våra'];

// Uppmaningar – verb i början av en mening.
export const UPPMANINGAR = [
  'kom', 'ta', 'häng', 'testa', 'prova', 'låna', 'upptäck', 'lyssna', 'kika',
  'titta', 'spana', 'följ', 'skriv', 'läs', 'gör', 'bygg', 'missa', 'passa',
  'boka', 'anmäl', 'hoppa', 'dyk', 'glöm', 'tänk', 'föreställ', 'upplev',
  'lär', 'rita', 'spela', 'sjung', 'dansa', 'skratta', 'möt', 'träffa',
  'gissa', 'kolla', 'låt', 'släng', 'smyg', 'klä', 'sätt',
  'kliv', 'spring', 'vänta', 'hör', 'se', 'fixa', 'pyssla', 'mys', 'slå',
];

// Vardagsord och talspråk som ger texten värme.
export const VARDAGSORD = [
  'kul', 'roligt', 'roliga', 'mys', 'mysig*', 'mysa', 'myser', 'fika*', 'grej*', 'typ',
  'super*', 'jätte*', 'skön*', 'härlig*', 'toppen', 'grymt', 'grym', 'coolt',
  'cool', 'najs', 'liksom', 'ju', 'haha*', 'hihi*', 'fniss*', 'skratt*',
  'hejsan', 'tjena', 'hallå', 'kompis*', 'nalle*', 'gött', 'gosig*', 'pirr*',
  'spännand*', 'galen*', 'galna', 'tokig*', 'knasig*', 'busig*', 'bus', 'busa*',
  'lekfull*', 'sagolik*', 'magisk*', 'hemlig*', 'pyssel*', 'pyssla*', 'kalas*',
  'godis', 'bulle*', 'kakor', 'monster', 'drak*', 'troll*', 'spök*', 'pirat*',
  'äventyr*', 'snacka*', 'häng', 'hänga', 'hänger', 'nörd*', 'favorit*', 'älska*',
  'massor', 'hur kul', 'så kul', 'klart', 'lagom',
];

// Ljudord och interjektioner – små utrop som ger texten röst.
export const LJUDORD = [
  'psst', 'mums', 'hoppsan', 'oj', 'ojoj', 'wow', 'hurra', 'pang', 'bom',
  'plopp', 'svisch', 'tjohej', 'tjoho', 'aha', 'jippi', 'hmm', 'oops',
  'åh', 'åååh', 'japp', 'nähä', 'jaha', 'voff', 'mjau', 'brum', 'krax',
  'poff', 'plask', 'zzz', 'tadaa', 'tada', 'tjolahopp', 'hej hopp', 'yes',
  'jajamensan', 'minsann', 'hoho', 'buu', 'bu', 'uh', 'aj', 'nämen', 'heja',
];

// Småord som inte räknas när mätaren letar efter bokstavsrim.
export const SMAORD = [
  'och', 'i', 'på', 'en', 'ett', 'att', 'som', 'med', 'för', 'av', 'till',
  'det', 'den', 'de', 'är', 'om', 'så', 'men', 'vi', 'du', 'ni', 'har', 'kan',
  'från', 'under', 'över', 'eller', 'inte', 'också', 'man', 'sig', 'sin',
];

// Allmänna skruvtips – sådant som regler inte kan mäta men som gör texten roligare.
export const SKRUVTIPS = [
  'Vänd på det vardagliga: vad skulle boken själv säga om den fick skriva inbjudan?',
  'Lite självironi gör underverk – bibliotekarier som skämtar om sina egna hyllsystem är svåra att motstå.',
  'Testa en ordvits i rubriken. Hellre en lagom töntig än ingen alls.',
  'Börja med vad läsaren får uppleva, inte med vem som arrangerar.',
  'Måla en bild: "doften av nybakade bullar" slår "fika serveras".',
  'Läs texten högt. Låter den som du när du pratar med en besökare vid disken?',
  'Humor är som godis – lagom är gott, för mycket ger ont i magen.',
  'Skriv till en enda person. "Du som gillar deckare" träffar bättre än "alla intresserade".',
];
