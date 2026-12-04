/* =====================================================================
   THE MYSTERY OF MAPLETON MANOR – FALL KLASSE 7 („The Missing Painting“)
   ---------------------------------------------------------------------
   Nur Inhalte. Die Technik steht in index.html.
   Grundlage: Fall-Entwurf „Mapleton_Fall1_Kl7.md“ (freigegeben 04.12.2026)
   Wortschatz/Grammatik: Klasse 5–6 komplett + Klasse 7 bis Unit 2.
   NICHT verwendet: Relativsätze, if II, past progressive, past perfect.

   Varianten (Täter): G = Mr Grant, R = Ms Ray, D = Mrs Dalton
   Texte, die sich je Variante unterscheiden, stehen als { G: …, R: …, D: … }.
   person: "…" bedeutet: nur zeigen, wenn diese Person im Fall vorkommt.
   ===================================================================== */

window.MAPLETON = window.MAPLETON || { faelle: {} };

MAPLETON.faelle[7] = {
  titel: "The Missing Painting",

  briefing: {
    en: [
      "Saturday evening, Mapleton Manor. It is raining.",
      "Lady Mapleton has invited some guests for dinner.",
      "At eight o'clock the lights went out. Ten minutes later they came back – and the old painting of a horse wasn't in the library any more!",
      "Somebody has stolen it. Lady Mapleton has called you.",
      "Find the thief before the police arrive at nine o'clock!"
    ],
    de: "Ein wertvolles Gemälde ist verschwunden. Erkundet das Haus, sammelt Hinweise, befragt die Verdächtigen und findet heraus, wer lügt."
  },

  varianten: ["G", "R", "D"],
  taeter: { G: "grant", R: "ray", D: "dalton" },
  // Bei Grün (3 Verdächtige): Täter + Harris + diese Person
  gruenDazu: { G: "ray", R: "dalton", D: "grant" },

  /* ---------- Personen (Position im Haus = x, y auf der Karte) ---------- */
  personen: {
    lady:   { frau: true, name: "Lady Mapleton", rolle: "the owner of the manor", rolle_de: "Hausherrin",     pos: [470, 200], farbe: "#8B1E3F", haar: "#d9d9d9", zeuge: true },
    tom:    { name: "Tom",           rolle: "Lady Mapleton's grandson", rolle_de: "Enkel (13)",   pos: [300, 330], farbe: "#2E7D32", haar: "#6b3e1f", zeuge: true },
    grant:  { name: "Mr Grant",      rolle: "an actor",             rolle_de: "Schauspieler",   pos: [440, 470], farbe: "#1B3A57", haar: "#3b2a1a", verdaechtig: true },
    ray:    { frau: true, name: "Ms Ray",        rolle: "a reporter",           rolle_de: "Reporterin",     pos: [520, 470], farbe: "#7a4fa0", haar: "#c8501e", verdaechtig: true },
    dalton: { frau: true, name: "Mrs Dalton",    rolle: "the chef",             rolle_de: "Köchin",         pos: [150, 380], farbe: "#f4f1ea", haar: "#5a3a22", verdaechtig: true },
    harris: { name: "Mr Harris",     rolle: "the gardener",         rolle_de: "Gärtner",        pos: [720, 205], farbe: "#4f6b2f", haar: "#888888", verdaechtig: true },
    patel:  { frau: true, name: "Dr Patel",      rolle: "a doctor",             rolle_de: "Ärztin",         pos: [525, 235], farbe: "#2a7f8f", haar: "#1d1d1d", verdaechtig: true, nurRot: true }
  },

  /* ---------- Zeugen: was sie erzählen (zählt als Hinweis) ---------- */
  zeugen: {
    lady: {
      begruessung: "Thank you for coming, detectives! Please find my painting.",
      hinweise: [
        { id: "lady1", text: "The painting was in the library at half past seven. I saw it myself." },
        { id: "lady2", text: "Mr Grant arrived at seven. He wore a green scarf.", person: "grant" }
      ]
    },
    tom: {
      begruessung: "Hi! Are you the detectives? Cool!",
      hinweise: [
        { id: "tom1", text: "Our cat Smokey hates rain. She always runs into the library when it rains." },
        { id: "tom2", person: "ray", text: {
          G: "Ms Ray sat in the dining room all evening.",
          R: "Ms Ray left the dining room at eight. She came back ten minutes later. She looked nervous.",
          D: "Ms Ray sat in the dining room all evening."
        } }
      ]
    }
  },

  /* ---------- Spuren (Orte auf der Karte) ---------- */
  spuren: [
    { id: "frame",  titel: "The empty frame", pos: [112, 96], text: {
        G: "This is the frame of the painting. It's empty now. The frame is clean.",
        R: "This is the frame of the painting. It's empty now. The frame is clean.",
        D: "This is the frame of the painting. It's empty now. There is white flour on the frame!" } },
    { id: "window", titel: "The window", pos: [56, 175], text: "The window is open. There is rain on the floor." },
    { id: "carpet", titel: "The carpet", pos: [165, 205], text: "There are small wet marks on the carpet." },
    { id: "sofa",   titel: "Behind the sofa", pos: [95, 252], person: "grant", text: {
        G: "There is a green scarf behind the sofa!",
        R: "There is nothing behind the sofa.",
        D: "There is nothing behind the sofa." } },
    { id: "desk",   titel: "The desk", pos: [178, 132], person: "ray", text: {
        G: "There are some old books on the desk.",
        R: "There is a pen under the desk. It says: \"K. RAY – REPORTER\".",
        D: "There are some old books on the desk." } },
    { id: "coats",  titel: "The coats", pos: [240, 92], person: "grant", text: {
        G: "Mr Grant's coat is here. His scarf isn't here.",
        R: "Mr Grant's coat and his green scarf are here.",
        D: "Mr Grant's coat and his green scarf are here." } },
    { id: "boots",  titel: "The boots", pos: [362, 92], text: "Mr Harris's boots are very muddy." },
    { id: "bus",    titel: "Bus times", pos: [248, 512], text: {
        G: "Buses to town on Saturdays: The last bus leaves at 7 p.m.",
        R: "Buses to town: every 30 minutes until 10 p.m.",
        D: "Buses to town: every 30 minutes until 10 p.m." } },
    { id: "oven",   titel: "The oven", pos: [82, 492], text: {
        G: "The oven is hot. The dinner smells delicious.",
        R: "The oven is hot. The dinner smells delicious.",
        D: "The oven is cold. Nobody has cooked the dinner yet." } },
    { id: "table",  titel: "The dining table", pos: [478, 392], person: "ray", text: {
        G: "Ms Ray's pen is on the table.",
        R: "There are plates and glasses on the table.",
        D: "Ms Ray's pen is on the table." } },
    { id: "pot",    titel: "A broken flowerpot", pos: [690, 130], text: "A flowerpot is broken. There is a box of plasters on the table." },
    // Nur Atmosphäre – zählt nicht als Pflicht-Hinweis
    { id: "fountain", titel: "The fountain", pos: [690, 420], text: "The fountain is full of rain water.", extra: true },
    { id: "gate",     titel: "The gate", pos: [760, 560], text: "The gate is closed. The bus stop is behind the gate.", extra: true }
  ],

  /* ---------- Verhör: Fragen aus Bausteinen ---------- */
  fragen: [
    { id: "q1", de: "Frag, wo die Person um acht Uhr war.",
      bausteine: ["Where", "were", "you", "at eight o'clock", "?"], falsch: ["was", "did"],
      erklaerung: "Fragen mit „to be“ im simple past: Fragewort + was/were + Person. Bei „you“ heißt es were.",
      beispiel: "Where were your friends at six?" },
    { id: "q2", de: "Frag, was die Person dort gemacht hat.",
      bausteine: ["What", "did", "you", "do", "there", "?"], falsch: ["does", "done"],
      erklaerung: "Fragen im simple past: Fragewort + did + Person + Grundform des Verbs.",
      beispiel: "What did she buy at the shop?" },
    { id: "q3", de: "Frag, ob die Person heute Abend in der Bibliothek gewesen ist.",
      bausteine: ["Have", "you", "been", "in the library", "this evening", "?"], falsch: ["Did", "was"],
      erklaerung: "Fragen im present perfect: Have + Person + 3. Form (been, seen, done …).",
      beispiel: "Have you been to London?" },
    { id: "q4", de: "Frag, ob die Person jemanden gesehen hat.",
      bausteine: ["Did", "you", "see", "anybody", "?"], falsch: ["saw", "Have"],
      erklaerung: "Ja/Nein-Fragen im simple past: Did + Person + Grundform des Verbs (see, nicht saw).",
      beispiel: "Did he hear anything?" }
  ],

  /* ---------- Antworten der Verdächtigen ---------- */
  antworten: {
    grant: {
      q1: "I wasn't here. I was in town. I went to the theatre.",
      q2: "I took the bus at half past seven and watched a play. I came back at quarter past eight.",
      q3: "No, I haven't. I've never been in the library.",
      q4: "No, I didn't. I was in town, remember?"
    },
    ray: {
      q1: "I was in the dining room.",
      q2: "I sat at the table and wrote a story about the manor.",
      q3: "No, I haven't. I've never been in the library.",
      q4: "It was very dark. I didn't see anybody."
    },
    dalton: {
      q1: "I was in the kitchen.",
      q2: "I cooked the dinner. I worked hard all evening.",
      q3: "No. I haven't left the kitchen this evening.",
      q4: { G: "Only Mr Harris. He came to the kitchen door at eight and asked for a cup of tea.",
            R: "Only Mr Harris. He came to the kitchen door at eight and asked for a cup of tea.",
            D: "No, I didn't. I was alone." }
    },
    harris: {
      q1: "I was in the greenhouse. Then I went to the kitchen.",
      q2: { G: "At eight o'clock I went to the kitchen door and asked Mrs Dalton for a cup of tea.",
            R: "At eight o'clock I went to the kitchen door and asked Mrs Dalton for a cup of tea.",
            D: "At eight o'clock I went to the kitchen door. But nobody was there, so I went back." },
      q3: "No, I haven't. I cut myself in the greenhouse – look, I've got a plaster.",
      q4: { G: "Yes, Mrs Dalton.", R: "Yes, Mrs Dalton.", D: "No. The kitchen was empty." }
    },
    patel: {
      q1: "I was in the hall with Lady Mapleton.",
      q2: "We talked about the old pictures in the house.",
      q3: "Yes, I have. I went to the library at seven and looked at the painting. It's beautiful!",
      q4: "Lady Mapleton. We stood in the hall and waited for the lights."
    }
  },

  /* ---------- Widersprüche je Variante (Aussage ↔ Hinweis) ---------- */
  widersprueche: {
    G: [ { aussagen: ["grant.q1", "grant.q2"], hinweise: ["bus"] },
         { aussagen: ["grant.q3"], hinweise: ["sofa", "coats"] } ],
    R: [ { aussagen: ["ray.q1", "ray.q2"], hinweise: ["tom2"] },
         { aussagen: ["ray.q3"], hinweise: ["desk"] } ],
    D: [ { aussagen: ["dalton.q2"], hinweise: ["oven"] },
         { aussagen: ["dalton.q1", "dalton.q3"], hinweise: ["frame"] } ]
  },

  /* ---------- Zeitleiste (richtige Reihenfolge) ---------- */
  zeitleiste: [
    "The guests arrived at the manor.",
    "Lady Mapleton saw the painting in the library.",
    "The lights went out.",
    "The thief took the painting.",
    "The lights came back.",
    "Lady Mapleton called the detectives."
  ],

  /* ---------- Begründung bei der Anklage ---------- */
  begruendung: {
    G: { richtig: "Mr Grant didn't take the bus, because the last bus left at seven. And his green scarf was behind the sofa in the library.",
         falsch: ["Mr Grant is the thief, because he arrived at seven.", "Mr Grant is the thief, because he went to the theatre."] },
    R: { richtig: "Ms Ray left the dining room at eight. And her pen was under the desk in the library.",
         falsch: ["Ms Ray is the thief, because she wrote a story.", "Ms Ray is the thief, because it was very dark."] },
    D: { richtig: "Nobody has cooked the dinner yet, so Mrs Dalton wasn't in the kitchen. And there is flour on the empty frame.",
         falsch: ["Mrs Dalton is the thief, because she is the chef.", "Mrs Dalton is the thief, because Mr Harris asked for tea."] }
  },

  ende: {
    G: "Mr Grant says: \"You're right. I needed money for my new film.\" The painting is in his car. Well done, detectives!",
    R: "Ms Ray says: \"You're right. I wanted a big story for my newspaper.\" The painting is in her bag. Well done, detectives!",
    D: "Mrs Dalton says: \"You're right. I wanted to open my own restaurant.\" The painting is in a bag of flour in the kitchen. Well done, detectives!"
  },

  /* ---------- Wörterhilfe ---------- */
  woerter: [
    ["thief", "Dieb/in"], ["to steal – stole – stolen", "stehlen"], ["painting", "Gemälde"], ["frame", "Rahmen"],
    ["manor", "Herrenhaus"], ["Lady", "Titel einer Adligen"], ["gardener", "Gärtner/in"], ["greenhouse", "Gewächshaus"],
    ["oven", "Ofen, Backofen"], ["flour", "Mehl"], ["muddy", "schlammig, dreckig"], ["plaster", "Pflaster"],
    ["clue", "Hinweis"], ["to accuse", "beschuldigen"], ["evidence", "Beweis(e)"], ["newspaper", "Zeitung"],
    ["That doesn't match!", "Das passt nicht zusammen!"]
  ]
};
