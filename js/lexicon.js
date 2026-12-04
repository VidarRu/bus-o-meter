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
  'titta', 'spana', 'följ', 'skriv', 'läs', 'gör', 'bygg', 'passa',
  'boka', 'anmäl', 'hoppa', 'dyk', 'glöm', 'tänk', 'föreställ', 'upplev',
  'lär', 'rita', 'spela', 'sjung', 'dansa', 'skratta', 'möt', 'träffa',
  'gissa', 'kolla', 'låt', 'släng', 'smyg', 'klä', 'sätt',
  'kliv', 'spring', 'vänta', 'hör', 'se', 'fixa', 'pyssla', 'mys', 'slå',
  'skapa', 'bjud', 'välj', 'ladda', 'fira', 'baka', 'klipp', 'limma', 'måla',
];

// Vardagsord och talspråk som ger texten värme.
export const VARDAGSORD = [
  'kul', 'roligt', 'roliga', 'mys', 'mysig*', 'mysa', 'myser', 'fika*', 'grej*', 'typ',
  'super*', 'jätte*', 'skön*', 'toppen', 'grymt', 'grym', 'coolt',
  'cool', 'najs', 'liksom', 'ju', 'haha*', 'hihi*', 'fniss*', 'skratt*',
  'hejsan', 'tjena', 'hallå', 'kompis*', 'nalle*', 'gött', 'gosig*', 'pirr*',
  'galen*', 'galna', 'tokig*', 'knasig*', 'busig*', 'bus', 'busa*',
  'lekfull*', 'hemlig*', 'pyssel*', 'pyssla*', 'kalas*',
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

// =====================================================================
//  TRIST TEXT – textsnömos, klyschor och tomma superlativ
//  Källor: Enchanting Marketing (Weak words), Inc. (Badjectives), True Copy,
//  Sveriges Kommunikatörer, Buffer/Hootsuite (hooks), Writer's Digest
//  (Comedy Writing Secrets) och bibliotekets egna erfarenheter.
// =====================================================================

// Klyschor i evenemangstexter. "råd" visas som tips.
export const KLYSCHOR = [
  { hitta: 'fri entré', råd: 'bra info, men säg det med glimt: ”Gratis – plånboken får vila hemma.”' },
  { hitta: 'gratis inträde', råd: 'bra info, men säg det med glimt: ”Gratis – plånboken får vila hemma.”' },
  { hitta: 'passar alla åldrar', råd: 'säg vem det passar på riktigt: ”Från 4 år till 104.”' },
  { hitta: 'för alla åldrar', råd: 'säg vem det passar på riktigt: ”Från 4 år till 104.”' },
  { hitta: 'varmt välkomna', råd: 'nästan alla texter slutar så. Avsluta med en uppmaning eller en blinkning: ”Vi håller en stol varm åt dig.”' },
  { hitta: 'hjärtligt välkomna', råd: 'nästan alla texter slutar så. Avsluta med en uppmaning eller en blinkning: ”Vi håller en stol varm åt dig.”' },
  { hitta: 'alla är välkomna', råd: 'skriv till någon i stället för till alla: ”Du som …”' },
  { hitta: 'välkomna', råd: 'nästan alla texter slutar så. Avsluta med en uppmaning eller en blinkning: ”Vi håller en stol varm åt dig.”' },
  { hitta: 'välkommen', råd: 'nästan alla texter säger så. Ge ett konkret skäl att komma i stället.' },
  { hitta: 'för stora och små', råd: 'alla-texter når ingen. Skriv till någon: ”Du som är fyra och älskar dinosaurier …”' },
  { hitta: 'för hela familjen', råd: 'alla-texter når ingen. Skriv till någon: ”Ta med farmor – hon får också pyssla.”' },
  { hitta: 'något för alla', råd: 'alla-texter når ingen. Välj en läsare och prata med hen.' },
  { hitta: 'missa inte', råd: 'det säger alla. Ge ett konkret skäl att komma i stället.' },
  { hitta: 'låt fantasin flöda', råd: 'säg vad fantasin ska göra: ”Bygg en raket av äggkartonger.”' },
  { hitta: 'fyller vi biblioteket med', råd: 'visa ett konkret ögonblick i stället för en hel påse saker.' },
  { hitta: 'fyller biblioteket med', råd: 'visa ett konkret ögonblick i stället för en hel påse saker.' },
  { hitta: 'fylld* av', råd: 'visa ett konkret ögonblick i stället för en hel påse saker.' },
  { hitta: 'fylld* med', råd: 'visa ett konkret ögonblick i stället för en hel påse saker.' },
  { hitta: 'något helt eget', råd: 'ge ett oväntat exempel: ”… eller visa hur många russin du får in i munnen.”' },
  { hitta: 'en värld av', råd: 'en slagen fras – beskriv vad som faktiskt händer.' },
  { hitta: 'kliv in i', råd: 'en slagen fras – beskriv vad som faktiskt händer.' },
  { hitta: 'dyk ner i', råd: 'en slagen fras – beskriv vad som faktiskt händer.' },
  { hitta: 'ta chansen', råd: 'en slagen fras – säg vad man faktiskt får.' },
  { hitta: 'unik möjlighet', råd: 'säg vad som är unikt i stället.' },
  { hitta: 'skapa minnen', råd: 'vilket minne? Beskriv ögonblicket.' },
  { hitta: 'minnen för livet', råd: 'vilket minne? Beskriv ögonblicket.' },
  { hitta: 'mysig stämning', råd: 'vad gör det mysigt? Doft, ljus, ljud?' },
  { hitta: 'trevlig stämning', råd: 'vad gör det trevligt? Doft, ljus, ljud?' },
  { hitta: 'god stämning', råd: 'vad gör stämningen god? Visa det.' },
  { hitta: 'mysig miljö', råd: 'vad gör det mysigt? Doft, ljus, ljud?' },
  { hitta: 'kom och ha kul', råd: 'visa hur det blir kul i stället för att lova det.' },
  { hitta: 'ha kul tillsammans', råd: 'visa hur det blir kul i stället för att lova det.' },
  { hitta: 'boka in datumet', råd: 'en slagen fras – ge ett skäl att boka.' },
  { hitta: 'spara datumet', råd: 'en slagen fras – ge ett skäl att boka.' },
  { hitta: 'inga förkunskaper krävs', råd: 'säg det med värme: ”Du behöver inte kunna något – bara vara nyfiken.”' },
  { hitta: 'ingen förkunskap krävs', råd: 'säg det med värme: ”Du behöver inte kunna något – bara vara nyfiken.”' },
  { hitta: 'för dig som är intresserad', råd: 'säg vad intresset handlar om: ”Du som läser sista sidan först …”' },
];

// Tomma superlativ: ord som lovar men inte visar.
export const TOMMA_SUPERLATIV = [
  'magi', 'magin', 'magisk*', 'fantastisk*', 'underbar*', 'härlig*', 'spännande',
  'intressant*', 'inspirerande', 'givande', 'trevlig*', 'unik*', 'sagolik*',
  'fängslande', 'otrolig*', 'enastående', 'fröjd*', 'ljuvlig*', 'förtrollande',
  'oförglömlig*', 'minnesvärd*', 'häpnadsväckande',
];

// Fyllnadsord som späder ut texten.
export const FYLLNADSORD = [
  'verkligen', 'faktiskt', 'egentligen', 'helt enkelt', 'väldigt', 'i princip',
  'på något sätt', 'lite grann', 'otroligt mycket',
];

// Meningar som börjar med "det finns/det är" – låt någon göra något i stället.
export const DET_FINNS = ['det finns', 'det är', 'det blir', 'här finns', 'det kommer att finnas', 'det kommer att bli'];

// Svaga verb. En hög andel gör texten stillastående.
export const SVAGA_VERB = [
  'är', 'var', 'varit', 'finns', 'fanns', 'funnits', 'har', 'hade', 'haft',
  'blir', 'blev', 'blivit', 'sker', 'skedde',
];

// Levande verb och sinnesord ger bilder i huvudet.
export const LEVANDE_VERB = [
  'smyg*', 'viska*', 'knapra*', 'susa*', 'slurpa*', 'rusa*', 'kryp*', 'krypa*',
  'hoppa*', 'klättra*', 'smaska*', 'mumsa*', 'fnittra*', 'vråla*', 'tjuta*',
  'göm*', 'snoka*', 'tassa*', 'skutta*', 'plaska*', 'klafsa*', 'kladda*',
  'kludda*', 'klottra*', 'gnola*', 'trumma*', 'stampa*', 'tjuvkika*', 'mumla*',
  'sörpla*', 'knåpa*', 'snickra*', 'slöjda*', 'jonglera*', 'balansera*',
  'brottas', 'kittla*', 'pussa*', 'kramas', 'dundra*', 'smälla*', 'fräsa*',
];
export const SINNESORD = [
  'doft*', 'luktar', 'lukta', 'smak*', 'knastr*', 'prassl*', 'kladdig*',
  'klibbig*', 'gnistr*', 'kanel*', 'pepparkak*', 'nybakad*', 'rykande',
  'knaprig*', 'frasig*', 'sträv*', 'iskall*', 'ljummen', 'ljumma', 'fladdr*',
  'skimr*', 'sprak*', 'porla*', 'bubbl*', 'slemmig*', 'sliskig*', 'kittlig*',
  'mjuka', 'mjukt', 'varm choklad', 'stearin*', 'tindr*', 'mörkret',
];

// Ord som skapar en vändning eller kontrast.
export const KONTRASTORD = ['men', 'fast', 'utom', 'förutom', 'trots', 'ändå', 'däremot', 'tvärtom'];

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
  'Ofarligt regelbrott: ”Det enda stället där du får döma en bok efter omslaget.” Humor föds när något är lite fel – men helt ofarligt.',
  'Tre-regeln: två saker bygger förväntan, den tredje bryter den. ”Ta med mormor, kompisen eller nallen.”',
  'Överdriv något igenkännbart: ”Vi har så mycket pysselgrejer att en bibliotekarie försvann i garnkorgen.”',
  'Börja mitt i en scen: ”Tre bibliotekarier, en limpistol och en gran som vägrar stå upp.”',
  'Säg emot en myt: ”Nej, man behöver inte vara tyst på biblioteket. Inte på torsdagar i alla fall.”',
  'Knyt ihop säcken: låt sista meningen blinka tillbaka till den första.',
];
