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
        { id: "lady2", text: "Mr Grant arrived at seven. He wore a green scarf. At half past seven he went out again.", person: "grant" }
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

  /* ---------- VERHÖRE 2.0 (freigegeben 11.12.2026) ----------
     Jede Figur hat eigene Fragen.
     typ:   "P" = Pflicht (nötig für die Lösung), "F" = freiwillig
     frei:  wird erst freigeschaltet, wenn einer dieser Hinweise bekannt ist
            (nurVariante: gibt es nur in dieser Variante)
     bausteine:  richtige Frage in Bausteinen (alternativen = weitere richtige Reihenfolgen)
     hilfsverb:  index = welcher Baustein; optionen[0] ist richtig (für „Wählen“ und „Fehler finden“)
     falsch:     zusätzliche falsche Bausteine (★★★)
     aussage:    für „Umformen“: Antwortsatz mit markiertem Teil (optional)
     regel/beispiel: Erklärung bei Fehlern (Beispiel absichtlich mit anderem Inhalt)
     antwort:    Text oder { G, R, D } je Variante                         */
  verhoere: {
    grant: [
      { id: "ort", typ: "P", de: "Frag, wo er um acht Uhr war.",
        bausteine: ["Where", "were", "you", "at eight o'clock", "?"], hilfsverb: { index: 1, optionen: ["were", "was", "did"] }, falsch: ["was", "did"],
        aussage: "I was <b>in town</b> at eight o'clock.",
        regel: "Fragen mit „to be“ im simple past: Fragewort + was/were + Person. Bei „you“ heißt es were.", beispiel: "Where were your friends at six?",
        antwort: "I arrived here at seven. At half past seven I went to town. So at eight o'clock I wasn't here – I was in town." },
      { id: "bus", typ: "P", de: "Frag, wie er in die Stadt gekommen ist.",
        bausteine: ["How", "did", "you", "get", "to town", "?"], hilfsverb: { index: 1, optionen: ["did", "were", "have"] }, falsch: ["got", "were"],
        aussage: "I got to town <b>by bus</b>.",
        regel: "Fragen im simple past: Fragewort + did + Person + Grundform des Verbs (get, nicht got).", beispiel: "How did she get home?",
        antwort: "I took the bus at half past seven." },
      { id: "kauf", typ: "F", de: "Frag, was er in der Stadt gekauft hat.",
        bausteine: ["What", "did", "you", "buy", "in town", "?"], hilfsverb: { index: 1, optionen: ["did", "were", "have"] }, falsch: ["bought", "have"],
        aussage: "I bought <b>some flowers</b> in town.",
        regel: "Fragen im simple past: Fragewort + did + Person + Grundform (buy, nicht bought).", beispiel: "What did she eat at the café?",
        antwort: "I bought some flowers for Lady Mapleton. Aren't they beautiful?" },
      { id: "zurueck", typ: "P", de: "Frag, wann er zurückgekommen ist.",
        bausteine: ["When", "did", "you", "come back", "?"], hilfsverb: { index: 1, optionen: ["did", "were", "are"] }, falsch: ["came", "have"],
        aussage: "I came back at <b>quarter past eight</b>.",
        regel: "Fragen im simple past: Fragewort + did + Person + Grundform (come, nicht came).", beispiel: "When did your sister arrive?",
        antwort: "I came back at quarter past eight – with the flowers for Lady Mapleton." },
      { id: "lib", typ: "P", de: "Frag, ob er jemals in der Bibliothek war.",
        bausteine: ["Have", "you", "ever", "been", "in the library", "?"], hilfsverb: { index: 0, optionen: ["Have", "Did", "Were"] }, falsch: ["Did", "was"],
        regel: "Fragen im present perfect: Have + Person + (ever) + 3. Form (been, seen …).", beispiel: "Have you ever been to London?",
        antwort: "No, I haven't. I've never been in the library." },
      { id: "schal", typ: "F", frei: { hinweise: ["coats", "sofa"] }, de: "Frag, ob der grüne Schal ihm gehört.",
        bausteine: ["Is", "the green scarf", "yours", "?"], hilfsverb: { index: 0, optionen: ["Is", "Are", "Does"] }, falsch: ["Are", "your"],
        regel: "Fragen mit „to be“: Is/Are + Subjekt … ? Bei einem Schal (it) heißt es is. yours = deiner/Ihrer.", beispiel: "Is this bag yours?",
        antwort: { G: "Er… yes, it is. I don't know where it is now.", R: "Yes, it is. It's with my coat in the hall.", D: "Yes, it is. It's with my coat in the hall." } }
    ],
    ray: [
      { id: "ort", typ: "P", de: "Frag, wo sie um acht Uhr war.",
        bausteine: ["Where", "were", "you", "at eight o'clock", "?"], hilfsverb: { index: 1, optionen: ["were", "was", "did"] }, falsch: ["was", "did"],
        aussage: "I was <b>in the dining room</b> at eight o'clock.",
        regel: "Fragen mit „to be“ im simple past: Fragewort + was/were + Person. Bei „you“ heißt es were.", beispiel: "Where were your friends at six?",
        antwort: "I was in the dining room." },
      { id: "schreiben", typ: "P", de: "Frag, was sie geschrieben hat.",
        bausteine: ["What", "did", "you", "write", "?"], hilfsverb: { index: 1, optionen: ["did", "have", "were"] }, falsch: ["wrote", "have"],
        aussage: "I wrote <b>a story about the manor</b>.",
        regel: "Fragen im simple past: Fragewort + did + Person + Grundform (write, nicht wrote).", beispiel: "What did he buy?",
        antwort: "I wrote a story about the manor for my newspaper." },
      { id: "vorher", typ: "F", de: "Frag, ob sie schon einmal über das Haus geschrieben hat.",
        bausteine: ["Have", "you", "written", "about the manor", "before", "?"], hilfsverb: { index: 0, optionen: ["Have", "Did", "Were"] }, falsch: ["wrote", "Did"],
        regel: "Fragen im present perfect: Have + Person + 3. Form (written). before steht am Ende.", beispiel: "Have you seen this film before?",
        antwort: "No, I haven't. This is my first story about it." },
      { id: "lib", typ: "P", de: "Frag, ob sie heute Abend in der Bibliothek gewesen ist.",
        bausteine: ["Have", "you", "been", "in the library", "this evening", "?"], hilfsverb: { index: 0, optionen: ["Have", "Did", "Were"] }, falsch: ["Did", "was"],
        regel: "Fragen im present perfect: Have + Person + 3. Form (been).", beispiel: "Have you been at home today?",
        antwort: "No, I haven't. I've never been in the library." },
      { id: "gesehen", typ: "F", de: "Frag, ob sie jemanden gesehen hat.",
        bausteine: ["Did", "you", "see", "anybody", "?"], hilfsverb: { index: 0, optionen: ["Did", "Have", "Were"] }, falsch: ["saw", "Have"],
        regel: "Ja/Nein-Fragen im simple past: Did + Person + Grundform (see, nicht saw).", beispiel: "Did he hear anything?",
        antwort: "It was very dark. I didn't see anybody." },
      { id: "stift", typ: "F", frei: { hinweise: ["desk", "table"] }, de: "Frag, ob der Kugelschreiber ihr gehört.",
        bausteine: ["Is", "this pen", "yours", "?"], hilfsverb: { index: 0, optionen: ["Is", "Are", "Does"] }, falsch: ["Are", "your"],
        regel: "Fragen mit „to be“: Is + Subjekt … ? yours = deiner/Ihrer.", beispiel: "Is this phone yours?",
        antwort: { G: "Yes, it is. I wrote my story with it.", R: "Oh! Er… yes. I don't know how it got there.", D: "Yes, it is. I wrote my story with it." } },
      { id: "warum", typ: "F", frei: { hinweise: ["tom2"], nurVariante: "R" }, de: "Frag, warum sie um acht das Esszimmer verlassen hat.",
        bausteine: ["Why", "did", "you", "leave", "the dining room", "at eight", "?"], hilfsverb: { index: 1, optionen: ["did", "have", "were"] }, falsch: ["left", "have"],
        regel: "Fragen im simple past: Fragewort + did + Person + Grundform (leave, nicht left).", beispiel: "Why did they go home?",
        antwort: "I didn't! Tom is wrong. … Well, I went to the toilet. That's all." }
    ],
    dalton: [
      { id: "ort", typ: "P", de: "Frag, wo sie um acht Uhr war.",
        bausteine: ["Where", "were", "you", "at eight o'clock", "?"], hilfsverb: { index: 1, optionen: ["were", "was", "did"] }, falsch: ["was", "did"],
        aussage: "I was <b>in the kitchen</b> at eight o'clock.",
        regel: "Fragen mit „to be“ im simple past: Fragewort + was/were + Person. Bei „you“ heißt es were.", beispiel: "Where were your friends at six?",
        antwort: "I was in the kitchen." },
      { id: "koch", typ: "P", de: "Frag, was sie heute Abend gekocht hat.",
        bausteine: ["What", "did", "you", "cook", "tonight", "?"], hilfsverb: { index: 1, optionen: ["did", "have", "were"] }, falsch: ["cooked", "have"],
        aussage: "I cooked <b>chicken with potatoes</b> tonight.",
        regel: "Fragen im simple past: Fragewort + did + Person + Grundform (cook, nicht cooked).", beispiel: "What did you eat yesterday?",
        antwort: "I cooked chicken with potatoes and a big apple crumble." },
      { id: "besuch", typ: "P", de: "Frag, ob jemand in die Küche gekommen ist.",
        bausteine: ["Has", "anybody", "come", "into the kitchen", "?"], hilfsverb: { index: 0, optionen: ["Has", "Have", "Is"] }, falsch: ["came", "Have"],
        regel: "present perfect: has bei he/she/it und anybody, have bei I/you/we/they. Dann die 3. Form (come).", beispiel: "Has anybody seen my bag?",
        antwort: { G: "Only Mr Harris. He came to the kitchen door at eight and asked for a cup of tea.", R: "Only Mr Harris. He came to the kitchen door at eight and asked for a cup of tea.", D: "No, nobody has come in. I was alone." } },
      { id: "job", typ: "F", de: "Frag, ob sie ihren Job mag.",
        bausteine: ["Do", "you", "like", "your job", "?"], hilfsverb: { index: 0, optionen: ["Do", "Does", "Are"] }, falsch: ["Does", "likes"],
        regel: "Fragen im simple present: Do (bei I/you/we/they) oder Does (he/she/it) + Person + Grundform.", beispiel: "Do you like football?",
        antwort: "Yes, I love cooking. One day I'm going to open my own restaurant." },
      { id: "weg", typ: "P", de: "Frag, ob sie heute Abend die Küche verlassen hat.",
        bausteine: ["Have", "you", "left", "the kitchen", "this evening", "?"], hilfsverb: { index: 0, optionen: ["Have", "Did", "Has"] }, falsch: ["Did", "leave"],
        regel: "Fragen im present perfect: Have + Person + 3. Form (left). Bei „you“ heißt es have.", beispiel: "Have you left your bag at school?",
        antwort: "No. I haven't left the kitchen this evening." },
      { id: "ofen", typ: "F", frei: { hinweise: ["oven"], nurVariante: "D" }, de: "Frag, warum der Ofen kalt ist.",
        bausteine: ["Why", "is", "the oven", "cold", "?"], hilfsverb: { index: 1, optionen: ["is", "are", "does"] }, falsch: ["are", "does"],
        regel: "Fragen mit „to be“: Fragewort + is/are + Subjekt. Ein Ofen (it) → is.", beispiel: "Why is the window open?",
        antwort: "Cold? Er… I wanted to start later." },
      { id: "mehl", typ: "F", frei: { hinweise: ["frame"], nurVariante: "D" }, de: "Frag, warum Mehl am Rahmen ist.",
        bausteine: ["Why", "is", "there", "flour", "on the frame", "?"], hilfsverb: { index: 1, optionen: ["is", "are", "has"] }, falsch: ["are", "flours"],
        regel: "flour kann man nicht zählen: there is flour (nicht are, nicht flours).", beispiel: "Why is there water on the floor?",
        antwort: "Flour? I don't know! Lots of people have flour!" }
    ],
    harris: [
      { id: "ort", typ: "P", de: "Frag, wo er um acht Uhr war.",
        bausteine: ["Where", "were", "you", "at eight o'clock", "?"], hilfsverb: { index: 1, optionen: ["were", "was", "did"] }, falsch: ["was", "did"],
        aussage: "I was <b>in the greenhouse</b> at eight o'clock.",
        regel: "Fragen mit „to be“ im simple past: Fragewort + was/were + Person. Bei „you“ heißt es were.", beispiel: "Where were your friends at six?",
        antwort: "I was in the greenhouse. Then I went to the kitchen." },
      { id: "stiefel", typ: "P", de: "Frag, warum seine Stiefel so schmutzig sind.",
        bausteine: ["Why", "are", "your boots", "so muddy", "?"], hilfsverb: { index: 1, optionen: ["are", "is", "do"] }, falsch: ["is", "do"],
        regel: "Mehrzahl (boots) → are: Why are your boots …?", beispiel: "Why are your shoes so wet?",
        antwort: "I work in the garden all day. It has rained a lot today." },
      { id: "verletzt", typ: "F", frei: { hinweise: ["pot"] }, de: "Frag, wie er sich verletzt hat.",
        bausteine: ["How", "did", "you", "hurt", "yourself", "?"], hilfsverb: { index: 1, optionen: ["did", "were", "are"] }, falsch: ["yourselves", "hurted"],
        regel: "Reflexivpronomen: you (eine Person) → yourself. hurt – hurt – hurt ist unregelmäßig.", beispiel: "How did she hurt herself?",
        antwort: "I cut myself on a broken flowerpot. Look, I've got a plaster." },
      { id: "tuer", typ: "P", de: "Frag, was er an der Küchentür gemacht hat.",
        bausteine: ["What", "did", "you", "do", "at the kitchen door", "?"], hilfsverb: { index: 1, optionen: ["did", "have", "were"] }, falsch: ["done", "does"],
        aussage: "I <b>asked for a cup of tea</b> at the kitchen door.",
        regel: "Fragen im simple past: Fragewort + did + Person + Grundform (do).", beispiel: "What did you do at the weekend?",
        antwort: { G: "I asked Mrs Dalton for a cup of tea.", R: "I asked Mrs Dalton for a cup of tea.", D: "Nothing. Nobody was there, so I went back." } },
      { id: "tempo", typ: "F", de: "Frag, ob er heute schnell oder langsam gearbeitet hat.",
        bausteine: ["Did", "you", "work", "quickly or slowly", "today", "?"], hilfsverb: { index: 0, optionen: ["Did", "Have", "Were"] }, falsch: ["quick", "Have"],
        regel: "Wie jemand etwas tut → Adverb (quickly, slowly). Ja/Nein-Frage im simple past mit Did.", beispiel: "Did she speak quietly?",
        antwort: "Slowly! I'm not young any more." }
    ],
    patel: [
      { id: "ort", typ: "P", de: "Frag, wo sie um acht Uhr war.",
        bausteine: ["Where", "were", "you", "at eight o'clock", "?"], hilfsverb: { index: 1, optionen: ["were", "was", "did"] }, falsch: ["was", "did"],
        aussage: "I was <b>in the hall</b> at eight o'clock.",
        regel: "Fragen mit „to be“ im simple past: Fragewort + was/were + Person. Bei „you“ heißt es were.", beispiel: "Where were your friends at six?",
        antwort: "I was in the hall with Lady Mapleton." },
      { id: "bild", typ: "P", de: "Frag, ob sie das Gemälde heute gesehen hat.",
        bausteine: ["Have", "you", "seen", "the painting", "today", "?"], hilfsverb: { index: 0, optionen: ["Have", "Did", "Has"] }, falsch: ["saw", "Did"],
        regel: "Fragen im present perfect: Have + Person + 3. Form (seen, nicht saw).", beispiel: "Have you seen my keys today?",
        antwort: "Yes, I have. I went to the library at seven and looked at it. It's beautiful!" },
      { id: "thema", typ: "F", de: "Frag, worüber sie gesprochen hat.",
        bausteine: ["What", "did", "you", "talk", "about", "?"], hilfsverb: { index: 1, optionen: ["did", "have", "were"] }, falsch: ["talked", "have"],
        aussage: "We talked about <b>the old pictures</b>.",
        regel: "Fragen im simple past: Fragewort + did + Person + Grundform. about steht am Ende.", beispiel: "What did they laugh about?",
        antwort: "We talked about the old pictures in the house." },
      { id: "gehoert", typ: "F", de: "Frag, ob sie etwas gehört hat.",
        bausteine: ["Did", "you", "hear", "anything", "?"], hilfsverb: { index: 0, optionen: ["Did", "Have", "Were"] }, falsch: ["heard", "Have"],
        regel: "Ja/Nein-Fragen im simple past: Did + Person + Grundform (hear, nicht heard).", beispiel: "Did she see anybody?",
        antwort: "Only the rain – and a cat in the library!" }
    ]
  },

  /* ---------- Widersprüche je Variante (Aussage ↔ Hinweis) + Konfrontation ---------- */
  widersprueche: {
    G: [ { aussagen: ["grant.ort", "grant.bus"], hinweise: ["bus"],
           konfrontation: { richtig: "But the last bus left at seven!", falsch: ["But the last bus has left at seven!", "But the last bus leaves at seven yesterday!"],
             bausteine: ["But", "the last bus", "left", "at seven", "!"], falschBausteine: ["has left", "leaves"],
             regel: "Bei einer Zeitangabe in der Vergangenheit (at seven, yesterday) steht das simple past – nicht das present perfect.",
             reaktion: "Er… I… I took a taxi!" } },
         { aussagen: ["grant.lib"], hinweise: ["sofa", "coats"],
           konfrontation: { richtig: "But your scarf was behind the sofa in the library!", falsch: ["But your scarf has been behind the sofa at eight!", "But your scarf is behind the sofa yesterday!"],
             bausteine: ["But", "your scarf", "was", "behind the sofa", "in the library", "!"], falschBausteine: ["has been", "is"],
             regel: "Es geht um die Vergangenheit (heute Abend um acht) → simple past: was.",
             reaktion: "I… I don't know how it got there!" } } ],
    R: [ { aussagen: ["ray.ort"], hinweise: ["tom2"],
           konfrontation: { richtig: "But Tom saw you! You left the dining room at eight!", falsch: ["But Tom has seen you! You have left the dining room at eight!", "But Tom sees you! You leave the dining room at eight yesterday!"],
             bausteine: ["But Tom saw you!", "You", "left", "the dining room", "at eight", "!"], falschBausteine: ["have left", "leave"],
             regel: "at eight = Zeitpunkt in der Vergangenheit → simple past: saw, left.",
             reaktion: "Well… I went to the toilet. That's all!" } },
         { aussagen: ["ray.lib"], hinweise: ["desk"],
           konfrontation: { richtig: "But your pen was under the desk in the library!", falsch: ["But your pen were under the desk in the library!", "But your pen has been under the desk at eight!"],
             bausteine: ["But", "your pen", "was", "under the desk", "in the library", "!"], falschBausteine: ["were", "has been"],
             regel: "Ein Stift (it) → was. Und weil es um die Vergangenheit geht: simple past.",
             reaktion: "Oh… er… somebody put it there!" } } ],
    D: [ { aussagen: ["dalton.koch"], hinweise: ["oven"],
           konfrontation: { richtig: "But nobody has cooked the dinner yet! The oven is cold.", falsch: ["But nobody has cook the dinner yet! The oven is cold.", "But nobody have cooked the dinner yet! The oven is cold."],
             bausteine: ["But", "nobody", "has cooked", "the dinner", "yet", "!"], falschBausteine: ["have cooked", "has cook"],
             regel: "present perfect mit yet: has/have + 3. Form (cooked). Bei nobody heißt es has.",
             reaktion: "I… I wanted to start later!" } },
         { aussagen: ["dalton.ort", "dalton.weg"], hinweise: ["frame"],
           konfrontation: { richtig: "But there is flour on the empty frame!", falsch: ["But there are flour on the empty frame!", "But there is flours on the empty frame!"],
             bausteine: ["But", "there", "is", "flour", "on the empty frame", "!"], falschBausteine: ["are", "flours"],
             regel: "flour kann man nicht zählen: there is flour (nicht are, nicht flours).",
             reaktion: "Flour? Lots of people have flour!" } } ]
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
         falsch: ["Mr Grant is the thief, because he arrived at seven.", "Mr Grant is the thief, because he bought some flowers."] },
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
