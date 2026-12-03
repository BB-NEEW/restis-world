/* ---------- course content (EN / DE) ---------- */
const STAGES = [
  { en: "Intro & finale", de: "Start & Finale" },
  { en: "Stage 1: pre-treatment", de: "Stufe 1: Vorbehandlung" },
  { en: "Stage 2: conversion", de: "Stufe 2: Umwandlung" },
  { en: "Stage 3: energy recovery", de: "Stufe 3: Energienutzung" },
  { en: "Stage 4: emissions & residues", de: "Stufe 4: Emissionen & Reststoffe" },
];

const STATIONS = [
  { id: 0, stage: 0, x: 80, y: 250, live: true, lab: "b",
    t: { en: "Welcome aboard", de: "Willkommen an Bord" },
    s: { en: "The whole plant in 4 minutes", de: "Die ganze Anlage in 4 Minuten" } },
  { id: 1, stage: 1, x: 235, y: 250, live: true, lab: "a",
    t: { en: "Tipping hall & pre-treatment", de: "Anlieferung & Vorbehandlung" },
    s: { en: "Bunker, crane, sorting, RDF", de: "Bunker, Kran, Sortierung, EBS" } },
  { id: 2, stage: 2, x: 450, y: 250, live: true, lab: "b",
    t: { en: "Furnace I: the grate", de: "Feuerung I: der Rost" },
    s: { en: "Mass-burn and the 850 °C rule", de: "Rostfeuerung und die 850-°C-Regel" } },
  { id: 3, stage: 2, x: 450, y: 130, live: false, lab: "a",
    t: { en: "Furnace II: fluidized bed", de: "Feuerung II: Wirbelschicht" },
    s: { en: "Bubbling and circulating beds", de: "Stationär und zirkulierend" } },
  { id: 4, stage: 2, x: 450, y: 370, live: false, lab: "sa",
    t: { en: "Thermochemical side line", de: "Nebenlinie Thermochemie" },
    s: { en: "Gasification, pyrolysis, plasma", de: "Vergasung, Pyrolyse, Plasma" } },
  { id: 5, stage: 2, x: 450, y: 530, live: false, lab: "sa",
    t: { en: "Wet & hydrothermal side line", de: "Nebenlinie nass & hydrothermal" },
    s: { en: "HTL, HTC, biodiesel", de: "HTL, HTC, Biodiesel" } },
  { id: 6, stage: 2, x: 450, y: 450, live: false, lab: "sa",
    t: { en: "Biological side line", de: "Nebenlinie Biologie" },
    s: { en: "Digestion, landfill gas, bioethanol", de: "Vergärung, Deponiegas, Bioethanol" } },
  { id: 7, stage: 3, x: 690, y: 250, live: false, lab: "a",
    t: { en: "Boiler & turbine", de: "Kessel & Turbine" },
    s: { en: "Steam cycle, corrosion, CHP", de: "Dampfkreislauf, Korrosion, KWK" } },
  { id: 8, stage: 3, x: 690, y: 410, live: false, lab: "sb",
    t: { en: "Alternative power blocks", de: "Alternative Kraftblöcke" },
    s: { en: "Gas engines, turbines, fuel cells", de: "Gasmotoren, Turbinen, Brennstoffzellen" } },
  { id: 9, stage: 4, x: 820, y: 250, live: false, lab: "b",
    t: { en: "Flue gas cleaning I", de: "Rauchgasreinigung I" },
    s: { en: "NOx and acid gases", de: "NOx und saure Gase" } },
  { id: 10, stage: 4, x: 930, y: 250, live: false, lab: "a",
    t: { en: "Flue gas cleaning II", de: "Rauchgasreinigung II" },
    s: { en: "Activated carbon and filters", de: "Aktivkohle und Filter" } },
  { id: 11, stage: 4, x: 1040, y: 250, live: false, lab: "b",
    t: { en: "End of the line: residues", de: "Endstation: Reststoffe" },
    s: { en: "Bottom ash, fly ash, tar", de: "Schlacke, Flugasche, Teer" } },
  { id: 12, stage: 0, x: 1180, y: 250, live: false, lab: "a",
    t: { en: "Final: pick the right route", de: "Finale: die richtige Route" },
    s: { en: "Comparison and final test", de: "Vergleich und Abschlusstest" } },
];

const UI = {
  en: {
    course: "Waste-to-Energy Line", map: "Line map", results: "Results",
    h1: "Ride the Waste-to-Energy line",
    lede: "Thirteen stops from the tipping hall to the stack. Each stop is a short animated film, a handful of questions, and one honest answer to the question: does EEW use it?",
    done: "stops completed", open: "Open", soon: "Coming soon", completed: "Completed", watched: "Watched",
    best: "Best", back: "Back to the line map", play: "Play", pause: "Pause", replay: "Replay", resume: "Continue",
    prev: "Previous scene", next: "Next scene", voice: "Voice", voiceOn: "Narration on", voiceOff: "Narration off",
    voiceHint: "The narration is a recorded AI voice. Where a recording is missing, your browser’s own voice reads instead. With narration off, the film runs on a timer with captions.",
    goals: "What you’ll take away", bonus: "Bonus objective", check: "Check yourself",
    q: "Question", of: "of", nextQ: "Next question", finish: "See my score", retry: "Try again", nextStop: "Next stop",
    right: "Correct.", wrong: "Not quite.", scoreOf: "out of", saved: "Saved to your progress.", savedLocal: "Saved on this device only.",
    passed: "Station completed. Resti is proud of you.", notPassed: "You need 80% to complete this stop. The film is only a few minutes long.",
    eewQ: "Does EEW use it?", script: "Voiceover script", dl: "Download script (.txt)", sources: "Sources",
    scene: "Scene", onScreen: "On screen",
    soonH: "This stop is not open yet", soonP: "The line map already shows where it sits. The film, script and questions follow in the next build.",
    finalH: "The final test opens when all twelve stops are live", finalP: "It will mix comparison and scenario questions across the whole line, with a pass mark of 80%.",
    ovH: "Results overview", ovLede: "Who has travelled how far, and which questions cause trouble.",
    ovOnly: "Only the owner and editors of this training can see other people’s results. Your own progress is on the line map.",
    ovEmpty: "No one has saved results yet. Share the link, give learners the Contributor role, and their progress will show up here.",
    ovShare: "Learners need the Contributor role on this artifact for their progress to be saved here. Viewers can take the training, but their scores stay on their own device.",
    learner: "Learner", last: "Last active", learners: "Learners", avg: "Average best score", compl: "Completed all open stops",
    qStats: "Share of correct answers per question (latest attempt)", you: "you", someone: "Someone",
    loading: "Loading results…", slow: "The results can’t be reached right now. Try again in a moment.", refresh: "Refresh",
    stageLegend: "Stages", stopN: "Stop",
    foot: "Technical figures follow the project’s WtE technology reference database; EEW statements use public EEW sources only. Check supplier data before using numbers in investment work.",
    fbH: "Feedback on this stop", fbP: "Spotted an error, something unclear, or have an idea? Write it here. Only the training owner and editors can read it.",
    fbPh: "Your feedback on the film, the questions or the facts…", fbSend: "Send feedback", fbSending: "Sending…",
    fbThanks: "Thank you. Your feedback is saved.", fbNo: "Your feedback can’t be saved with your current access. Ask the training owner for the Contributor role.", fbErr: "That didn’t save. Please try again in a moment.",
    fbOv: "Feedback from colleagues", fbOvEmpty: "No feedback yet.", fbCol: "Feedback", date: "Date",
  },
  de: {
    course: "Waste-to-Energy-Linie", map: "Linienplan", results: "Ergebnisse",
    h1: "Einsteigen in die Waste-to-Energy-Linie",
    lede: "Dreizehn Stationen von der Anlieferung bis zum Kamin. Jede Station besteht aus einem kurzen Animationsfilm, ein paar Fragen und einer ehrlichen Antwort auf die Frage: Nutzt EEW das?",
    done: "Stationen geschafft", open: "Geöffnet", soon: "Demnächst", completed: "Abgeschlossen", watched: "Gesehen",
    best: "Bestwert", back: "Zurück zum Linienplan", play: "Abspielen", pause: "Pause", replay: "Nochmal", resume: "Weiter",
    prev: "Vorherige Szene", next: "Nächste Szene", voice: "Stimme", voiceOn: "Sprecher an", voiceOff: "Sprecher aus",
    voiceHint: "Der Sprecher ist eine aufgenommene KI-Stimme. Fehlt eine Aufnahme, liest die Stimme deines Browsers. Mit ausgeschaltetem Sprecher läuft der Film zeitgesteuert mit Untertiteln.",
    goals: "Das nimmst du mit", bonus: "Bonus-Lernziel", check: "Teste dich",
    q: "Frage", of: "von", nextQ: "Nächste Frage", finish: "Ergebnis ansehen", retry: "Nochmal versuchen", nextStop: "Nächste Station",
    right: "Richtig.", wrong: "Nicht ganz.", scoreOf: "von", saved: "In deinem Fortschritt gespeichert.", savedLocal: "Nur auf diesem Gerät gespeichert.",
    passed: "Station abgeschlossen. Resti ist stolz auf dich.", notPassed: "Für diese Station brauchst du 80 %. Der Film dauert nur ein paar Minuten.",
    eewQ: "Nutzt EEW das?", script: "Sprechertext", dl: "Sprechertext herunterladen (.txt)", sources: "Quellen",
    scene: "Szene", onScreen: "Im Bild",
    soonH: "Diese Station ist noch nicht geöffnet", soonP: "Der Linienplan zeigt schon, wo sie liegt. Film, Sprechertext und Fragen folgen im nächsten Ausbau.",
    finalH: "Der Abschlusstest öffnet, sobald alle zwölf Stationen live sind", finalP: "Er mischt Vergleichs- und Szenariofragen über die ganze Linie, bestanden ist er ab 80 %.",
    ovH: "Ergebnisübersicht", ovLede: "Wer ist wie weit gefahren, und welche Fragen machen Probleme.",
    ovOnly: "Nur Besitzer und Bearbeiter dieses Trainings sehen die Ergebnisse anderer. Deinen eigenen Fortschritt findest du im Linienplan.",
    ovEmpty: "Noch hat niemand Ergebnisse gespeichert. Teile den Link, gib den Lernenden die Rolle „Mitwirkender“, dann erscheint ihr Fortschritt hier.",
    ovShare: "Lernende brauchen für dieses Artefakt die Rolle „Mitwirkender“ (Contributor), damit ihr Fortschritt hier gespeichert wird. Betrachter können das Training machen, ihre Ergebnisse bleiben aber auf dem eigenen Gerät.",
    learner: "Lernende", last: "Zuletzt aktiv", learners: "Lernende", avg: "Durchschnittlicher Bestwert", compl: "Alle offenen Stationen geschafft",
    qStats: "Anteil richtiger Antworten je Frage (letzter Versuch)", you: "du", someone: "Jemand",
    loading: "Ergebnisse werden geladen …", slow: "Die Ergebnisse sind gerade nicht erreichbar. Versuch es gleich noch einmal.", refresh: "Aktualisieren",
    stageLegend: "Stufen", stopN: "Station",
    foot: "Technische Zahlen folgen der WtE-Technologiedatenbank des Projekts; Aussagen zu EEW stammen ausschließlich aus öffentlichen EEW-Quellen. Vor einer Nutzung in Investitionsrechnungen Herstellerdaten prüfen.",
    fbH: "Feedback zu dieser Station", fbP: "Einen Fehler entdeckt, etwas unklar oder eine Idee? Schreib es hier hinein. Nur Besitzer und Bearbeiter des Trainings können es lesen.",
    fbPh: "Dein Feedback zum Film, zu den Fragen oder zu den Fakten …", fbSend: "Feedback senden", fbSending: "Wird gesendet …",
    fbThanks: "Danke. Dein Feedback ist gespeichert.", fbNo: "Mit deinem aktuellen Zugang lässt sich das Feedback nicht speichern. Bitte den Besitzer des Trainings um die Rolle „Mitwirkender“.", fbErr: "Das hat nicht geklappt. Bitte gleich noch einmal versuchen.",
    fbOv: "Feedback von Kolleginnen und Kollegen", fbOvEmpty: "Noch kein Feedback.", fbCol: "Feedback", date: "Datum",
  },
};

const SRC = {
  db: { en: "WtE technology reference database (project source for technical figures)", de: "WtE-Technologiedatenbank (Projektquelle für technische Zahlen)" },
  eewShort: { u: "https://www.eew-energyfromwaste.com/fileadmin/user_upload/eew-kurzbeschreibung_d.pdf", en: "EEW company profile: 17 sites, more than 5 million tonnes a year", de: "EEW-Kurzbeschreibung: 17 Standorte, mehr als 5 Mio. Tonnen pro Jahr" },
  eewFacts: { u: "https://www.eew-energyfromwaste.com/fileadmin/content/veranstaltungen/ifat_2024/broschueren/eew_daten_und_fakten_d.pdf", en: "EEW facts and figures brochure (2024)", de: "EEW-Broschüre Daten und Fakten (2024)" },
  eewPresort: { u: "https://www.eew-energyfromwaste.com/en/newsroom/press-releases/articles/erste-vorsortieranlage-der-eew-gruppe-im-probebetrieb/", en: "EEW press release: first pre-sorting facility in trial operation, Delfzijl (2026)", de: "EEW-Pressemitteilung: erste Vorsortieranlage im Probebetrieb, Delfzijl (2026)" },
  eewPremnitz: { u: "https://www.eew-energyfromwaste.com/fileadmin/content/veranstaltungen/ifat_2024/broschueren/eew_premnitz_d.pdf", en: "EEW Premnitz brochure: grate firing, up to 300,000 t RDF a year", de: "EEW-Broschüre Premnitz: Rostfeuerung, bis zu 300.000 t EBS pro Jahr" },
  eewStav: { u: "https://www.eew-energyfromwaste.com/fileadmin/content/standortseiten/stavenhagen/260701_eew-broschuere-stavenhagen.pdf", en: "EEW Stavenhagen brochure: waste mainly from the MBT plant in Rosenow", de: "EEW-Broschüre Stavenhagen: Abfall vorwiegend aus der MBA Rosenow" },
  eewDelf: { u: "https://www.eew-energyfromwaste.com/fileadmin/content/veranstaltungen/ifat_2024/broschueren/eew_delfzijl_d.pdf", en: "EEW Delfzijl brochure: bunker volume 15,000 m³", de: "EEW-Broschüre Delfzijl: Bunkervolumen 15.000 m³" },
  eew21: { en: "EEW Sustainability Report 2025, p. 10: 17 thermal waste treatment plants at 17 sites (15 in Germany, one each in Luxembourg and the Netherlands) and 4 sewage sludge mono-incineration plants", de: "EEW-Nachhaltigkeitsbericht 2025, S. 10: 17 thermische Abfallverwertungsanlagen an 17 Standorten (15 in Deutschland, je einer in Luxemburg und den Niederlanden) und 4 Klärschlamm-Monoverbrennungsanlagen" },
  eewRep77: { en: "EEW Sustainability Report 2025, p. 77: metals and minerals are recovered from bottom ash, as a rule in multi-stage treatment lines at specialised partner companies", de: "EEW-Nachhaltigkeitsbericht 2025, S. 77: Metalle und Mineralik werden aus der Rostasche in der Regel über mehrstufige Aufbereitungslinien bei spezialisierten Partnerunternehmen zurückgewonnen" },
  eewRep11: { en: "EEW Sustainability Report 2025, pp. 10–11: residues handed to downstream recovery chains; boiler and filter dust used as backfill in mining", de: "EEW-Nachhaltigkeitsbericht 2025, S. 10–11: Abgabe von Outputströmen in nachgelagerte Verwertungsketten; Kessel- und Filterstäube als Versatzmaterial im Bergbau" },
  ied: { u: "https://eur-lex.europa.eu/eli/dir/2010/75/oj", en: "Directive 2010/75/EU (Industrial Emissions Directive), Article 50", de: "Richtlinie 2010/75/EU (Industrieemissionsrichtlinie), Artikel 50" },
};

const COURSE = {
  0: {
    goals: [
      { en: "Name the four stages every waste-to-energy route follows and place any plant component in one of them.", de: "Die vier Stufen benennen, denen jede Waste-to-Energy-Route folgt, und jedes Anlagenteil einer Stufe zuordnen." },
      { en: "Explain what a Technology Readiness Level says, and why grate firing and waste gasification sit at very different levels.", de: "Erklären, was der Technology Readiness Level aussagt und warum Rostfeuerung und Abfallvergasung auf sehr unterschiedlichen Stufen stehen." },
      { fun: 1, en: "Describe a waste incinerator at a party so well that someone asks a follow-up question on purpose.", de: "Auf einer Party eine Müllverbrennungsanlage so gut erklären, dass jemand freiwillig nachfragt." },
    ],
    eew: {
      a: { en: "Yes, it’s the home line", de: "Ja, das ist die Stammstrecke" },
      p: { en: "EEW reports 17 sites with 21 plants (17 waste-to-energy plants and 4 sewage sludge plants) and around 5 million tonnes of waste capacity a year. The main line of this map, from bunker to stack, is what those plants do every day.", de: "EEW nennt 17 Standorte mit 21 Anlagen (17 Abfallverbrennungsanlagen und 4 Klärschlammverbrennungsanlagen) und rund 5 Millionen Tonnen Abfallkapazität pro Jahr. Die Hauptlinie dieses Plans, vom Bunker bis zum Kamin, ist das Tagesgeschäft dieser Anlagen." },
      src: ["eewShort", "eewFacts", "eew21"],
    },
    src: ["db", "eewShort", "eewFacts", "eew21"],
    beats: [
      { en: "Welcome aboard the Waste to Energy line. I’m Resti. Yesterday I was a pizza box. Not the clean kind for the paper bin: I’m soaked in grease and cheese, and grease ruins paper recycling. So I count as residual waste. Today I’m your tour guide. This is my final journey, and you get a window seat.",
        de: "Willkommen an Bord der Waste-to-Energy-Linie. Ich bin Resti. Gestern war ich ein Pizzakarton. Nicht die saubere Sorte fürs Altpapier: Ich bin voller Fett und Käse, und Fett verdirbt das Papierrecycling. Deshalb zähle ich zum Restabfall. Heute bin ich euer Reiseleiter. Das hier ist meine letzte Fahrt, und ihr habt einen Fensterplatz.",
        v: { en: "Title card: Resti, a greasy pizza box", de: "Titelkarte: Resti, ein fettiger Pizzakarton" } },
      { en: "Here’s why I matter. After recycling, what’s left still holds energy. Burn one tonne of residual waste and you get roughly five hundred fifty kilowatt hours of electricity, about two months of power for a household. Chemically it’s simple: waste plus oxygen gives carbon dioxide, water and heat.",
        de: "Warum ich wichtig bin: Was nach dem Recycling übrig bleibt, steckt immer noch voller Energie. Eine Tonne Restabfall liefert beim Verbrennen rund fünfhundertfünfzig Kilowattstunden Strom, das reicht einem Haushalt etwa zwei Monate. Chemisch ist das simpel: Abfall plus Sauerstoff ergibt Kohlendioxid, Wasser und Wärme.",
        v: { en: "550 kWh per tonne, overall reaction", de: "550 kWh pro Tonne, Gesamtreaktion" } },
      { en: "Every waste to energy plant, however exotic, follows the same four stages. One, pre-treatment. Two, conversion. Three, energy recovery. Four, emissions and residue control. Remember those four and you can read any plant on Earth.",
        de: "Jede Waste-to-Energy-Anlage, egal wie exotisch, folgt denselben vier Stufen. Eins: Vorbehandlung. Zwei: Umwandlung. Drei: Energienutzung. Vier: Emissions- und Reststoffkontrolle. Wer sich diese vier merkt, kann jede Anlage der Welt lesen.",
        v: { en: "Reference plant with the four stages", de: "Referenzanlage mit den vier Stufen" } },
      { en: "Stage one. Trucks tip waste into a deep bunker, and a crane mixes it like a giant salad, so the furnace gets an even diet. Some plants sort or shred first. Many just mix.",
        de: "Stufe eins. Lastwagen kippen den Abfall in einen tiefen Bunker, und ein Kran mischt ihn wie einen riesigen Salat, damit die Feuerung gleichmäßige Kost bekommt. Manche Anlagen sortieren oder zerkleinern vorher. Viele mischen einfach.",
        v: { en: "Tipping hall, bunker and crane", de: "Anlieferhalle, Bunker und Kran" } },
      { en: "Stage two, conversion. On the main line that means a moving grate and a fire of more than eight hundred fifty degrees. This is also where the side lines branch off: fluidized bed, gasification, pyrolysis, and the biological routes. They swap out the furnace. Everything around it stays familiar.",
        de: "Stufe zwei, die Umwandlung. Auf der Hauptlinie heißt das: ein bewegter Rost und ein Feuer mit mehr als achthundertfünfzig Grad. Hier zweigen auch die Nebenlinien ab: Wirbelschicht, Vergasung, Pyrolyse und die biologischen Routen. Sie tauschen die Feuerung aus. Alles drumherum bleibt vertraut.",
        v: { en: "Furnace; side lines branch off", de: "Feuerung; Nebenlinien zweigen ab" } },
      { en: "Stage three, energy recovery. Hot flue gas boils water in the boiler. The steam spins a turbine, the turbine drives a generator, and what’s left of the steam heats homes or factories.",
        de: "Stufe drei, die Energienutzung. Heißes Rauchgas bringt im Kessel Wasser zum Kochen. Der Dampf treibt eine Turbine an, die Turbine einen Generator, und der Rest des Dampfs heizt Wohnungen oder Fabriken.",
        v: { en: "Boiler, turbine, electricity and heat", de: "Kessel, Turbine, Strom und Wärme" } },
      { en: "Stage four, cleaning up. Lime catches acid gases, activated carbon traps dioxins and mercury, and a fabric filter holds back the dust. What leaves the stack is mostly water vapour, carbon dioxide and nitrogen. Bottom ash gives back its metals and becomes construction aggregate. Fly ash is hazardous and is safely locked away.",
        de: "Stufe vier, das Aufräumen. Kalk bindet saure Gase, Aktivkohle fängt Dioxine und Quecksilber, und ein Gewebefilter hält den Staub zurück. Aus dem Kamin kommen vor allem Wasserdampf, Kohlendioxid und Stickstoff. Die Schlacke gibt ihre Metalle zurück und wird zu Baustoff. Die Flugasche ist gefährlicher Abfall und wird sicher eingeschlossen.",
        v: { en: "Flue gas cleaning, stack, residues", de: "Rauchgasreinigung, Kamin, Reststoffe" } },
      { en: "One more tool: the Technology Readiness Level, T R L for short. One is an idea on a napkin. Nine is proven in full commercial operation. Grate incineration is a solid nine. Waste gasification and pyrolysis are still working their way up.",
        de: "Noch ein Werkzeug: der Technology Readiness Level, kurz T R L. Eins ist eine Idee auf einer Serviette. Neun heißt: im kommerziellen Dauerbetrieb bewährt. Die Rostfeuerung ist eine solide Neun. Abfallvergasung und Pyrolyse arbeiten sich noch nach oben.",
        v: { en: "TRL scale 1 to 9 with examples", de: "TRL-Skala 1 bis 9 mit Beispielen" } },
      { en: "And EEW? Publicly reported: seventeen sites with twenty one plants: seventeen waste to energy plants and four sewage sludge plants, with around five million tonnes of waste capacity a year. The main line of this map is home turf. The side lines are where things get interesting. At every station we’ll ask the same question: does EEW use it?",
        de: "Und EEW? Öffentlich berichtet sind siebzehn Standorte mit einundzwanzig Anlagen: siebzehn Abfallverbrennungsanlagen und vier Klärschlammverbrennungsanlagen, mit rund fünf Millionen Tonnen Abfallkapazität pro Jahr. Die Hauptlinie dieses Plans ist Heimspiel. Spannend wird es auf den Nebenlinien. An jeder Station stellen wir dieselbe Frage: Nutzt EEW das?",
        v: { en: "EEW verdict card", de: "EEW-Antwortkarte" } },
      { en: "That’s the map. Next stop: the tipping hall. Please mind the gap between the truck and the bunker.",
        de: "Das war der Linienplan. Nächster Halt: die Anlieferung. Bitte achten Sie auf die Lücke zwischen Lastwagen und Bunkerkante.",
        v: { en: "Outro with Resti", de: "Abspann mit Resti" } },
    ],
    quiz: [
      { q: { en: "In which order do the four stages of a waste-to-energy plant follow each other?", de: "In welcher Reihenfolge folgen die vier Stufen einer Waste-to-Energy-Anlage aufeinander?" },
        o: [
          { en: "Pre-treatment, conversion, energy recovery, emissions and residue control", de: "Vorbehandlung, Umwandlung, Energienutzung, Emissions- und Reststoffkontrolle" },
          { en: "Conversion, pre-treatment, emissions control, energy recovery", de: "Umwandlung, Vorbehandlung, Emissionskontrolle, Energienutzung" },
          { en: "Energy recovery, conversion, pre-treatment, residue control", de: "Energienutzung, Umwandlung, Vorbehandlung, Reststoffkontrolle" },
          { en: "Pre-treatment, energy recovery, conversion, emissions control", de: "Vorbehandlung, Energienutzung, Umwandlung, Emissionskontrolle" } ],
        a: 0, e: { en: "Waste is prepared, converted, its energy is recovered, and then gas and residues are cleaned up.", de: "Der Abfall wird vorbereitet, umgewandelt, seine Energie genutzt, und danach werden Gas und Reststoffe behandelt." } },
      { q: { en: "What does a Technology Readiness Level of 9 mean?", de: "Was bedeutet ein Technology Readiness Level von 9?" },
        o: [
          { en: "The idea has been written down for the first time", de: "Die Idee wurde zum ersten Mal aufgeschrieben" },
          { en: "A pilot plant has run for a few weeks", de: "Eine Pilotanlage lief ein paar Wochen" },
          { en: "The technology is proven in full commercial operation", de: "Die Technologie ist im kommerziellen Dauerbetrieb bewährt" },
          { en: "The technology has nine competing suppliers", de: "Es gibt neun konkurrierende Anbieter" } ],
        a: 2, e: { en: "The scale runs from 1, a basic idea, to 9, proven in commercial operation. Grate firing is a 9.", de: "Die Skala reicht von 1, der Grundidee, bis 9, im kommerziellen Betrieb bewährt. Die Rostfeuerung ist eine 9." } },
      { q: { en: "What mostly leaves the stack of a modern plant after flue gas cleaning?", de: "Was verlässt nach der Rauchgasreinigung vor allem den Kamin einer modernen Anlage?" },
        o: [
          { en: "Soot and unburned gases", de: "Ruß und unverbrannte Gase" },
          { en: "Water vapour, carbon dioxide and nitrogen", de: "Wasserdampf, Kohlendioxid und Stickstoff" },
          { en: "Hydrogen chloride and sulfur dioxide", de: "Chlorwasserstoff und Schwefeldioxid" },
          { en: "Pure oxygen", de: "Reiner Sauerstoff" } ],
        a: 1, e: { en: "Acid gases, dioxins, mercury and dust are captured before the stack. What remains is mostly H₂O, CO₂ and N₂.", de: "Saure Gase, Dioxine, Quecksilber und Staub werden vor dem Kamin abgeschieden. Übrig bleiben vor allem H₂O, CO₂ und N₂." } },
      { q: { en: "Fluidized bed, gasification and pyrolysis are side lines. What do they replace in the reference plant?", de: "Wirbelschicht, Vergasung und Pyrolyse sind Nebenlinien. Was ersetzen sie in der Referenzanlage?" },
        o: [
          { en: "The stack", de: "Den Kamin" },
          { en: "The bunker", de: "Den Bunker" },
          { en: "The conversion block, so the furnace", de: "Den Umwandlungsblock, also die Feuerung" },
          { en: "The whole plant", de: "Die gesamte Anlage" } ],
        a: 2, e: { en: "They swap out the furnace. Pre-treatment, energy recovery and clean-up stay recognisable.", de: "Sie tauschen die Feuerung aus. Vorbehandlung, Energienutzung und Reinigung bleiben erkennbar." } },
      { q: { en: "Bonus: what was Resti before becoming a tour guide?", de: "Bonus: Was war Resti, bevor er Reiseleiter wurde?" },
        o: [
          { en: "A yoghurt cup", de: "Ein Joghurtbecher" },
          { en: "A pizza box", de: "Ein Pizzakarton" },
          { en: "A banana peel", de: "Eine Bananenschale" },
          { en: "A turbine blade", de: "Eine Turbinenschaufel" } ],
        a: 1, e: { en: "A greasy pizza box can’t be recycled as paper, which is exactly why Resti ends up here.", de: "Ein fettiger Pizzakarton lässt sich nicht als Papier recyceln, genau deshalb landet Resti hier." } },
    ],
  },

  1: {
    goals: [
      { en: "Explain why waste is mixed in the bunker, and what mechanical-biological treatment adds on top.", de: "Erklären, warum Abfall im Bunker gemischt wird und was die mechanisch-biologische Behandlung zusätzlich leistet." },
      { en: "Describe how an eddy current separator uses Lenz’s law to throw aluminium off a conveyor belt.", de: "Beschreiben, wie ein Wirbelstromabscheider mit der Lenzschen Regel Aluminium vom Band wirft." },
      { fun: 1, en: "Never look at a drinks can the same way again, now that you know physics can fling it across a hall.", de: "Nie wieder eine Getränkedose ansehen wie früher, jetzt wo du weißt, dass Physik sie quer durch die Halle schleudern kann." },
    ],
    eew: {
      a: { en: "Just getting started", de: "Fängt gerade an" },
      p: { en: "Classically EEW plants mix waste in the bunker, and some burn RDF prepared by others. In spring 2026 EEW put its first own pre-sorting facility into trial operation at Delfzijl, a group-wide pilot that separates plastics before thermal treatment.", de: "Klassisch mischen EEW-Anlagen den Abfall im Bunker, einige verwerten von anderen aufbereitete Ersatzbrennstoffe. Im Frühjahr 2026 hat EEW in Delfzijl seine erste eigene Vorsortieranlage in den Probebetrieb genommen, ein Pilotprojekt für die ganze Gruppe, das Kunststoffe vor der thermischen Behandlung abtrennt." },
      src: ["eewPresort", "eewPremnitz", "eewStav"],
    },
    src: ["db", "eewPresort", "eewPremnitz", "eewStav", "eewDelf"],
    beats: [
      { en: "First stop: the tipping hall. We’re at stage one, pre-treatment, right at the start of the line.",
        de: "Erster Halt: die Anlieferung. Wir sind in Stufe eins, der Vorbehandlung, ganz am Anfang der Linie.",
        v: { en: "Line locator, stage 1", de: "Linienanzeige, Stufe 1" } },
      { en: "Trucks tip their load into the bunker. It’s huge: the one at EEW’s Delfzijl plant holds about fifteen thousand cubic metres. Up top, a crane operator grabs, drops and stirs. The goal is an even mix, because a furnace hates surprises. A sudden pile of wet grass or a pocket of plastic sends the temperature all over the place.",
        de: "Lastwagen kippen ihre Ladung in den Bunker. Der ist riesig: Der Bunker der EEW-Anlage in Delfzijl fasst rund fünfzehntausend Kubikmeter. Oben greift, hebt und rührt der Kranführer. Das Ziel ist eine gleichmäßige Mischung, denn eine Feuerung hasst Überraschungen. Ein plötzlicher Haufen nasser Rasenschnitt oder ein Nest aus Plastik lässt die Temperatur Achterbahn fahren.",
        v: { en: "Bunker cross-section, crane mixing", de: "Bunkerschnitt, Kran mischt" } },
      { en: "Some plants go further and treat the waste before burning. The classic concept is M B T, mechanical biological treatment. It pulls out recyclables, stabilises the organic part, and turns the rest into a more uniform fuel: R D F, refuse derived fuel. If it meets the European quality standard, it earns the title S R F, solid recovered fuel.",
        de: "Manche Anlagen gehen weiter und behandeln den Abfall vor dem Verbrennen. Das klassische Konzept heißt M B A, mechanisch-biologische Abfallbehandlung. Sie holt Wertstoffe heraus, stabilisiert den organischen Anteil und macht aus dem Rest einen gleichmäßigeren Brennstoff: E B S, Ersatzbrennstoff, auf Englisch R D F. Erfüllt er die europäische Qualitätsnorm, darf er sich S R F nennen, Solid Recovered Fuel.",
        v: { en: "MBT concept: waste in, three streams out", de: "MBA-Konzept: Abfall rein, drei Ströme raus" } },
      { en: "It’s a long chain of machines. Bag splitters and shredders open everything up. A trommel, a big rotating drum with holes, sorts by size. Then a magnet lifts out iron and steel.",
        de: "Das ist eine lange Kette von Maschinen. Sackaufreißer und Zerkleinerer machen alles auf. Ein Trommelsieb, eine große rotierende Trommel mit Löchern, sortiert nach Größe. Dann hebt ein Magnet Eisen und Stahl heraus.",
        v: { en: "Shredder, trommel, magnet", de: "Zerkleinerer, Trommelsieb, Magnet" } },
      { en: "Now my favourite: the eddy current separator. A magnetic rotor spins fast under the belt. In metals that conduct but aren’t magnetic, like aluminium, the changing field induces circulating currents. Lenz’s law says those currents push back against the change that caused them: the induced voltage is minus the rate of change of magnetic flux. Result: the aluminium can gets flung off the belt, and the banana peel just drops.",
        de: "Jetzt mein Liebling: der Wirbelstromabscheider. Unter dem Band dreht sich schnell ein Magnetrotor. In Metallen, die leiten, aber nicht magnetisch sind, etwa Aluminium, erzeugt das wechselnde Feld Wirbelströme. Die Lenzsche Regel sagt: Diese Ströme stemmen sich gegen die Änderung, die sie verursacht hat. Die induzierte Spannung ist minus die Änderungsrate des magnetischen Flusses. Ergebnis: Die Aludose fliegt in hohem Bogen vom Band, und die Bananenschale fällt einfach runter.",
        v: { en: "Eddy current separator, ε = −dΦ/dt", de: "Wirbelstromabscheider, ε = −dΦ/dt" } },
      { en: "Next, an air classifier. A stream of air carries light, burnable stuff like paper and film upward, while heavy stones and glass fall. The fine organic fraction goes to composting, bio-drying or a digester. What’s left is shredded or pressed into pellets: R D F.",
        de: "Als Nächstes kommt der Windsichter. Ein Luftstrom trägt Leichtes und Brennbares wie Papier und Folie nach oben, schwere Steine und Glas fallen nach unten. Die feine, organikreiche Fraktion geht in die Kompostierung, die biologische Trocknung oder einen Fermenter. Der Rest wird zerkleinert oder zu Pellets gepresst: E B S.",
        v: { en: "Air classifier, fines, pellets", de: "Windsichter, Feinfraktion, Pellets" } },
      { en: "The numbers. Pre-treatment costs about eighty to one hundred kilowatt hours per tonne and cuts volume by more than half. R D F carries ten to twenty five megajoules per kilogram, so quality swings a lot. Ash runs at ten to thirty percent, and moisture at fifteen to twenty six.",
        de: "Die Zahlen. Die Vorbehandlung kostet etwa achtzig bis hundert Kilowattstunden pro Tonne und halbiert das Volumen mindestens. E B S liefert zehn bis fünfundzwanzig Megajoule pro Kilogramm, die Qualität schwankt also stark. Der Aschegehalt liegt bei zehn bis dreißig Prozent, die Feuchte bei fünfzehn bis sechsundzwanzig.",
        v: { en: "Four key figures", de: "Vier Kennzahlen" } },
      { en: "The upside: metals recovered before the fire, less organic waste and less methane in landfills, and a fuel that cement kilns and power plants can use. The downside: it takes capital and energy, and the fuel quality varies.",
        de: "Die Vorteile: Metalle werden vor dem Feuer zurückgewonnen, weniger Organik und weniger Methan auf Deponien, und ein Brennstoff, den Zementwerke und Kraftwerke nutzen können. Die Nachteile: Es kostet Kapital und Energie, und die Brennstoffqualität schwankt.",
        v: { en: "Pros and cons", de: "Vor- und Nachteile" } },
      { en: "Status: T R L nine, fully commercial. And EEW? Classically its plants just mix in the bunker, and some burn R D F prepared by others. But in spring twenty twenty six EEW started trial operation of its first own pre-sorting plant in Delfzijl, a pilot that separates plastics before the furnace. So the answer is: just getting started.",
        de: "Status: T R L neun, voll kommerziell. Und EEW? Klassisch mischen die Anlagen einfach im Bunker, einige verwerten E B S, den andere aufbereitet haben. Aber im Frühjahr zweitausendsechsundzwanzig hat EEW in Delfzijl seine erste eigene Vorsortieranlage in den Probebetrieb genommen, ein Pilotprojekt, das Kunststoffe vor der Feuerung abtrennt. Die Antwort lautet also: fängt gerade an.",
        v: { en: "TRL 9, EEW verdict card", de: "TRL 9, EEW-Antwortkarte" } },
      { en: "Sorted? Good. Hold on to something. Next stop is the furnace, and it’s eight hundred fifty degrees in there.",
        de: "Alles sortiert? Gut. Bitte festhalten. Nächster Halt ist die Feuerung, und da drin hat es achthundertfünfzig Grad.",
        v: { en: "Outro with Resti", de: "Abspann mit Resti" } },
    ],
    quiz: [
      { q: { en: "Why does the crane operator mix the waste in the bunker?", de: "Warum mischt der Kranführer den Abfall im Bunker?" },
        o: [
          { en: "To cool it down before combustion", de: "Um ihn vor der Verbrennung abzukühlen" },
          { en: "To give the furnace an even fuel and stable combustion", de: "Damit die Feuerung gleichmäßigen Brennstoff und eine stabile Verbrennung bekommt" },
          { en: "To separate the metals", de: "Um die Metalle abzutrennen" },
          { en: "To reduce the smell in the hall", de: "Um den Geruch in der Halle zu verringern" } ],
        a: 1, e: { en: "Heating value and moisture vary from truck to truck. Mixing evens that out so temperature and steam output stay steady.", de: "Heizwert und Feuchte schwanken von Lastwagen zu Lastwagen. Das Mischen gleicht das aus, damit Temperatur und Dampfmenge stabil bleiben." } },
      { q: { en: "Which material does an eddy current separator throw off the belt?", de: "Welches Material wirft ein Wirbelstromabscheider vom Band?" },
        o: [
          { en: "Iron and steel", de: "Eisen und Stahl" },
          { en: "Glass and stones", de: "Glas und Steine" },
          { en: "Non-magnetic metals that conduct electricity, like aluminium", de: "Nicht magnetische, elektrisch leitende Metalle wie Aluminium" },
          { en: "Wet organic material", de: "Nasse Organik" } ],
        a: 2, e: { en: "Iron is already gone at the magnet. The eddy current separator targets aluminium, copper and brass.", de: "Eisen ist schon am Magneten raus. Der Wirbelstromabscheider zielt auf Aluminium, Kupfer und Messing." } },
      { q: { en: "What does Lenz’s law say about the currents induced in the aluminium can?", de: "Was sagt die Lenzsche Regel über die in der Aludose induzierten Ströme?" },
        o: [
          { en: "They heat the can until it melts", de: "Sie erhitzen die Dose, bis sie schmilzt" },
          { en: "They make the can magnetic like iron", de: "Sie machen die Dose magnetisch wie Eisen" },
          { en: "They oppose the change in magnetic flux that caused them, which creates a repulsive force", de: "Sie wirken der Flussänderung entgegen, die sie verursacht hat, und erzeugen so eine abstoßende Kraft" },
          { en: "They only appear in non-conducting materials", de: "Sie entstehen nur in nicht leitenden Stoffen" } ],
        a: 2, e: { en: "ε = −dΦ/dt. The minus sign is Lenz’s law: the induced current fights the change, and the can is pushed away from the rotor.", de: "ε = −dΦ/dt. Das Minuszeichen ist die Lenzsche Regel: Der induzierte Strom wehrt sich gegen die Änderung, und die Dose wird vom Rotor weggedrückt." } },
      { q: { en: "What is the difference between RDF and SRF?", de: "Was unterscheidet RDF (EBS) von SRF?" },
        o: [
          { en: "SRF is RDF that meets the European quality standard for solid recovered fuels", de: "SRF ist Ersatzbrennstoff, der die europäische Qualitätsnorm für feste Sekundärbrennstoffe erfüllt" },
          { en: "SRF is liquid, RDF is solid", de: "SRF ist flüssig, RDF ist fest" },
          { en: "RDF is made from biomass only", de: "RDF besteht nur aus Biomasse" },
          { en: "There is no difference, they are two brand names", de: "Es gibt keinen Unterschied, es sind zwei Markennamen" } ],
        a: 0, e: { en: "RDF is the general term. SRF is the specified, classified version of it.", de: "RDF beziehungsweise EBS ist der Oberbegriff. SRF ist die spezifizierte, klassifizierte Variante." } },
      { q: { en: "According to EEW’s public statements, where does the group stand on pre-sorting?", de: "Wo steht die EEW-Gruppe laut eigenen öffentlichen Angaben bei der Vorsortierung?" },
        o: [
          { en: "Every EEW plant has had its own sorting line for decades", de: "Jede EEW-Anlage hat seit Jahrzehnten eine eigene Sortierlinie" },
          { en: "EEW has ruled out pre-sorting", de: "EEW hat Vorsortierung ausgeschlossen" },
          { en: "A first pre-sorting facility went into trial operation at Delfzijl in 2026 as a pilot", de: "Eine erste Vorsortieranlage ging 2026 in Delfzijl als Pilot in den Probebetrieb" },
          { en: "EEW only operates sorting plants and no furnaces", de: "EEW betreibt nur Sortieranlagen und keine Feuerungen" } ],
        a: 2, e: { en: "The Delfzijl facility focuses on separating plastics before thermal treatment and is described as a pilot for the whole group.", de: "Die Anlage in Delfzijl trennt vor allem Kunststoffe vor der thermischen Behandlung ab und gilt als Pilotprojekt für die ganze Gruppe." } },
    ],
  },

  2: {
    goals: [
      { en: "Follow a piece of waste across the grate: drying, devolatilisation and burnout, with primary air below and secondary air above.", de: "Ein Stück Abfall über den Rost verfolgen: Trocknung, Entgasung und Ausbrand, mit Primärluft von unten und Sekundärluft von oben." },
      { en: "Explain why the rule is 850 °C for 2 seconds, using Arrhenius kinetics, the three Ts and dioxin re-formation.", de: "Erklären, warum die Regel 850 °C für 2 Sekunden lautet, mit Arrhenius-Kinetik, den drei Ts und der Dioxin-Neubildung." },
      { fun: 1, en: "Say “de novo synthesis” at a family dinner and confidently survive the follow-up question.", de: "Beim Familienessen „De-novo-Synthese“ sagen und die Nachfrage souverän überleben." },
    ],
    eew: {
      a: { en: "Yes, it’s the core", de: "Ja, das ist der Kern" },
      p: { en: "Grate firing is the core technology of EEW’s waste plants. The group reports 17 sites with 21 plants (17 waste-to-energy plants and 4 sewage sludge plants) and around 5 million tonnes of waste capacity a year; plant brochures such as Premnitz name grate firing explicitly.", de: "Die Rostfeuerung ist die Kerntechnologie der EEW-Abfallanlagen. Die Gruppe nennt 17 Standorte mit 21 Anlagen (17 Abfallverbrennungsanlagen und 4 Klärschlammverbrennungsanlagen) und rund 5 Millionen Tonnen Abfallkapazität pro Jahr; Standortbroschüren wie Premnitz nennen die Rostfeuerung ausdrücklich." },
      src: ["eewShort", "eew21", "eewPremnitz"],
    },
    src: ["db", "ied", "eewShort", "eewPremnitz"],
    beats: [
      { en: "Welcome to the furnace, the heart of the plant. We’re at stage two, conversion. Moving grate combustion is the dominant waste to energy technology in the world, and it’s as mature as it gets: T R L nine.",
        de: "Willkommen in der Feuerung, dem Herz der Anlage. Wir sind in Stufe zwei, der Umwandlung. Die Rostfeuerung ist weltweit die dominierende Waste-to-Energy-Technologie, und reifer geht es nicht: T R L neun.",
        v: { en: "Line locator, stage 2, TRL 9", de: "Linienanzeige, Stufe 2, TRL 9" } },
      { en: "Here’s how I get in. The crane drops me into the feed hopper. A ram pushes me onto the grate, a staircase of moving bars that slowly walks the waste through the fire. Primary air blows up from underneath.",
        de: "So komme ich rein. Der Kran lässt mich in den Aufgabetrichter fallen. Ein Stößel schiebt mich auf den Rost, eine Treppe aus beweglichen Stäben, die den Abfall langsam durchs Feuer wandern lässt. Von unten bläst die Primärluft.",
        v: { en: "Furnace cross-section: hopper, ram, grate, primary air", de: "Feuerraumschnitt: Trichter, Stößel, Rost, Primärluft" } },
      { en: "On the grate, three things happen in a row. First I dry. Then I devolatilise: heat drives burnable gases out of me, at six hundred to eight hundred fifty degrees, with only about seventy percent of the air needed for full combustion. Finally the remaining carbon burns out, and what’s left is bottom ash.",
        de: "Auf dem Rost passieren drei Dinge nacheinander. Erst trockne ich. Dann entgase ich: Die Hitze treibt brennbare Gase aus mir heraus, bei sechshundert bis achthundertfünfzig Grad und mit nur etwa siebzig Prozent der Luft, die für eine vollständige Verbrennung nötig wäre. Am Ende brennt der restliche Kohlenstoff aus, und übrig bleibt Schlacke.",
        v: { en: "Three zones on the grate", de: "Drei Zonen auf dem Rost" } },
      { en: "Above the bed, secondary air is injected and the gases burn out completely at eight fifty to twelve hundred degrees. The chemistry: carbon plus oxygen gives carbon dioxide. Hydrogen plus oxygen gives water. Sulfur gives sulfur dioxide, chlorine ends up as hydrogen chloride, and nitrogen and oxygen form nitric oxide. Remember these three troublemakers. Stage four exists because of them.",
        de: "Über dem Bett wird Sekundärluft eingeblasen, und die Gase brennen bei achthundertfünfzig bis zwölfhundert Grad vollständig aus. Die Chemie: Kohlenstoff plus Sauerstoff ergibt Kohlendioxid. Wasserstoff plus Sauerstoff ergibt Wasser. Schwefel wird zu Schwefeldioxid, Chlor endet als Chlorwasserstoff, und Stickstoff und Sauerstoff bilden Stickstoffmonoxid. Merkt euch diese drei Störenfriede. Ihretwegen gibt es Stufe vier.",
        v: { en: "Secondary air, combustion reactions", de: "Sekundärluft, Verbrennungsreaktionen" } },
      { en: "Now the famous rule: at least eight hundred fifty degrees, for at least two seconds. Why? The toughest pollutants are destroyed following Arrhenius kinetics: the reaction rate grows exponentially with temperature. Going from seven hundred to eight fifty speeds up their destruction ten to a hundred times.",
        de: "Jetzt die berühmte Regel: mindestens achthundertfünfzig Grad, mindestens zwei Sekunden lang. Warum? Die hartnäckigsten Schadstoffe werden nach der Arrhenius-Kinetik zerstört: Die Reaktionsgeschwindigkeit wächst exponentiell mit der Temperatur. Der Schritt von siebenhundert auf achthundertfünfzig Grad beschleunigt ihre Zerstörung um das Zehn- bis Hundertfache.",
        v: { en: "Arrhenius curve, k = A·e^(−Ea/RT)", de: "Arrhenius-Kurve, k = A·e^(−Ea/RT)" } },
      { en: "But temperature alone isn’t enough. Every parcel of gas needs time to finish reacting, and turbulence so that no cold pocket sneaks through. Temperature, time, turbulence: the three Ts. It’s the law, too. The Industrial Emissions Directive, Article fifty, demands eight fifty for two seconds, and eleven hundred degrees if hazardous waste contains more than one percent chlorine in organic compounds.",
        de: "Aber Temperatur allein reicht nicht. Jedes Gaspaket braucht Zeit, um fertig zu reagieren, und Turbulenz, damit keine kalte Strähne durchrutscht. Temperatur, Zeit, Turbulenz: die drei Ts. Das ist auch Gesetz. Die Industrieemissionsrichtlinie verlangt in Artikel fünfzig achthundertfünfzig Grad für zwei Sekunden, und elfhundert Grad, wenn gefährlicher Abfall mehr als ein Prozent organisch gebundenes Chlor enthält.",
        v: { en: "The three Ts, IED Article 50", de: "Die drei Ts, IED Artikel 50" } },
      { en: "The villains of this story are dioxins. They can form again on fly ash as the gas cools through two hundred to four hundred degrees, with soot, chlorine, oxygen and a little copper as catalyst. That’s called de novo synthesis. The defence has three parts: burn properly, cool quickly through the danger zone, and catch the rest with activated carbon.",
        de: "Die Bösewichte dieser Geschichte sind die Dioxine. Sie können sich auf der Flugasche neu bilden, wenn das Gas durch den Bereich von zweihundert bis vierhundert Grad abkühlt, mit Ruß, Chlor, Sauerstoff und etwas Kupfer als Katalysator. Das nennt man De-novo-Synthese. Die Abwehr hat drei Teile: sauber verbrennen, schnell durch die Gefahrenzone kühlen und den Rest mit Aktivkohle einfangen.",
        v: { en: "Cooling path with the 200–400 °C window", de: "Abkühlpfad mit dem Fenster 200–400 °C" } },
      { en: "The numbers. One tonne of waste needs three to four and a half thousand cubic metres of combustion air and yields around five hundred fifty kilowatt hours of electricity. Volume shrinks by about ninety percent, and twenty to twenty five percent of the mass remains as bottom ash.",
        de: "Die Zahlen. Eine Tonne Abfall braucht drei- bis viereinhalbtausend Kubikmeter Verbrennungsluft und liefert rund fünfhundertfünfzig Kilowattstunden Strom. Das Volumen schrumpft um etwa neunzig Prozent, und zwanzig bis fünfundzwanzig Prozent der Masse bleiben als Schlacke übrig.",
        v: { en: "Four key figures", de: "Vier Kennzahlen" } },
      { en: "The upside: it eats unsorted waste, runs around the clock, and is tightly regulated. The downside: a new plant costs well over a hundred million, the residues need careful handling, and neighbours are rarely thrilled.",
        de: "Die Vorteile: Sie frisst unsortierten Abfall, läuft rund um die Uhr und ist streng reguliert. Die Nachteile: Eine neue Anlage kostet deutlich über hundert Millionen, die Reststoffe brauchen sorgfältige Behandlung, und die Nachbarn sind selten begeistert.",
        v: { en: "Pros and cons", de: "Vor- und Nachteile" } },
      { en: "Does EEW use it? Absolutely. Grate firing is the core of its waste plants: seventeen waste to energy plants at seventeen sites, with around five million tonnes of capacity a year.",
        de: "Nutzt EEW das? Auf jeden Fall. Die Rostfeuerung ist der Kern der Abfallanlagen: siebzehn Abfallverbrennungsanlagen an siebzehn Standorten, mit rund fünf Millionen Tonnen Kapazität pro Jahr.",
        v: { en: "EEW verdict card", de: "EEW-Antwortkarte" } },
      { en: "And that was my final performance. You can now say de novo synthesis at a family dinner and survive the follow up question. Next stop: the fluidized bed.",
        de: "Und das war mein letzter Auftritt. Ihr könnt jetzt beim Familienessen De-novo-Synthese sagen und die Nachfrage überleben. Nächster Halt: die Wirbelschicht.",
        v: { en: "Outro: Resti becomes bottom ash", de: "Abspann: Resti wird zu Schlacke" } },
    ],
    quiz: [
      { q: { en: "What does the Industrial Emissions Directive require for the flue gas after the last injection of combustion air?", de: "Was verlangt die Industrieemissionsrichtlinie für das Rauchgas nach der letzten Verbrennungsluftzufuhr?" },
        o: [
          { en: "At least 650 °C for 5 seconds", de: "Mindestens 650 °C für 5 Sekunden" },
          { en: "At least 850 °C for 2 seconds", de: "Mindestens 850 °C für 2 Sekunden" },
          { en: "At least 1,200 °C for 0.5 seconds", de: "Mindestens 1.200 °C für 0,5 Sekunden" },
          { en: "Exactly 1,000 °C at all times", de: "Jederzeit genau 1.000 °C" } ],
        a: 1, e: { en: "Article 50 of Directive 2010/75/EU: at least 850 °C for at least two seconds, even under the most unfavourable conditions.", de: "Artikel 50 der Richtlinie 2010/75/EU: mindestens 850 °C für mindestens zwei Sekunden, auch unter den ungünstigsten Bedingungen." } },
      { q: { en: "Why does the residence time of two seconds matter, even if a thermocouple already reads 850 °C?", de: "Warum zählt die Verweilzeit von zwei Sekunden, auch wenn das Thermoelement schon 850 °C anzeigt?" },
        o: [
          { en: "Because the boiler needs time to warm up", de: "Weil der Kessel Zeit zum Aufwärmen braucht" },
          { en: "Because the ash has to cool down first", de: "Weil die Asche erst abkühlen muss" },
          { en: "Because every parcel of gas needs time to oxidise completely; half-burned fragments can later re-form into dioxins", de: "Weil jedes Gaspaket Zeit braucht, um vollständig zu oxidieren; halb verbrannte Bruchstücke können sich später zu Dioxinen neu bilden" },
          { en: "Because the turbine cannot handle faster gas", de: "Weil die Turbine schnelleres Gas nicht verträgt" } ],
        a: 2, e: { en: "A reading of 850 °C only says the gas touched that temperature. Complete oxidation to CO₂ and H₂O also takes time.", de: "850 °C auf der Anzeige heißt nur, dass das Gas diese Temperatur kurz erreicht hat. Die vollständige Oxidation zu CO₂ und H₂O braucht zusätzlich Zeit." } },
      { q: { en: "What are the three Ts of good combustion?", de: "Was sind die drei Ts einer guten Verbrennung?" },
        o: [
          { en: "Tonnage, turbine, tariff", de: "Tonnage, Turbine, Tarif" },
          { en: "Temperature, time, turbulence", de: "Temperatur, Zeit (time), Turbulenz" },
          { en: "Tar, toxins, thermocouple", de: "Teer, Toxine, Thermoelement" },
          { en: "Trommel, truck, tipping hall", de: "Trommelsieb, Truck, Tiefbunker" } ],
        a: 1, e: { en: "Hot enough, long enough, and mixed well enough that no cold pocket escapes.", de: "Heiß genug, lang genug und so gut gemischt, dass keine kalte Strähne entkommt." } },
      { q: { en: "In which temperature window can dioxins form again on fly ash while the flue gas cools?", de: "In welchem Temperaturfenster können sich Dioxine beim Abkühlen des Rauchgases auf der Flugasche neu bilden?" },
        o: [
          { en: "Below 50 °C", de: "Unter 50 °C" },
          { en: "200 to 400 °C", de: "200 bis 400 °C" },
          { en: "850 to 1,100 °C", de: "850 bis 1.100 °C" },
          { en: "Above 1,500 °C", de: "Über 1.500 °C" } ],
        a: 1, e: { en: "That is de novo synthesis. Above 850 °C formation is negligible, which is why fast cooling through 200–400 °C matters.", de: "Das ist die De-novo-Synthese. Über 850 °C ist die Bildung vernachlässigbar, deshalb zählt schnelles Abkühlen durch 200–400 °C." } },
      { q: { en: "When does the directive require 1,100 °C instead of 850 °C?", de: "Wann verlangt die Richtlinie 1.100 °C statt 850 °C?" },
        o: [
          { en: "For any plant larger than 100,000 tonnes a year", de: "Für jede Anlage über 100.000 Tonnen pro Jahr" },
          { en: "Whenever sewage sludge is burned", de: "Immer, wenn Klärschlamm verbrannt wird" },
          { en: "For hazardous waste with more than 1% halogenated organic substances, expressed as chlorine", de: "Für gefährliche Abfälle mit mehr als 1 % halogenierten organischen Stoffen, berechnet als Chlor" },
          { en: "During start-up only", de: "Nur beim Anfahren" } ],
        a: 2, e: { en: "More chlorine means more dioxin precursors, so the directive demands a bigger safety margin.", de: "Mehr Chlor bedeutet mehr Dioxin-Vorläufer, deshalb verlangt die Richtlinie eine größere Sicherheitsmarge." } },
    ],
  },
};

/* ---------- animated scenes: one SVG (960x540) plus HTML overlays per station ---------- */
let LANG = "en";
const L = (en, de) => (LANG === "de" ? de : en);
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const tx = (x, y, en, de, cls = "", anchor = "start") =>
  `<text x="${x}" y="${y}" class="${cls}" text-anchor="${anchor}">${esc(L(en, de))}</text>`;

/* Resti, the tour guide: a crumpled piece of residual waste */
function resti(x, y, s = 1, cls = "", ash = false) {
  const fill = ash ? "#838383" : "#00FF84";
  return `<g transform="translate(${x} ${y}) scale(${s})"><g class="${cls}">
    <path d="M-15-9 -5-16 9-13 16-3 12 12-1 16-13 11-17 1Z" fill="${fill}"/>
    <path d="M-5-16 -2-6 9-13M-2-6 -13 11M-2-6 12 12" fill="none" stroke="#161616" stroke-width=".8" opacity=".35"/>
    <g class="blink" style="transform-box:fill-box;transform-origin:center"><circle cx="-5" cy="-2" r="3.1" fill="#161616"/><circle cx="5" cy="-3" r="3.1" fill="#161616"/></g>
    <circle cx="-4" cy="-3" r="1" fill="#fff"/><circle cx="6" cy="-4" r="1" fill="#fff"/>
    <path d="M-5 5q5 5 10 0" fill="none" stroke="#161616" stroke-width="1.8" stroke-linecap="round"/>
  </g></g>`;
}
const flame = (x, y, s, c = "") =>
  `<g transform="translate(${x} ${y}) scale(${s})"><path class="fh flick ${c}" d="M0 0C-12-12-7-26 0-44 3-30 14-20 0 0Z"/><path class="fw flick ${c}" d="M0 0C-5-6-3-13 0-22 2-14 6-9 0 0Z" opacity=".9"/></g>`;
const arrow = (d, cls = "ln") => `<path class="${cls}" d="${d}" marker-end="url(#ah)"/>`;
const DEFS = `<defs>
  <marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M1 1 9 5 1 9" fill="none" stroke="context-stroke" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></marker>
</defs>`;

/* where are we on the line: four stage segments, current one lit */
function locator(stage, b) {
  const xs = [150, 330, 510, 690, 870];
  const col = ["#C9DEF5", "#FBE0C4", "#DCCDEF", "#C4EBD3"];
  const nm = [["Pre-treatment", "Vorbehandlung"], ["Conversion", "Umwandlung"], ["Energy recovery", "Energienutzung"], ["Emissions & residues", "Emissionen & Reststoffe"]];
  let g = `<g data-b="${b}">`;
  for (let i = 0; i < 4; i++) {
    const on = i === stage - 1;
    g += `<line x1="${xs[i] - 76}" y1="420" x2="${xs[i] + 76}" y2="420" stroke="${col[i]}" stroke-width="${on ? 12 : 6}" stroke-linecap="round" opacity="${on ? 1 : 0.4}"/>`;
    g += `<text x="${xs[i]}" y="458" text-anchor="middle" class="${on ? "h" : "m"}">${i + 1}  ${esc(L(nm[i][0], nm[i][1]))}</text>`;
  }
  const cx = xs[stage - 1];
  g += `<circle cx="${cx}" cy="420" r="22" fill="none" stroke="#00FF84" stroke-width="2" class="pulse"/>`;
  g += resti(cx, 392, 1.25, "bob");
  return g + `</g>`;
}

const tiles = (b, arr) =>
  `<div class="ov" data-b="${b}"><div class="tiles">${arr.map((t) => `<div class="tile"><b>${t[0]}<small>${t[1]}</small></b><span>${esc(t[2])}</span></div>`).join("")}</div></div>`;
const proscons = (b, pro, con) =>
  `<div class="ov" data-b="${b}"><div class="pc"><div class="pro"><h6><i>+</i>${L("Upside", "Vorteile")}</h6><ul>${pro.map((p) => `<li>${esc(p)}</li>`).join("")}</ul></div><div class="con"><h6><i>−</i>${L("Downside", "Nachteile")}</h6><ul>${con.map((p) => `<li>${esc(p)}</li>`).join("")}</ul></div></div></div>`;
const verdict = (b, ans, txt, trl) =>
  `<div class="ov" data-b="${b}">${trl ? `<div class="fxs"><span class="fx ghost">TRL ${trl}</span><span class="fx ghost">${L("fully commercial", "voll kommerziell")}</span></div>` : ""}<div class="verdict"><q>${L("Does EEW use it?", "Nutzt EEW das?")}</q><strong>${esc(ans)}</strong><span>${esc(txt)}</span></div></div>`;
const trlRow = (name, lo, hi) =>
  `<div class="trlrow"><span>${esc(name)}</span><div class="trl">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => `<i class="${n >= lo && n <= hi ? "f" : ""}" style="${n < lo ? "background:#838383" : ""}">${n}</i>`).join("")}</div></div>`;

const SCENES = {
  /* ================= STATION 0 ================= */
  0: () => ({
    svg: `${DEFS}
    <g data-b="0">${resti(790, 280, 5.2, "bob")}</g>
    <g data-b="1">${resti(800, 150, 3, "bob")}</g>
    <g data-b="2-6">
      <line class="ln dim" x1="20" y1="430" x2="940" y2="430"/>
      <g data-z="z1">
        <rect x="34" y="398" width="44" height="24" rx="2" class="ln"/><path class="ln" d="M78 406h14l8 8v8H78z"/><circle cx="48" cy="425" r="5" class="fw"/><circle cx="90" cy="425" r="5" class="fw"/>
        <path class="ln dim" d="M112 430V250h150v52"/>
        <path class="ln" d="M128 344v80h112v-80"/>
        <path class="fg" d="M130 422v-38q20-22 40-8 22-26 44-6 14-10 24 2v50z"/>
        <line class="ln" x1="118" y1="268" x2="256" y2="268"/>
        <g class="craneA"><rect x="-9" y="262" width="18" height="8" class="fw"/><line class="ln" x1="0" y1="270" x2="0" y2="312"/><path class="ln" d="M-9 324l9-12 9 12"/><g data-b="3">${resti(0, 332, 0.6)}</g></g>
        ${tx(184, 242, "Crane", "Kran", "m", "middle")}${tx(184, 448, "Bunker", "Bunker", "m", "middle")}
        <circle cx="52" cy="492" r="13" class="fm"/><text x="52" y="497" text-anchor="middle" class="h" style="fill:#161616">1</text>${tx(72, 497, "Pre-treatment", "Vorbehandlung", "h")}
      </g>
      <g data-z="z2">
        <path class="ln" d="M250 302h36l-6 26M286 348V250l36-45v-50h64v50l40 45v180"/>
        <path class="ln" d="M286 358l126 50" stroke-width="4"/><path class="ln dim" d="M300 364v10M322 372v10M344 381v10M366 390v10M388 399v10"/>
        <path class="fg" d="M288 352l40 2 46 22 36 30-122-48z"/>
        ${flame(318, 352, 0.9)}${flame(342, 362, 1.15, "b")}${flame(368, 374, 0.95, "c")}
        <path class="ln mt flow" d="M310 428v-36M345 428v-22M380 428v-10"/>
        <g data-b="4">${resti(300, 340, 0.6, "bob")}</g>
        ${tx(356, 448, "Grate, more than 850 °C", "Rost, über 850 °C", "m", "middle")}
        <circle cx="280" cy="492" r="13" class="fm"/><text x="280" y="497" text-anchor="middle" class="h" style="fill:#161616">2</text>${tx(300, 497, "Conversion", "Umwandlung", "h")}
      </g>
      <g data-z="z3">
        <path class="ln" d="M386 155v-25h164v25M440 150h110v250H440z"/>
        <path class="ln" d="M456 180h78v24h-78v24h78v24h-78v24h78v24h-78v24h78v24h-78" stroke-width="1.6" opacity=".8"/>
        <path class="ln flow slow" d="M534 172v-88h62" style="stroke:#fff"/>
        <path class="ln" d="M600 62l52 14v24l-52 14z"/><line class="ln" x1="652" y1="88" x2="676" y2="88"/><circle cx="694" cy="88" r="18" class="ln"/><text x="694" y="93" text-anchor="middle" class="h">G</text>
        <path class="fm" d="M744 70l-12 20h9l-5 16 16-22h-9l6-14z"/>${tx(762, 93, "Electricity", "Strom", "")}
        <path class="ln" d="M626 114v22h118"/><path class="ln" d="M752 128c6 6-6 10 0 16M764 128c6 6-6 10 0 16" stroke-width="1.6"/>${tx(778, 141, "District heat, steam", "Fernwärme, Dampf", "")}
        ${tx(495, 420, "Boiler", "Kessel", "m", "middle")}${tx(626, 52, "Turbine", "Turbine", "m", "middle")}
        <circle cx="452" cy="492" r="13" class="fm"/><text x="452" y="497" text-anchor="middle" class="h" style="fill:#161616">3</text>${tx(472, 497, "Energy recovery", "Energienutzung", "h")}
      </g>
      <path class="ln mt flow" d="M354 330V140h140" data-z="z2"/>
      <path class="ln mt flow" d="M495 140v252h85" data-z="z3"/>
      <g data-z="z4">
        <path class="ln" d="M580 250h60v110l-30 34-30-34z"/><path class="ln dim" d="M596 270l28 0M592 290h36M596 310h28" stroke-dasharray="2 5"/>
        <path class="ln mt flow" d="M640 394h50"/>
        ${arrow("M664 356v30", "ln")}
        ${tx(664, 346, "Lime + carbon", "Kalk + Aktivkohle", "m", "middle")}
        <path class="ln" d="M690 262h100v112l-16 22h-68l-16-22z"/><path class="ln dim" d="M708 276v84M724 276v84M740 276v84M756 276v84M772 276v84" stroke-width="5" opacity=".7"/>
        <path class="ln mt flow" d="M790 398h60"/><circle cx="820" cy="398" r="11" class="fd ln"/><path class="ln spin" d="M820 389v18M811 398h18"/>
        <path class="ln" d="M850 430V112h34v318"/>
        <circle cx="867" cy="96" r="9" class="fw rise" opacity=".7"/><circle cx="874" cy="100" r="6" class="fw rise" style="animation-delay:-1s"/><circle cx="860" cy="100" r="7" class="fw rise" style="animation-delay:-2s"/>
        ${tx(610, 240, "Spray dryer", "Sprühabsorber", "m", "middle")}${tx(740, 252, "Fabric filter", "Gewebefilter", "m", "middle")}
        <g data-b="6">${tx(940, 40, "H₂O, CO₂, N₂", "H₂O, CO₂, N₂", "h mint", "end")}</g>
        <circle cx="688" cy="492" r="13" class="fm"/><text x="688" y="497" text-anchor="middle" class="h" style="fill:#161616">4</text>${tx(708, 497, "Emissions & residues", "Emissionen & Reststoffe", "h")}
      </g>
      <g data-z="z5" data-b="6">
        <path class="ln flow slow" d="M422 432v22h74" style="stroke:#fff"/><path class="fgrey" d="M500 466l18-20 22 20z"/>${tx(548, 460, "Bottom ash: metals, aggregate", "Schlacke: Metalle, Baustoff", "m")}
        <path class="ln flow slow" d="M740 398v56h30" style="stroke:#fff"/><rect x="774" y="444" width="18" height="22" class="fgrey"/>${tx(800, 460, "Fly ash: locked away", "Flugasche: eingeschlossen", "m")}
      </g>
    </g>`,
    html: `
    <div class="ov" data-b="0"><h4>${L("Welcome aboard", "Willkommen an Bord")}</h4><h5>${L("The Waste-to-Energy line, from tipping hall to stack", "Die Waste-to-Energy-Linie, von der Anlieferung bis zum Kamin")}</h5><p>${L("Your guide: Resti, a greasy pizza box. Too oily for paper recycling, so: residual waste.", "Euer Reiseleiter: Resti, ein fettiger Pizzakarton. Zu ölig fürs Papierrecycling, also: Restabfall.")}</p></div>
    <div class="ov" data-b="1"><div class="k">≈ 550 kWh<small>${L("per tonne of residual waste", "pro Tonne Restabfall")}</small></div><p>${L("About two months of electricity for a household.", "Etwa zwei Monate Strom für einen Haushalt.")}</p><span class="fx">${L("waste", "Abfall")} + O₂ → CO₂ + H₂O + ${L("heat", "Wärme")}</span></div>
    <div class="ov tl" data-b="4" style="padding-top:3cqw;padding-left:3cqw"><p>${L("Side lines branch off here", "Hier zweigen die Nebenlinien ab")}</p><div class="fxs"><span class="fx ghost">${L("Fluidized bed", "Wirbelschicht")}</span><span class="fx ghost">${L("Gasification", "Vergasung")}</span><span class="fx ghost">${L("Pyrolysis", "Pyrolyse")}</span><span class="fx ghost">${L("Biological routes", "Biologische Routen")}</span></div></div>
    <div class="ov" data-b="7" style="gap:1.3cqw"><h5>Technology Readiness Level</h5><div class="trlcap"><span>${L("1 idea on a napkin", "1 Idee auf der Serviette")}</span><span>${L("9 commercial operation", "9 kommerzieller Betrieb")}</span></div>
      ${trlRow(L("Grate incineration", "Rostfeuerung"), 9, 9)}${trlRow(L("Anaerobic digestion", "Vergärung"), 9, 9)}${trlRow(L("Plasma gasification", "Plasmavergasung"), 7, 8)}${trlRow(L("Waste gasification", "Abfallvergasung"), 5, 8)}${trlRow(L("Waste pyrolysis", "Abfallpyrolyse"), 4, 7)}</div>
    ${verdict(8, L("The main line is home turf", "Die Hauptlinie ist Heimspiel"), L("17 sites with 21 plants (17 waste-to-energy plants and 4 sewage sludge plants) and around 5 million tonnes of waste capacity a year, according to EEW’s public figures.", "17 Standorte mit 21 Anlagen (17 Abfallverbrennungsanlagen und 4 Klärschlammverbrennungsanlagen) und rund 5 Millionen Tonnen Abfallkapazität pro Jahr, laut öffentlichen EEW-Angaben."))}
    <div class="ov" data-b="9"><h4>${L("Next stop: the tipping hall", "Nächster Halt: die Anlieferung")}</h4><p>${L("Please mind the gap between the truck and the bunker.", "Bitte achten Sie auf die Lücke zwischen Lastwagen und Bunkerkante.")}</p></div>
    <svg class="scene" viewBox="0 0 960 540" data-b="9" aria-hidden="true">${resti(780, 300, 4, "bob")}</svg>`,
    focus: { 3: ["z1"], 4: ["z2"], 5: ["z3"], 6: ["z4", "z5"] },
  }),

  /* ================= STATION 1 ================= */
  1: () => ({
    svg: `${DEFS}
    ${locator(1, "0")}
    <g data-b="1">
      <path class="ln dim" d="M60 480V96h840v384"/>
      <line class="ln" x1="60" y1="250" x2="300" y2="250"/>
      <g transform="translate(128 250)"><path class="ln" d="M0-22v-22l12-14h24v36zM0-22h152"/><g transform="rotate(24 152 -24)"><rect x="42" y="-60" width="110" height="36" rx="3" class="fd ln"/></g><circle cx="22" cy="-11" r="11" class="fw"/><circle cx="122" cy="-11" r="11" class="fw"/></g>
      <rect x="286" y="212" width="12" height="9" class="fgrey fallA"/><rect x="292" y="204" width="9" height="9" class="fw fallA" style="animation-delay:-.5s"/><rect x="282" y="218" width="10" height="7" class="fgrey fallA" style="animation-delay:-1s"/>
      <path class="ln" d="M300 250v228h460V250"/>
      <path class="fg" d="M302 476v-96q78-50 168-10 90-70 180-20 70-30 108 10v116z"/>
      <path d="M340 430h14v8h-14zM420 404h10v10h-10zM520 420h16v7h-16zM610 396h10v10h-10zM690 430h14v8h-14zM470 450h10v8h-10z" fill="#fff" opacity=".18"/>
      <line class="ln" x1="280" y1="140" x2="884" y2="140"/>
      <g class="craneB"><rect x="-16" y="132" width="32" height="12" class="fw"/><g class="grabB"><line class="ln" x1="0" y1="144" x2="0" y2="196"/><path class="ln" d="M-16 222l16-26 16 26" stroke-width="3"/>${resti(0, 232, 0.9)}</g></g>
      <path class="ln" d="M780 250h104l-22 62h-60z"/><path class="ln" d="M802 312v84M862 312v84"/>
      ${arrow("M832 330v60", "ln mt")}
      ${tx(180, 284, "Tipping floor", "Kippstelle", "h", "middle")}
      ${tx(530, 506, "Bunker: about 15,000 m³ at EEW Delfzijl", "Bunker: rund 15.000 m³ bei EEW Delfzijl", "h", "middle")}
      ${tx(580, 124, "Crane: grab, drop, stir", "Kran: greifen, heben, rühren", "h", "middle")}
      ${tx(832, 420, "To the furnace", "Zur Feuerung", "m", "middle")}
    </g>
    <g data-b="2">
      ${arrow("M120 270h170", "ln")}${tx(120, 252, "Mixed waste", "Gemischter Abfall", "h")}
      <rect x="300" y="200" width="250" height="140" rx="8" class="fd ln"/>
      ${tx(425, 262, "MBT", "MBA", "big", "middle")}${tx(425, 290, "mechanical-biological treatment", "mechanisch-biologische Behandlung", "m", "middle")}
      <g class="spin slow"><path class="ln mt" d="M425 302a8 8 0 1 1-8 8"/></g>
      ${arrow("M550 228q60-20 120-76", "ln")}${arrow("M550 270h130", "ln mt")}${arrow("M550 312q60 20 120 76", "ln")}
      ${tx(690, 146, "Recyclables, metals", "Wertstoffe, Metalle", "h")}
      ${tx(690, 266, "RDF", "EBS (RDF)", "big mint")}${tx(690, 290, "SRF if it meets the European standard", "SRF, wenn die europäische Norm erfüllt ist", "m")}
      ${tx(690, 402, "Stabilised organics", "Stabilisierte Organik", "h")}
    </g>
    <g data-b="3">
      <line class="ln" x1="40" y1="372" x2="920" y2="372" stroke-width="4"/><path class="ln dim flow" d="M40 384h880"/>
      <g class="beltA"><rect x="0" y="352" width="18" height="14" class="fgrey"/><rect x="60" y="356" width="12" height="10" class="fw"/><circle cx="120" cy="360" r="7" class="fm"/><rect x="170" y="354" width="16" height="12" class="fgrey"/><rect x="230" y="357" width="10" height="9" class="fw"/></g>
      <path class="ln" d="M110 372v-90h130v90"/><g class="spin"><circle cx="150" cy="322" r="24" class="ln"/><path class="ln" d="M150 292v60M120 322h60M129 301l42 42M171 301l-42 42"/></g><g class="spin" style="animation-direction:reverse"><circle cx="202" cy="322" r="24" class="ln"/><path class="ln" d="M202 292v60M172 322h60M181 301l42 42M223 301l-42 42"/></g>
      ${tx(175, 262, "1  Bag splitter, shredder", "1  Sackaufreißer, Zerkleinerer", "h", "middle")}
      <g transform="rotate(-5 470 320)"><rect x="350" y="280" width="240" height="72" rx="36" class="ln"/><g class="trom"><path class="ln dim" d="M380 284v64M410 281v70M440 280v72M470 280v72M500 280v72M530 281v70M560 284v64" stroke-dasharray="3 9"/></g></g>
      <circle cx="420" cy="400" r="4" class="fgrey fallB"/><circle cx="470" cy="398" r="3" class="fw fallB" style="animation-delay:-.4s"/><circle cx="520" cy="396" r="4" class="fgrey fallB" style="animation-delay:-.9s"/>
      ${tx(470, 262, "2  Trommel: sorts by size", "2  Trommelsieb: sortiert nach Größe", "h", "middle")}${tx(470, 470, "Fines fall through", "Feines fällt durch", "m", "middle")}
      <rect x="690" y="262" width="130" height="34" class="fw"/><text x="722" y="285" class="h" style="fill:#161616">N</text><text x="776" y="285" class="h" style="fill:#161616">S</text>
      <rect x="720" y="340" width="14" height="10" class="fgrey liftA"/><rect x="760" y="340" width="10" height="10" class="fgrey liftA" style="animation-delay:-.7s"/><rect x="790" y="340" width="12" height="8" class="fgrey liftA" style="animation-delay:-1.3s"/>
      ${tx(755, 244, "3  Magnet: iron and steel", "3  Magnet: Eisen und Stahl", "h", "middle")}
    </g>
    <g data-b="4">
      <path class="ln" d="M110 300h430M110 344h430" stroke-width="3"/><circle cx="110" cy="322" r="22" class="ln"/><circle cx="540" cy="322" r="44" class="ln"/>
      <g class="spin"><path class="fm" d="M540 322l0-34a34 34 0 0 1 29 17z"/><path class="fw" d="M540 322l29-17a34 34 0 0 1 0 34z"/><path class="fm" d="M540 322l29 17a34 34 0 0 1-29 17z"/><path class="fw" d="M540 322l0 34a34 34 0 0 1-29-17z"/><path class="fm" d="M540 322l-29 17a34 34 0 0 1 0-34z"/><path class="fw" d="M540 322l-29-17a34 34 0 0 1 29-17z"/></g>
      <path class="ln mt pulse" d="M500 262q40-34 80 0M488 242q52-48 104 0" opacity=".8"/>
      <g class="canP"><rect x="-9" y="-14" width="18" height="26" rx="4" class="fm"/><path d="M-9-6h18" stroke="#161616" stroke-width="2"/></g>
      <g class="peelP"><path d="M-10 4q4-16 10-16 6 0 10 16-6-6-10-6-4 0-10 6z" fill="#FBE0C4"/></g>
      <g class="stoneP"><path d="M-8 6-6-6 4-8 9 0 6 7Z" class="fgrey"/></g>
      <path class="ln" d="M584 404v68h104v-68M724 404v68h140v-68"/><path class="ln dim" d="M706 404l-22-66"/>
      ${tx(636, 498, "Inert material", "Inertes", "h", "middle")}${tx(794, 498, "Aluminium, copper", "Aluminium, Kupfer", "h mint", "middle")}${tx(300, 276, "Conveyor belt", "Förderband", "m", "middle")}
      ${tx(540, 222, "Magnetic rotor, alternating poles", "Magnetrotor, wechselnde Pole", "m", "middle")}
    </g>
    <g data-b="5">
      <path class="ln" d="M400 470V330l40-40-40-40V140h90v110l40 40-40 40v140"/>
      <path class="ln mt flow" d="M425 468V340l40-50-40-50V150M462 468V340l40-50-40-50V150"/>
      ${tx(445, 500, "Air", "Luft", "h mint", "middle")}
      <rect x="420" y="300" width="12" height="4" class="fw riseB"/><rect x="456" y="320" width="10" height="4" class="fw riseB" style="animation-delay:-1s"/><rect x="440" y="340" width="14" height="4" class="fw riseB" style="animation-delay:-2s"/>
      <g transform="translate(445 330)"><path d="M-6 0-2-7 6-4 5 5Z" class="fgrey sinkB"/></g><g transform="translate(470 330)"><path d="M-6 0-2-7 6-4 5 5Z" class="fgrey sinkB" style="animation-delay:-1.1s"/></g>
      ${arrow("M490 150h170", "ln")}${tx(500, 132, "Light: paper, film", "Leicht: Papier, Folie", "h")}
      <rect x="670" y="118" width="120" height="64" rx="8" class="fd ln"/>${tx(730, 156, "Pelletiser", "Pelletierer", "h", "middle")}
      ${arrow("M730 182v60", "ln mt")}
      <g class="fm" transform="translate(44 0)"><rect x="640" y="286" width="26" height="12" rx="6"/><rect x="672" y="286" width="26" height="12" rx="6"/><rect x="704" y="286" width="26" height="12" rx="6"/><rect x="656" y="270" width="26" height="12" rx="6"/><rect x="688" y="270" width="26" height="12" rx="6"/><rect x="672" y="254" width="26" height="12" rx="6"/></g>
      ${tx(730, 326, "RDF pellets", "EBS-Pellets", "big mint", "middle")}
      ${tx(384, 200, "Air classifier", "Windsichter", "h", "end")}
      ${tx(560, 470, "Heavy: stones, glass", "Schwer: Steine, Glas", "h")}
      ${arrow("M400 400H250", "ln")}${tx(240, 388, "Fine organic fraction", "Feine Organikfraktion", "h", "end")}${tx(240, 412, "composting, bio-drying, digester", "Kompostierung, Trocknung, Fermenter", "m", "end")}
    </g>`,
    html: `
    <div class="ov tl" data-b="0"><h4>${L("Tipping hall & pre‑treatment", "Anlieferung & Vorbehandlung")}</h4><h5>${L("Stop 1, at the start of the line", "Station 1, am Anfang der Linie")}</h5></div>
    <div class="ov tl" data-b="2" style="padding-top:3.5cqw"><h5>${L("Some plants treat the waste first", "Manche Anlagen behandeln den Abfall vorher")}</h5></div>
    <div class="ov tl" data-b="3" style="padding-top:3.5cqw"><h5>${L("A long chain of machines", "Eine lange Kette von Maschinen")}</h5></div>
    <div class="ov tl" data-b="4" style="padding-top:3.5cqw"><h5>${L("Eddy current separator", "Wirbelstromabscheider")}</h5><div class="fxs"><span class="fx">ε = −dΦ/dt</span><span class="fx ghost">${L("Lenz’s law", "Lenzsche Regel")}</span></div></div>
    ${tiles(6, [["80–100", "kWh/t", L("energy demand of pre-treatment", "Energiebedarf der Vorbehandlung")], ["> 50", "%", L("less volume afterwards", "weniger Volumen danach")], ["10–25", "MJ/kg", L("heating value of RDF", "Heizwert von EBS")], ["10–30", "%", L("ash; moisture 15–26%", "Asche; Feuchte 15–26 %")]])}
    ${proscons(7, [L("Metals recovered before the fire", "Metalle vor dem Feuer zurückgewonnen"), L("Less organic waste and methane in landfills", "Weniger Organik und Methan auf Deponien"), L("Uniform fuel for cement kilns and power plants", "Gleichmäßiger Brennstoff für Zement- und Kraftwerke")], [L("Capital and energy intensive", "Kapital- und energieintensiv"), L("Fuel quality swings between 10 and 25 MJ/kg", "Brennstoffqualität schwankt zwischen 10 und 25 MJ/kg"), L("High ash content compared with coal", "Hoher Aschegehalt im Vergleich zu Kohle")])}
    ${verdict(8, L("Just getting started", "Fängt gerade an"), L("Classically: mixing in the bunker, plus RDF from others. Since spring 2026: first own pre-sorting facility in trial operation at Delfzijl, separating plastics.", "Klassisch: Mischen im Bunker, dazu EBS von anderen. Seit Frühjahr 2026: erste eigene Vorsortieranlage im Probebetrieb in Delfzijl, sie trennt Kunststoffe ab."), 9)}
    <div class="ov" data-b="9"><h4>${L("Next stop: the furnace", "Nächster Halt: die Feuerung")}</h4><p>${L("Hold on to something. It’s 850 °C in there.", "Bitte festhalten. Da drin hat es 850 °C.")}</p></div>
    <svg class="scene" viewBox="0 0 960 540" data-b="9" aria-hidden="true">${resti(780, 300, 4, "bob")}${flame(700, 420, 1.6)}${flame(760, 440, 2, "b")}${flame(830, 425, 1.5, "c")}</svg>`,
    focus: {},
  }),

  /* ================= STATION 2 ================= */
  2: () => ({
    svg: `${DEFS}
    ${locator(2, "0")}
    <g data-b="1-3">
      <path class="ln" d="M96 60h130l-30 70h-70z"/><path class="ln" d="M126 130v84M196 130v70"/>
      <g class="ramA"><rect x="40" y="214" width="84" height="26" class="fw"/></g><path class="ln dim" d="M30 242h186"/>
      <path class="ln" d="M196 200L380 130V34M560 34v96l94 80v160"/>
      <path class="fg" d="M130 214V150h64v52l28 14 60 6 70 22 80 30 100 44 90 30v10l-62 0 0-18-62 0 0-18-62 0 0-18-62 0 0-18-62 0 0-18-62 0 0-18-62 0z"/>
      <path class="ln" d="M214 244l62 0 0 18 62 0 0 18 62 0 0 18 62 0 0 18 62 0 0 18 62 0 0 18 68 0" stroke-width="4"/>
      <path d="M150 170h14v8h-14zM240 226h12v7h-12zM310 250h10v8h-10z" fill="#fff" opacity=".2"/>
      <g data-z="fl">${flame(360, 262, 1.5)}${flame(410, 276, 2.1, "b")}${flame(462, 296, 2.4, "c")}${flame(516, 316, 1.8)}${flame(566, 338, 1.1, "b")}</g>
      <path class="ln dim" d="M230 300l40 60h20l40-60M350 334l40 46h20l40-46M470 368l40 36h20l40-36"/>
      <path class="ln mt flow" d="M280 420v-112M400 430v-98M520 440v-84"/>
      <path class="ln" d="M654 370v60h60"/><path class="fgrey" d="M660 428l14-18 12 8 14-12 12 22z"/>
      <g data-b="1">${resti(160, 110, 1.1, "dropA")}
        ${tx(160, 46, "Feed hopper", "Aufgabetrichter", "h", "middle")}${tx(76, 264, "Ram", "Stößel", "h", "middle")}
        ${tx(60, 336, "Moving grate", "Bewegter Rost", "h")}<path class="ln dim" d="M150 322l112-56"/>
        ${tx(400, 462, "Primary air from below", "Primärluft von unten", "h mint", "middle")}${tx(720, 456, "Bottom ash", "Schlacke", "m")}
      </g>
      <g data-b="2">${resti(250, 204, 1, "bob")}
        <path class="ln dim" d="M230 480h120M350 480h170M520 480h134" stroke-dasharray="1 0"/><path class="ln" d="M230 472v16M350 472v16M520 472v16M654 472v16"/>
        ${tx(290, 508, "1  Drying", "1  Trocknung", "h", "middle")}${tx(435, 508, "2  Devolatilisation", "2  Entgasung", "h mint", "middle")}${tx(587, 508, "3  Burnout", "3  Ausbrand", "h", "middle")}
        ${tx(435, 528, "600–850 °C, about 70% of the air needed", "600–850 °C, etwa 70 % der nötigen Luft", "m", "middle")}
      </g>
      <g data-b="3">
        ${arrow("M320 96h52", "ln mt")}${arrow("M620 96h-52", "ln mt")}
        <path class="ln mt flow" d="M384 96q50 6 60 40M556 96q-50 6-60 40"/>
        <g class="spin slow"><path class="ln" d="M470 60a26 26 0 1 1-26 26" opacity=".7"/><path class="ln" d="M470 112a26 26 0 0 1 26-26" opacity=".4"/></g>
        ${tx(312, 86, "Secondary air", "Sekundärluft", "h mint", "end")}
        ${tx(470, 190, "850–1,200 °C", "850–1.200 °C", "big", "middle")}
      </g>
    </g>
    <g data-b="4">
      <path class="ln" d="M150 180v260h690"/>
      <path class="ln dim" d="M150 425h690M150 355h690M150 285h690M150 215h690" stroke-dasharray="2 8" stroke-width="1.2"/>
      ${tx(138, 429, "×1", "×1", "m", "end")}${tx(138, 359, "×10", "×10", "m", "end")}${tx(138, 289, "×100", "×100", "m", "end")}${tx(138, 219, "×1,000", "×1.000", "m", "end")}
      <path class="ln dim" d="M320 440v8M575 440v8M830 440v8"/>
      ${tx(150, 472, "600 °C", "600 °C", "m", "middle")}${tx(320, 472, "700 °C", "700 °C", "h", "middle")}${tx(575, 472, "850 °C", "850 °C", "h mint", "middle")}${tx(830, 472, "1,000 °C", "1.000 °C", "m", "middle")}
      ${tx(160, 170, "Reaction rate k, log scale, relative to 600 °C", "Reaktionsgeschwindigkeit k, logarithmisch, relativ zu 600 °C", "m")}
      <path class="ln mt" d="M150 425Q420 300 830 175" stroke-width="4"/>
      <path class="ln dim" d="M320 440V352M575 440V258" stroke-dasharray="4 6"/>
      <circle cx="320" cy="352" r="8" class="fw"/><circle cx="575" cy="258" r="10" class="fm pulse"/>
      <path class="ln" d="M610 352v-94M602 352h16M602 258h16"/>
      ${tx(630, 300, "×10 to ×100", "×10 bis ×100", "big")}${tx(630, 324, "faster destruction", "schnellere Zerstörung", "m")}
    </g>
    <g data-b="5" transform="translate(0 22)">
      <circle cx="200" cy="270" r="92" class="fd ln"/><circle cx="480" cy="270" r="92" class="fd ln"/><circle cx="760" cy="270" r="92" class="fd ln"/>
      <path class="ln" d="M192 220v62a16 16 0 1 0 16 0v-62a8 8 0 0 0-16 0z"/><circle cx="200" cy="296" r="9" class="fh"/><path d="M200 290v-52" stroke="#FBE0C4" stroke-width="5" stroke-linecap="round"/>
      <circle cx="480" cy="262" r="38" class="ln"/><path class="ln" d="M472 216h16M480 216v8"/><g class="spin slow" style="transform-origin:480px 262px;transform-box:view-box"><path class="ln mt" d="M480 262v-28" stroke-width="3"/></g>
      <g class="spin slow"><path class="ln mt" d="M760 232a30 30 0 1 1-30 30M760 250a14 14 0 1 0 14 14"/></g>
      ${tx(200, 396, "Temperature", "Temperatur", "big", "middle")}${tx(200, 422, "at least 850 °C", "mindestens 850 °C", "h mint", "middle")}
      ${tx(480, 396, "Time", "Zeit", "big", "middle")}${tx(480, 422, "at least 2 seconds", "mindestens 2 Sekunden", "h mint", "middle")}
      ${tx(760, 396, "Turbulence", "Turbulenz", "big", "middle")}${tx(760, 422, "no cold pockets", "keine kalten Strähnen", "h mint", "middle")}
    </g>
    <g data-b="6" transform="translate(0 34)">
      <g transform="translate(150 150)">
        <path class="ln" d="M0-30l26 15v30l-26 15-26-15v-30zM104-30l26 15v30l-26 15-26-15v-30z"/>
        <path class="ln" d="M26-15l18-8M60-23l18 8M26 15l18 8M60 23l18-8"/>
        <text x="52" y="-17" text-anchor="middle" class="h">O</text><text x="52" y="31" text-anchor="middle" class="h">O</text>
        <path class="ln mt" d="M-26-15l-16-9M-26 15l-16 9M130-15l16-9M130 15l16 9"/>
        <text x="-54" y="-22" text-anchor="middle" class="h mint">Cl</text><text x="-54" y="34" text-anchor="middle" class="h mint">Cl</text><text x="158" y="-22" text-anchor="middle" class="h mint">Cl</text><text x="158" y="34" text-anchor="middle" class="h mint">Cl</text>
      </g>
      ${tx(202, 230, "A dioxin (2,3,7,8-TCDD)", "Ein Dioxin (2,3,7,8-TCDD)", "m", "middle")}
      ${tx(420, 120, "De novo synthesis needs", "Die De-novo-Synthese braucht", "h")}
      <g class="h"><rect x="420" y="136" width="84" height="34" rx="6" class="fd ln"/>${tx(462, 158, "Soot", "Ruß", "h", "middle")}<rect x="514" y="136" width="64" height="34" rx="6" class="fd ln"/>${tx(546, 158, "Cl", "Cl", "h", "middle")}<rect x="588" y="136" width="64" height="34" rx="6" class="fd ln"/>${tx(620, 158, "O₂", "O₂", "h", "middle")}<rect x="662" y="136" width="170" height="34" rx="6" class="fd ln"/>${tx(747, 158, "Cu as catalyst", "Cu als Katalysator", "h", "middle")}</g>
      <rect x="100" y="282" width="420" height="46" class="fh"/><rect x="520" y="282" width="190" height="46" class="fc"/><rect x="710" y="282" width="150" height="46" class="fg"/>
      <text x="116" y="311" class="h" style="fill:#161616">850 °C</text>${tx(615, 311, "200–400 °C", "200–400 °C", "h", "middle")}<text x="844" y="311" class="h" text-anchor="end">150 °C</text>
      ${tx(615, 268, "Danger zone", "Gefahrenzone", "h", "middle")}
      <circle r="9" class="fw parcelA" cx="0" cy="305"/>
      ${tx(100, 356, "Flue gas cools down on its way through the boiler", "Das Rauchgas kühlt auf dem Weg durch den Kessel ab", "m")}
      <circle cx="118" cy="436" r="16" class="fm"/><text x="118" y="442" text-anchor="middle" class="h" style="fill:#161616">1</text>${tx(144, 442, "Burn well: three Ts", "Sauber verbrennen: drei Ts", "h")}
      <circle cx="388" cy="436" r="16" class="fm"/><text x="388" y="442" text-anchor="middle" class="h" style="fill:#161616">2</text>${tx(414, 442, "Cool quickly", "Schnell kühlen", "h")}
      <circle cx="610" cy="436" r="16" class="fm"/><text x="610" y="442" text-anchor="middle" class="h" style="fill:#161616">3</text>${tx(636, 442, "Activated carbon", "Aktivkohle", "h")}
    </g>
    <g data-b="10">${resti(770, 290, 4, "bob", true)}<circle cx="770" cy="290" r="96" class="ln dim" stroke-dasharray="3 9"/></g>`,
    html: `
    <div class="ov tl" data-b="0"><h4>${L("Furnace I: the grate", "Feuerung I: der Rost")}</h4><h5>${L("Stop 2, the heart of the plant", "Station 2, das Herz der Anlage")}</h5><div class="fxs"><span class="fx">TRL 9</span></div></div>
    <div class="ov right" data-b="3" style="justify-content:flex-end;padding:3cqw;gap:.9cqw"><span class="fx">C + O₂ → CO₂</span><span class="fx">2 H₂ + O₂ → 2 H₂O</span><span class="fx ghost">S + O₂ → SO₂</span><span class="fx ghost">Cl → HCl</span><span class="fx ghost">N₂ + O₂ → 2 NO</span></div>
    <div class="ov tl" data-b="4" style="padding:3cqw 3.5cqw;gap:1.2cqw"><h5>${L("Why 850 °C?", "Warum 850 °C?")}</h5><div class="fxs"><span class="fx">k = A · e<sup>−E<sub>a</sub>/RT</sup></span><span class="fx ghost">Arrhenius</span></div></div>
    <div class="ov tl" data-b="5" style="padding:3.5cqw"><h5>${L("The three Ts", "Die drei Ts")}</h5></div>
    <div class="ov tl right" data-b="5" style="padding:3cqw;gap:1cqw"><div class="fxs" style="flex-direction:column;align-items:flex-end"><span class="fx ghost">${L("Directive 2010/75/EU, Article 50", "Richtlinie 2010/75/EU, Artikel 50")}</span><span class="fx">${L("1,100 °C if hazardous waste holds > 1% organic chlorine", "1.100 °C bei gefährlichem Abfall mit > 1 % organischem Chlor")}</span></div></div>
    <div class="ov tl" data-b="6" style="padding:3cqw 3.5cqw"><h5>${L("The villains: dioxins", "Die Bösewichte: Dioxine")}</h5></div>
    ${tiles(7, [["3,000–4,500".replace(/,/g, L(",", ".")), "m³/t", L("combustion air per tonne of waste", "Verbrennungsluft pro Tonne Abfall")], ["≈ 550", "kWh/t", L("electricity per tonne", "Strom pro Tonne")], ["− 90", "%", L("volume going to landfill", "Volumen, das auf die Deponie geht")], ["20–25", "%", L("of the mass remains as bottom ash", "der Masse bleiben als Schlacke")]])}
    ${proscons(8, [L("Handles unsorted, mixed waste", "Verträgt unsortierten, gemischten Abfall"), L("Runs around the clock as baseload", "Läuft rund um die Uhr als Grundlast"), L("Mature and tightly regulated", "Ausgereift und streng reguliert")], [L("A new plant costs well over 100 million", "Eine neue Anlage kostet deutlich über 100 Millionen"), L("Residues need careful handling", "Reststoffe brauchen sorgfältige Behandlung"), L("Public opposition", "Widerstand in der Nachbarschaft")])}
    ${verdict(9, L("Yes, it’s the core", "Ja, das ist der Kern"), L("Grate firing is the core technology of EEW’s waste plants: 17 waste-to-energy plants at 17 sites, around 5 million tonnes of capacity a year.", "Die Rostfeuerung ist die Kerntechnologie der EEW-Abfallanlagen: 17 Abfallverbrennungsanlagen an 17 Standorten, rund 5 Millionen Tonnen Kapazität pro Jahr."), 9)}
    <div class="ov" data-b="10"><h4>${L("Next stop: the fluidized bed", "Nächster Halt: die Wirbelschicht")}</h4><p>${L("Resti has left the building, as bottom ash.", "Resti hat das Gebäude verlassen, als Schlacke.")}</p></div>`,
    focus: {},
  }),
};

/* ---------- stations 3 and 4 ---------- */
const box = (x, y, w, h, en, de, sen, sde, cls = "h") =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" class="fd ln"/>${tx(x + w / 2, y + h / 2 + (sen ? -2 : 5), en, de, cls, "middle")}${sen ? tx(x + w / 2, y + h / 2 + 18, sen, sde, "m", "middle") : ""}`;
function dots(x0, x1, y0, y1, n, cls, r = 4, seed = 7) {
  let s = "", a = seed;
  for (let i = 0; i < n; i++) {
    a = (a * 9301 + 49297) % 233280; const px = x0 + (a / 233280) * (x1 - x0);
    a = (a * 9301 + 49297) % 233280; const py = y0 + (a / 233280) * (y1 - y0);
    s += `<circle cx="${px.toFixed(0)}" cy="${py.toFixed(0)}" r="${r}" class="${cls}" style="animation-delay:-${((a % 30) / 10).toFixed(1)}s"/>`;
  }
  return s;
}
const outro = (b, en, de, sen, sde) => `<div class="ov" data-b="${b}"><h4 style="max-width:13ch">${L(en, de)}</h4><p>${L(sen, sde)}</p></div><svg class="scene" viewBox="0 0 960 540" data-b="${b}" aria-hidden="true">${resti(790, 300, 4, "bob")}</svg>`;
const intro = (en, de, sen, sde, chip) => `<div class="ov tl" data-b="0"><h4>${L(en, de)}</h4><h5>${L(sen, sde)}</h5>${chip ? `<div class="fxs"><span class="fx">${chip}</span></div>` : ""}</div>`;

Object.assign(SRC, {
  eewSludge: { u: "https://processtechnology.wiley.com/media/story_section_download/1521/attachment.pdf", en: "Trade article with EEW on sludge mono-incineration: all plants use stationary fluidized bed firing", de: "Fachartikel mit EEW zur Klärschlamm-Monoverbrennung: alle Anlagen mit stationärer Wirbelschichtfeuerung" },
  eewStavKva: { u: "https://www.euwid-recycling.de/news/wirtschaft/eew-weiht-monoverbrennungsanlage-fuer-klaerschlamm-in-stavenhagen-ein-090525/", en: "EUWID: EEW inaugurates sludge mono-incineration plant in Stavenhagen", de: "EUWID: EEW weiht Klärschlamm-Monoverbrennungsanlage in Stavenhagen ein" },
});
STATIONS[3].live = true; STATIONS[4].live = true;

COURSE[3] = {
  goals: [
    { en: "Explain how a fluidized bed works and why it suits wet, uniform fuels like sewage sludge.", de: "Erklären, wie eine Wirbelschicht funktioniert und warum sie zu nassen, gleichmäßigen Brennstoffen wie Klärschlamm passt." },
    { en: "Tell bubbling from circulating beds, and write down how limestone captures sulfur inside the furnace.", de: "Stationäre und zirkulierende Wirbelschicht unterscheiden und aufschreiben, wie Kalkstein den Schwefel schon in der Feuerung bindet." },
    { fun: 1, en: "Look at a sandbox and think: with enough air from below, that would be a liquid.", de: "Einen Sandkasten ansehen und denken: Mit genug Luft von unten wäre das eine Flüssigkeit." },
  ],
  eew: {
    a: { en: "Yes, for sewage sludge", de: "Ja, für Klärschlamm" },
    p: { en: "EEW’s four sewage sludge mono-incineration plants, among them Helmstedt, Stavenhagen and Delfzijl, use stationary fluidized bed firing. Burning sludge on its own keeps the phosphorus in the ash recoverable.", de: "Die vier Klärschlamm-Monoverbrennungsanlagen von EEW, darunter Helmstedt, Stavenhagen und Delfzijl, arbeiten mit stationärer Wirbelschichtfeuerung. Weil der Schlamm allein verbrannt wird, bleibt der Phosphor in der Asche rückgewinnbar." },
    src: ["eewSludge", "eewStavKva", "eew21"],
  },
  src: ["db", "eewSludge", "eewStavKva", "eew21"],
  beats: [
    { en: "Welcome to the first branch line. Same stage, conversion, but a very different furnace: the fluidized bed. No grate, no staircase. Just sand, air and a lot of turbulence.",
      de: "Willkommen auf der ersten Abzweigung. Dieselbe Stufe, die Umwandlung, aber eine ganz andere Feuerung: die Wirbelschicht. Kein Rost, keine Treppe. Nur Sand, Luft und jede Menge Turbulenz.",
      v: { en: "Line locator, stage 2", de: "Linienanzeige, Stufe 2" } },
    { en: "Picture a bed of hot sand. Blow air up through it, harder and harder, until the grains float and the whole bed bubbles like boiling water. Drop fuel in, and every particle is instantly surrounded by hot sand and air. It burns fast and evenly.",
      de: "Stellt euch ein Bett aus heißem Sand vor. Von unten bläst Luft hindurch, immer stärker, bis die Körner schweben und das ganze Bett brodelt wie kochendes Wasser. Fällt Brennstoff hinein, ist jedes Teilchen sofort von heißem Sand und Luft umgeben. Es verbrennt schnell und gleichmäßig.",
      v: { en: "Bubbling sand bed with air from below", de: "Brodelndes Sandbett mit Luft von unten" } },
    { en: "There are two flavours. In a bubbling bed the air is gentle and the sand stays at the bottom. In a circulating bed the air is so fast that it carries the sand out of the furnace. A cyclone catches it and sends it back. More mixing, longer burnout, and it handles fuel with up to sixty percent moisture.",
      de: "Es gibt zwei Varianten. In der stationären Wirbelschicht ist die Luft sanft, und der Sand bleibt unten. In der zirkulierenden ist die Luft so schnell, dass sie den Sand aus der Feuerung trägt. Ein Zyklon fängt ihn ein und schickt ihn zurück. Mehr Durchmischung, längerer Ausbrand, und sie verträgt Brennstoff mit bis zu sechzig Prozent Feuchte.",
      v: { en: "Bubbling bed and circulating bed with cyclone", de: "Stationäre und zirkulierende Wirbelschicht mit Zyklon" } },
    { en: "The numbers. A fluidized bed runs at seven hundred sixty to nine hundred thirty degrees. That is deliberately cool: thermal nitrogen oxide only gets severe near thirteen hundred seventy degrees. The catch: it wants uniform, prepared fuel. Sludge, R D F, biomass. Not a raw bin bag.",
      de: "Die Zahlen. Eine Wirbelschicht läuft bei siebenhundertsechzig bis neunhundertdreißig Grad. Das ist absichtlich kühl: Thermisches Stickoxid wird erst nahe dreizehnhundertsiebzig Grad zum Problem. Der Haken: Sie will gleichmäßigen, aufbereiteten Brennstoff. Klärschlamm, E B S, Biomasse. Keinen rohen Müllsack.",
      v: { en: "Four key figures", de: "Vier Kennzahlen" } },
    { en: "And here is a neat trick. Add limestone to the bed, and the sulfur never leaves the furnace. Calcium carbonate splits into calcium oxide and carbon dioxide. Calcium oxide then grabs sulfur dioxide and oxygen and becomes calcium sulfate, which is gypsum. More than ninety five percent of the sulfur is caught right there.",
      de: "Und jetzt ein eleganter Trick. Gibt man Kalkstein ins Bett, verlässt der Schwefel die Feuerung gar nicht erst. Calciumcarbonat zerfällt in Calciumoxid und Kohlendioxid. Das Calciumoxid schnappt sich Schwefeldioxid und Sauerstoff und wird zu Calciumsulfat, also Gips. Mehr als fünfundneunzig Prozent des Schwefels bleiben so gleich im Bett.",
      v: { en: "CaCO₃ → CaO + CO₂; CaO + SO₂ + ½ O₂ → CaSO₄", de: "CaCO₃ → CaO + CO₂; CaO + SO₂ + ½ O₂ → CaSO₄" } },
    { en: "The upside: high efficiency, flexible fuels, low nitrogen oxides and built in sulfur capture. The downside: the fuel must be prepared, sand erodes tubes and lining, start up can take up to two days, and the bed can clump if the ash chemistry is off.",
      de: "Die Vorteile: hoher Wirkungsgrad, flexible Brennstoffe, wenig Stickoxide und eingebaute Schwefelbindung. Die Nachteile: Der Brennstoff muss aufbereitet sein, Sand schleift an Rohren und Ausmauerung, das Anfahren kann bis zu zwei Tage dauern, und das Bett kann verklumpen, wenn die Aschechemie nicht stimmt.",
      v: { en: "Pros and cons", de: "Vor- und Nachteile" } },
    { en: "Status: T R L nine. And EEW? Yes, for sewage sludge. Its four sludge mono incineration plants, among them Helmstedt, Stavenhagen and Delfzijl, use stationary fluidized beds. Burning sludge on its own has a bonus: the phosphorus stays in the ash and can be recovered.",
      de: "Status: T R L neun. Und EEW? Ja, für Klärschlamm. Die vier Klärschlamm-Monoverbrennungsanlagen, darunter Helmstedt, Stavenhagen und Delfzijl, arbeiten mit stationärer Wirbelschicht. Schlamm allein zu verbrennen hat einen Bonus: Der Phosphor bleibt in der Asche und lässt sich zurückgewinnen.",
      v: { en: "TRL 9, EEW verdict card", de: "TRL 9, EEW-Antwortkarte" } },
    { en: "So that was fire with sand. Next we turn the oxygen down. Way down. Next stop: gasification, pyrolysis and plasma.",
      de: "Das war Feuer mit Sand. Als Nächstes drehen wir den Sauerstoff herunter. Ganz weit herunter. Nächster Halt: Vergasung, Pyrolyse und Plasma.",
      v: { en: "Outro with Resti", de: "Abspann mit Resti" } },
  ],
  quiz: [
    { q: { en: "What makes a bed of sand behave like a boiling liquid?", de: "Was lässt ein Sandbett wie eine kochende Flüssigkeit wirken?" },
      o: [{ en: "Water sprayed from above", de: "Von oben eingesprühtes Wasser" }, { en: "Air blown up through it from below", de: "Luft, die von unten hindurchgeblasen wird" }, { en: "A rotating drum", de: "Eine rotierende Trommel" }, { en: "Melting the sand", de: "Das Schmelzen des Sandes" }],
      a: 1, e: { en: "At the right air velocity the grains float, and the bed mixes fuel, sand and air intensely.", de: "Bei der richtigen Luftgeschwindigkeit schweben die Körner, und das Bett mischt Brennstoff, Sand und Luft intensiv." } },
    { q: { en: "What is the difference between a bubbling and a circulating fluidized bed?", de: "Was unterscheidet die stationäre von der zirkulierenden Wirbelschicht?" },
      o: [{ en: "The circulating bed uses water instead of sand", de: "Die zirkulierende nutzt Wasser statt Sand" }, { en: "The bubbling bed has no air supply", de: "Die stationäre hat keine Luftzufuhr" }, { en: "In the circulating bed, fast air carries solids out; a cyclone returns them", de: "In der zirkulierenden trägt schnelle Luft die Feststoffe aus; ein Zyklon führt sie zurück" }, { en: "Only the bubbling bed can burn biomass", de: "Nur die stationäre kann Biomasse verbrennen" }],
      a: 2, e: { en: "The external loop gives longer burnout, better mixing and tolerance for wet fuel.", de: "Der äußere Umlauf bringt längeren Ausbrand, bessere Durchmischung und Toleranz für nassen Brennstoff." } },
    { q: { en: "Why does a fluidized bed run at only 760 to 930 °C?", de: "Warum läuft eine Wirbelschicht nur bei 760 bis 930 °C?" },
      o: [{ en: "Sand evaporates above 950 °C", de: "Sand verdampft über 950 °C" }, { en: "To stay well below the range where thermal NOx forms strongly", de: "Um deutlich unter dem Bereich zu bleiben, in dem thermisches NOx stark entsteht" }, { en: "Because the law forbids more", de: "Weil das Gesetz mehr verbietet" }, { en: "Because sludge cannot burn hotter", de: "Weil Klärschlamm nicht heißer brennen kann" }],
      a: 1, e: { en: "Thermal NOx becomes severe near 1,370 °C. The intense mixing lets the bed burn completely at lower temperatures.", de: "Thermisches NOx wird nahe 1.370 °C kritisch. Dank der intensiven Durchmischung brennt das Bett auch bei niedrigerer Temperatur vollständig aus." } },
    { q: { en: "Which reaction captures sulfur inside the bed?", de: "Welche Reaktion bindet den Schwefel im Bett?" },
      o: [{ en: "CaO + SO₂ + ½ O₂ → CaSO₄", de: "CaO + SO₂ + ½ O₂ → CaSO₄" }, { en: "C + O₂ → CO₂", de: "C + O₂ → CO₂" }, { en: "N₂ + O₂ → 2 NO", de: "N₂ + O₂ → 2 NO" }, { en: "2 H₂ + O₂ → 2 H₂O", de: "2 H₂ + O₂ → 2 H₂O" }],
      a: 0, e: { en: "Limestone first calcines to CaO, which then binds SO₂ as calcium sulfate. More than 95% capture is possible.", de: "Kalkstein kalziniert zuerst zu CaO, das dann SO₂ als Calciumsulfat bindet. Mehr als 95 % Abscheidung sind möglich." } },
    { q: { en: "Where does EEW publicly use fluidized bed firing?", de: "Wo setzt EEW laut öffentlichen Angaben die Wirbelschicht ein?" },
      o: [{ en: "In all household waste plants", de: "In allen Hausmüllanlagen" }, { en: "Nowhere", de: "Nirgends" }, { en: "In its sewage sludge mono-incineration plants", de: "In den Klärschlamm-Monoverbrennungsanlagen" }, { en: "Only in a laboratory", de: "Nur im Labor" }],
      a: 2, e: { en: "Sludge is wet and uniform, a perfect fit. Mono-incineration also keeps phosphorus recoverable from the ash.", de: "Klärschlamm ist nass und gleichmäßig, das passt ideal. Die Monoverbrennung hält außerdem den Phosphor in der Asche rückgewinnbar." } },
  ],
};

SCENES[3] = () => ({
  svg: `${DEFS}${locator(2, "0")}
  <g data-b="1">
    <path class="ln" d="M330 90v360h300V90"/><path class="ln" d="M330 400h300" stroke-dasharray="10 8"/>
    <rect x="332" y="250" width="296" height="148" class="fg" opacity=".6"/>
    ${dots(345, 615, 262, 392, 46, "fgrey rise", 5, 3)}${dots(345, 615, 300, 392, 9, "fm rise", 6, 11)}
    <path class="ln mt flow" d="M380 500v-96M480 500v-96M580 500v-96"/>
    ${tx(480, 528, "Air from below", "Luft von unten", "h mint", "middle")}
    ${arrow("M190 200h130", "ln mt")}${tx(180, 184, "Fuel", "Brennstoff", "h", "middle")}${tx(180, 224, "sludge, RDF, biomass", "Klärschlamm, EBS, Biomasse", "m", "middle")}
    ${tx(660, 330, "Bed of hot sand", "Bett aus heißem Sand", "h")}${tx(660, 352, "behaves like a boiling liquid", "verhält sich wie kochendes Wasser", "m")}
    ${arrow("M480 90V40", "ln")}${tx(500, 50, "Flue gas to the boiler", "Rauchgas zum Kessel", "m")}
  </g>
  <g data-b="2">
    <path class="ln" d="M130 110v330h190V110"/><path class="ln" d="M130 400h190" stroke-dasharray="10 8"/><rect x="132" y="300" width="186" height="98" class="fg" opacity=".6"/>
    ${dots(142, 308, 310, 392, 22, "fgrey rise", 5, 5)}<path class="ln mt flow" d="M180 480v-76M270 480v-76"/>
    ${tx(225, 86, "Bubbling bed", "Stationäre Wirbelschicht", "h", "middle")}${tx(225, 512, "gentle air, sand stays down", "sanfte Luft, Sand bleibt unten", "m", "middle")}
    <path class="ln" d="M520 440V110h140v36h60l40 0v90l-50 80v124"/><path class="ln" d="M520 400h140v40" /><path class="ln" d="M520 400h140" stroke-dasharray="10 8"/>
    ${dots(530, 650, 130, 392, 26, "fgrey rise", 4, 9)}
    <path class="ln mt flow" d="M590 396V128h130v100l-30 60v130H664"/><path class="ln mt flow" d="M560 480v-76M620 480v-76"/>
    ${tx(590, 86, "Circulating bed", "Zirkulierende Wirbelschicht", "h", "middle")}${tx(790, 200, "Cyclone", "Zyklon", "h")}${tx(790, 222, "catches the sand", "fängt den Sand", "m")}
    ${tx(640, 512, "fast air, sand loops around", "schnelle Luft, Sand läuft im Kreis", "m", "middle")}
  </g>
  <g data-b="4"><g transform="translate(0 0)">${resti(800, 330, 3.2, "bob")}</g>
    <rect x="110" y="330" width="120" height="70" rx="8" class="fd ln"/>${tx(170, 372, "Limestone", "Kalkstein", "h", "middle")}
    ${arrow("M230 365h90", "ln mt")}<rect x="330" y="330" width="120" height="70" rx="8" class="fd ln"/>${tx(390, 372, "CaO", "CaO", "h", "middle")}
    ${arrow("M450 365h90", "ln mt")}<rect x="550" y="330" width="130" height="70" rx="8" class="fm"/><text x="615" y="372" text-anchor="middle" class="h" style="fill:#161616">${L("Gypsum", "Gips")}</text>
    ${arrow("M495 300v50", "ln")}${tx(495, 290, "SO₂ + ½ O₂", "SO₂ + ½ O₂", "h", "middle")}
  </g>`,
  html: `${intro("Furnace II: fluidized bed", "Feuerung II: Wirbelschicht", "Stop 3, a branch of the conversion stage", "Station 3, ein Abzweig der Umwandlungsstufe", "TRL 9")}
  ${tiles(3, [["760–930", "°C", L("operating temperature", "Betriebstemperatur")], ["1,370".replace(",", L(",", ".")), "°C", L("where thermal NOx gets severe", "ab hier wird thermisches NOx kritisch")], ["≤ 60", "%", L("fuel moisture a circulating bed tolerates", "Brennstofffeuchte, die eine zirkulierende verträgt")], ["> 95", "%", L("sulfur captured in the bed", "Schwefel im Bett gebunden")]])}
  <div class="ov tl" data-b="4" style="padding:3.5cqw;gap:1.2cqw"><h5>${L("Sulfur never leaves the furnace", "Der Schwefel verlässt die Feuerung nicht")}</h5><div class="fxs"><span class="fx ghost">CaCO₃ → CaO + CO₂</span><span class="fx">CaO + SO₂ + ½ O₂ → CaSO₄</span></div></div>
  ${proscons(5, [L("High efficiency, flexible fuels", "Hoher Wirkungsgrad, flexible Brennstoffe"), L("Low NOx thanks to the low temperature", "Wenig NOx dank niedriger Temperatur"), L("Sulfur captured in the bed", "Schwefel wird im Bett gebunden")], [L("Needs uniform, prepared fuel", "Braucht gleichmäßigen, aufbereiteten Brennstoff"), L("Sand erodes tubes and lining", "Sand schleift an Rohren und Ausmauerung"), L("Start-up takes up to 48 hours", "Anfahren dauert bis zu 48 Stunden")])}
  ${verdict(6, L("Yes, for sewage sludge", "Ja, für Klärschlamm"), L("EEW’s four sludge mono-incineration plants (among them Helmstedt, Stavenhagen and Delfzijl) use stationary fluidized beds. The phosphorus stays recoverable in the ash.", "Die vier Klärschlamm-Monoverbrennungsanlagen von EEW (darunter Helmstedt, Stavenhagen und Delfzijl) nutzen die stationäre Wirbelschicht. Der Phosphor bleibt in der Asche rückgewinnbar."), 9)}
  ${outro(7, "Next stop: the thermochemical side line", "Nächster Halt: Nebenlinie Thermochemie", "We turn the oxygen down. Way down.", "Wir drehen den Sauerstoff herunter. Ganz weit.")}`,
  focus: {},
});

COURSE[4] = {
  goals: [
    { en: "Place combustion, gasification and pyrolysis on one scale: how much oxygen each gets and what comes out.", de: "Verbrennung, Vergasung und Pyrolyse auf einer Skala einordnen: wie viel Sauerstoff jede bekommt und was herauskommt." },
    { en: "Name the core syngas reactions and explain why tar and track record keep waste gasification below TRL 9.", de: "Die zentralen Synthesegas-Reaktionen nennen und erklären, warum Teer und fehlende Referenzen die Abfallvergasung unter TRL 9 halten." },
    { fun: 1, en: "Pronounce “Boudouard” correctly on the first attempt. Or at least with confidence.", de: "„Boudouard“ beim ersten Versuch richtig aussprechen. Oder wenigstens selbstbewusst." },
  ],
  eew: {
    a: { en: "No public sign of it", de: "Öffentlich nicht erkennbar" },
    p: { en: "EEW’s public plant portfolio covers waste incineration and sewage sludge mono-incineration. Gasification, pyrolysis and plasma plants do not appear in it. For a combustion specialist, this is white space.", de: "Das öffentliche Anlagenportfolio von EEW umfasst Abfallverbrennung und Klärschlamm-Monoverbrennung. Vergasungs-, Pyrolyse- oder Plasmaanlagen tauchen darin nicht auf. Für einen Verbrennungsspezialisten ist das weißes Feld." },
    src: ["eewShort", "eewFacts"],
  },
  src: ["db", "eewShort", "eewFacts"],
  beats: [
    { en: "This branch is for the ambitious. Instead of burning waste completely, we starve it of oxygen and collect what comes out: gas, oil and char. Welcome to the thermochemical side line.",
      de: "Diese Abzweigung ist etwas für Ehrgeizige. Statt den Abfall vollständig zu verbrennen, hungern wir ihn beim Sauerstoff aus und sammeln ein, was herauskommt: Gas, Öl und Koks. Willkommen auf der Nebenlinie Thermochemie.",
      v: { en: "Line locator, stage 2", de: "Linienanzeige, Stufe 2" } },
    { en: "It all depends on one dial: oxygen. With more than enough oxygen you get combustion: heat and flue gas. With roughly a third of that you get gasification: a burnable gas called syngas. With no oxygen at all you get pyrolysis: oil, char and gas.",
      de: "Alles hängt an einem Regler: dem Sauerstoff. Mit mehr als genug Sauerstoff gibt es Verbrennung: Wärme und Rauchgas. Mit ungefähr einem Drittel davon gibt es Vergasung: ein brennbares Gas namens Synthesegas. Ganz ohne Sauerstoff gibt es Pyrolyse: Öl, Koks und Gas.",
      v: { en: "Oxygen dial: combustion, gasification, pyrolysis", de: "Sauerstoffregler: Verbrennung, Vergasung, Pyrolyse" } },
    { en: "Gasification first. Syngas is mainly carbon monoxide and hydrogen. The key reactions: carbon plus half an oxygen gives carbon monoxide. Carbon plus carbon dioxide gives two carbon monoxide, that is the Boudouard reaction. Carbon plus steam gives carbon monoxide and hydrogen. And the water gas shift trades carbon monoxide and steam for carbon dioxide and more hydrogen.",
      de: "Zuerst die Vergasung. Synthesegas besteht vor allem aus Kohlenmonoxid und Wasserstoff. Die wichtigsten Reaktionen: Kohlenstoff plus ein halbes Sauerstoffmolekül ergibt Kohlenmonoxid. Kohlenstoff plus Kohlendioxid ergibt zwei Kohlenmonoxid, das ist die Boudouard-Reaktion. Kohlenstoff plus Wasserdampf ergibt Kohlenmonoxid und Wasserstoff. Und die Wassergas-Shift-Reaktion tauscht Kohlenmonoxid und Dampf gegen Kohlendioxid und noch mehr Wasserstoff.",
      v: { en: "Gasifier with the four core reactions", de: "Vergaser mit den vier Kernreaktionen" } },
    { en: "There are four reactor families. Fixed beds, updraft or downdraft, are simple. Fluidized beds run at nine hundred to ten fifty degrees. Entrained flow reactors go above fifteen hundred degrees and crack almost everything. The eternal enemy is tar: sticky aromatic compounds that clog whatever comes next. Hotter reactors make less tar, but need finely prepared feed.",
      de: "Es gibt vier Reaktorfamilien. Festbetten, im Gegenstrom oder Gleichstrom, sind einfach. Wirbelschichten laufen bei neunhundert bis tausendfünfzig Grad. Flugstromreaktoren gehen über fünfzehnhundert Grad und spalten fast alles. Der ewige Feind ist Teer: klebrige aromatische Verbindungen, die alles Nachfolgende verstopfen. Heißere Reaktoren machen weniger Teer, brauchen aber fein aufbereiteten Einsatzstoff.",
      v: { en: "Four reactor types, tar problem", de: "Vier Reaktortypen, Teerproblem" } },
    { en: "Now pyrolysis: heat without any oxygen. Big molecules crack into smaller ones. Slow pyrolysis, four to five hundred degrees over many minutes, mostly makes char. Fast pyrolysis heats in seconds and turns up to three quarters of the feed into bio oil. The gas is usually burned on site to keep the process hot.",
      de: "Jetzt die Pyrolyse: Hitze ganz ohne Sauerstoff. Große Moleküle zerbrechen in kleinere. Die langsame Pyrolyse, vier- bis fünfhundert Grad über viele Minuten, macht vor allem Koks. Die schnelle Pyrolyse heizt in Sekunden auf und verwandelt bis zu drei Viertel des Einsatzstoffs in Bioöl. Das Gas wird meist vor Ort verbrannt, um den Prozess heiß zu halten.",
      v: { en: "Slow versus fast pyrolysis", de: "Langsame gegen schnelle Pyrolyse" } },
    { en: "And the extreme end: plasma. An electric arc heats gas to between one thousand and fifteen thousand degrees. Organics fall apart into syngas, and everything mineral melts into a glassy, inert slag. Impressive, but the torch eats so much electricity that the net energy can approach zero.",
      de: "Und das extreme Ende: Plasma. Ein Lichtbogen heizt Gas auf tausend bis fünfzehntausend Grad. Organik zerfällt zu Synthesegas, und alles Mineralische schmilzt zu einer glasigen, inerten Schlacke. Beeindruckend, aber der Brenner frisst so viel Strom, dass die Nettoenergie gegen null gehen kann.",
      v: { en: "Plasma torch and vitrified slag", de: "Plasmabrenner und verglaste Schlacke" } },
    { en: "The upside of this whole branch: products beyond steam, namely fuels and chemicals, less dioxin formation in the oxygen poor reactor, and less gas to clean. The downside: tar, demanding feed preparation, and many waste projects that were abandoned or underperformed.",
      de: "Die Vorteile dieser ganzen Abzweigung: Produkte jenseits von Dampf, nämlich Kraftstoffe und Chemikalien, weniger Dioxinbildung im sauerstoffarmen Reaktor und weniger Gas, das gereinigt werden muss. Die Nachteile: Teer, anspruchsvolle Aufbereitung und viele Abfallprojekte, die aufgegeben wurden oder enttäuscht haben.",
      v: { en: "Pros and cons", de: "Vor- und Nachteile" } },
    { en: "That shows in the readiness levels. Waste gasification: five to eight. Waste pyrolysis: four to seven. Plasma: seven to eight, but a tiny niche. And EEW? There is no public sign of any of them in its plant portfolio. On the map, this is white space.",
      de: "Das zeigt sich in den Reifegraden. Abfallvergasung: fünf bis acht. Abfallpyrolyse: vier bis sieben. Plasma: sieben bis acht, aber eine winzige Nische. Und EEW? Im öffentlichen Anlagenportfolio ist keine davon erkennbar. Auf der Karte ist das weißes Feld.",
      v: { en: "TRL ranges, EEW verdict card", de: "TRL-Bereiche, EEW-Antwortkarte" } },
    { en: "You survived Boudouard. Next we leave the fire behind and get wet. Next stop: the hydrothermal side line.",
      de: "Ihr habt Boudouard überlebt. Als Nächstes lassen wir das Feuer hinter uns, und es wird nass. Nächster Halt: die hydrothermale Nebenlinie.",
      v: { en: "Outro with Resti", de: "Abspann mit Resti" } },
  ],
  quiz: [
    { q: { en: "What mainly separates combustion, gasification and pyrolysis?", de: "Was unterscheidet Verbrennung, Vergasung und Pyrolyse vor allem?" },
      o: [{ en: "The colour of the flame", de: "Die Farbe der Flamme" }, { en: "The amount of oxygen supplied", de: "Die zugeführte Sauerstoffmenge" }, { en: "The size of the plant", de: "Die Größe der Anlage" }, { en: "The type of chimney", de: "Die Art des Kamins" }],
      a: 1, e: { en: "Excess oxygen: combustion. About a third: gasification. None: pyrolysis.", de: "Sauerstoffüberschuss: Verbrennung. Etwa ein Drittel: Vergasung. Keiner: Pyrolyse." } },
    { q: { en: "Which is the Boudouard reaction?", de: "Welche ist die Boudouard-Reaktion?" },
      o: [{ en: "C + O₂ → CO₂", de: "C + O₂ → CO₂" }, { en: "CO + H₂O ⇌ CO₂ + H₂", de: "CO + H₂O ⇌ CO₂ + H₂" }, { en: "C + CO₂ ⇌ 2 CO", de: "C + CO₂ ⇌ 2 CO" }, { en: "CH₄ + H₂O → CO + 3 H₂", de: "CH₄ + H₂O → CO + 3 H₂" }],
      a: 2, e: { en: "Hot carbon turns CO₂ into two CO. It is strongly endothermic and favoured by high temperature.", de: "Heißer Kohlenstoff macht aus CO₂ zwei CO. Die Reaktion ist stark endotherm und wird durch hohe Temperatur begünstigt." } },
    { q: { en: "Why is tar the central problem of gasification?", de: "Warum ist Teer das zentrale Problem der Vergasung?" },
      o: [{ en: "It is radioactive", de: "Er ist radioaktiv" }, { en: "It condenses and fouls downstream equipment such as engines and catalysts", de: "Er kondensiert und verschmutzt nachfolgende Aggregate wie Motoren und Katalysatoren" }, { en: "It makes the syngas too hot", de: "Er macht das Synthesegas zu heiß" }, { en: "It cannot burn", de: "Er kann nicht brennen" }],
      a: 1, e: { en: "Tar is a mix of condensable aromatics. Hotter reactors crack more of it but demand finer feed.", de: "Teer ist ein Gemisch kondensierbarer Aromaten. Heißere Reaktoren spalten mehr davon, verlangen aber feineren Einsatzstoff." } },
    { q: { en: "What does fast pyrolysis mainly produce?", de: "Was erzeugt die schnelle Pyrolyse vor allem?" },
      o: [{ en: "Char", de: "Koks" }, { en: "Steam", de: "Dampf" }, { en: "Bio-oil, roughly 65 to 75% of the feed", de: "Bioöl, etwa 65 bis 75 % des Einsatzstoffs" }, { en: "Vitrified slag", de: "Verglaste Schlacke" }],
      a: 2, e: { en: "Rapid heating and rapid quenching of the vapours maximise the liquid. Slow pyrolysis favours char.", de: "Schnelles Aufheizen und schnelles Abkühlen der Dämpfe maximieren die Flüssigkeit. Langsame Pyrolyse begünstigt Koks." } },
    { q: { en: "What is the main weakness of plasma gasification?", de: "Was ist die größte Schwäche der Plasmavergasung?" },
      o: [{ en: "It cannot treat hazardous waste", de: "Sie kann keinen gefährlichen Abfall behandeln" }, { en: "Its slag is toxic", de: "Ihre Schlacke ist giftig" }, { en: "Its huge electricity demand, which can cancel out the energy gained", de: "Ihr enormer Strombedarf, der den Energiegewinn aufzehren kann" }, { en: "It only works below 500 °C", de: "Sie funktioniert nur unter 500 °C" }],
      a: 2, e: { en: "Plasma handles almost anything and leaves inert slag, but the torch power can push net output towards zero.", de: "Plasma verarbeitet fast alles und hinterlässt inerte Schlacke, aber die Brennerleistung kann den Nettoertrag gegen null drücken." } },
  ],
};

SCENES[4] = () => ({
  svg: `${DEFS}${locator(2, "0")}
  <g data-b="1">
    ${[[90, "Combustion", "Verbrennung", "more than enough O₂", "mehr als genug O₂", 1, "Heat + flue gas", "Wärme + Rauchgas"], [360, "Gasification", "Vergasung", "about a third", "etwa ein Drittel", 0.33, "Syngas: CO + H₂", "Synthesegas: CO + H₂"], [630, "Pyrolysis", "Pyrolyse", "no O₂ at all", "gar kein O₂", 0, "Oil, char, gas", "Öl, Koks, Gas"]].map((c, i) => `
      <rect x="${c[0]}" y="150" width="240" height="290" rx="8" class="fd ln"/>
      ${tx(c[0] + 120, 196, c[1], c[2], "big", "middle")}
      <rect x="${c[0] + 30}" y="226" width="180" height="16" rx="8" class="fg"/><rect x="${c[0] + 30}" y="226" width="${180 * c[5]}" height="16" rx="8" class="fm"/>
      ${tx(c[0] + 120, 268, "O₂: " + c[3], "O₂: " + c[4], "m", "middle")}
      ${i === 0 ? flame(c[0] + 96, 370, 1.4) + flame(c[0] + 130, 374, 1.9, "b") + flame(c[0] + 160, 370, 1.3, "c") : i === 1 ? dots(c[0] + 60, c[0] + 180, 310, 370, 9, "fm rise", 5, 4) : `<path class="fgrey" d="M${c[0] + 70} 372l20-34 22 12 26-26 30 48z"/><path class="fh" d="M${c[0] + 172} 306c-10 14-10 24 0 24s10-10 0-24z"/>`}
      <text x="${c[0] + 120}" y="414" text-anchor="middle" class="h mint">${esc(L(c[6], c[7]))}</text>`).join("")}
  </g>
  <g data-b="2">
    <path class="ln" d="M150 130h200v230l-60 60h-80l-60-60z"/>
    <path class="fg" d="M154 250h192v108l-58 58h-76l-58-58z" opacity=".7"/>${dots(170, 330, 150, 240, 14, "fm rise", 5, 6)}
    ${arrow("M60 200h80", "ln")}${tx(54, 184, "Waste", "Abfall", "h")}
    ${arrow("M60 320h80", "ln mt")}${tx(14, 304, "Little O₂ + steam", "Wenig O₂ + Dampf", "h mint")}
    ${arrow("M250 130V60h120", "ln mt")}${tx(380, 66, "Syngas", "Synthesegas", "big mint")}
    ${arrow("M250 420v60", "ln")}${tx(266, 474, "Ash or slag", "Asche oder Schlacke", "m")}
  </g>
  <g data-b="3">
    ${box(70, 170, 180, 150, "Fixed bed, updraft", "Festbett, Gegenstrom", "wet, coarse feed; tarry gas", "nasser, grober Einsatz; teerreich")}
    ${box(280, 170, 180, 150, "Fixed bed, downdraft", "Festbett, Gleichstrom", "cleaner gas; picky about feed", "saubereres Gas; wählerisch")}
    ${box(490, 170, 180, 150, "Fluidized bed", "Wirbelschicht", "900–1,050 °C", "900–1.050 °C")}
    ${box(700, 170, 190, 150, "Entrained flow", "Flugstrom", "> 1,500 °C; almost no tar", "> 1.500 °C; fast kein Teer")}
    <path class="ln" d="M90 380h780" marker-end="url(#ah)"/>${tx(90, 410, "More tar", "Mehr Teer", "h")}${tx(870, 410, "Hotter, cleaner, fussier feed", "Heißer, sauberer, anspruchsvoller", "h mint", "end")}
    <g class="pulse"><path class="fgrey" d="M150 470q20-30 40 0t40 0 40 0v24H150z"/></g>${tx(290, 492, "Tar: sticky aromatics that clog engines and catalysts", "Teer: klebrige Aromaten, die Motoren und Katalysatoren verstopfen", "m")}
  </g>
  <g data-b="5">
    <path class="ln" d="M300 110h360v250l-70 80H370l-70-80z"/>
    <rect x="452" y="92" width="20" height="98" class="fw"/><rect x="488" y="92" width="20" height="98" class="fw"/>
    <path class="ln mt flick" d="M462 190q-14 40 18 70 32-30 18-70" stroke-width="5"/><path class="fm pulse" d="M480 200q-12 26 0 56 12-30 0-56z"/>
    <path class="fh" d="M374 436l-30-36q136-30 272 0l-30 36z" opacity=".9"/>
    ${dots(330, 630, 230, 360, 12, "fgrey sinkB", 5, 8)}
    ${tx(700, 150, "1,000 to 15,000 °C", "1.000 bis 15.000 °C", "big")}${tx(700, 176, "electric arc between electrodes", "Lichtbogen zwischen Elektroden", "m")}
    ${tx(700, 420, "Vitrified slag", "Verglaste Schlacke", "h")}${tx(700, 442, "glassy, inert, reusable", "glasig, inert, wiederverwendbar", "m")}
    ${arrow("M300 150h-90", "ln mt")}${tx(200, 140, "Syngas", "Synthesegas", "h mint", "end")}
    ${tx(120, 420, "Very high electricity demand", "Sehr hoher Strombedarf", "h")}<path class="fm" d="M92 396l-12 20h9l-5 16 16-22h-9l6-14z"/>
  </g>`,
  html: `${intro("The thermochemical side line", "Nebenlinie Thermochemie", "Stop 4: gasification, pyrolysis, plasma", "Station 4: Vergasung, Pyrolyse, Plasma")}
  <div class="ov tl" data-b="1" style="padding:3.5cqw"><h5>${L("One dial decides: oxygen", "Ein Regler entscheidet: Sauerstoff")}</h5></div>
  <div class="ov right" data-b="2" style="padding:3cqw;gap:.9cqw;justify-content:flex-end"><span class="fx">C + ½ O₂ → CO</span><span class="fx">C + CO₂ ⇌ 2 CO <small style="font-weight:500">Boudouard</small></span><span class="fx">C + H₂O → CO + H₂</span><span class="fx ghost">CO + H₂O ⇌ CO₂ + H₂</span></div>
  <div class="ov tl" data-b="3" style="padding:3.5cqw"><h5>${L("Four reactor families, one enemy", "Vier Reaktorfamilien, ein Feind")}</h5></div>
  ${tiles(4, [["400–500", "°C", L("slow pyrolysis, minutes: mostly char", "langsame Pyrolyse, Minuten: vor allem Koks")], ["450–600", "°C", L("fast pyrolysis, seconds: mostly oil", "schnelle Pyrolyse, Sekunden: vor allem Öl")], ["65–75", "%", L("bio-oil yield of fast pyrolysis", "Bioöl-Ausbeute der schnellen Pyrolyse")], ["0", "% O₂", L("so nothing burns; molecules crack", "also brennt nichts; Moleküle zerbrechen")]])}
  <div class="ov tl" data-b="5" style="padding:3.5cqw"><h5>${L("The extreme end: plasma", "Das extreme Ende: Plasma")}</h5></div>
  ${proscons(6, [L("Fuels and chemicals, not only steam", "Kraftstoffe und Chemikalien, nicht nur Dampf"), L("Oxygen-poor reactor suppresses dioxins", "Sauerstoffarmer Reaktor unterdrückt Dioxine"), L("Smaller gas volume to clean", "Weniger Gasvolumen zu reinigen")], [L("Tar fouls downstream equipment", "Teer verschmutzt nachfolgende Aggregate"), L("Demanding feed preparation", "Anspruchsvolle Aufbereitung des Einsatzstoffs"), L("Thin commercial track record for waste", "Wenig kommerzielle Referenzen für Abfall")])}
  <div class="ov" data-b="7" style="gap:1.2cqw">${trlRow(L("Waste gasification", "Abfallvergasung"), 5, 8)}${trlRow(L("Waste pyrolysis", "Abfallpyrolyse"), 4, 7)}${trlRow(L("Plasma gasification", "Plasmavergasung"), 7, 8)}<div class="verdict" style="margin-top:1.4cqw"><q>${L("Does EEW use it?", "Nutzt EEW das?")}</q><strong>${L("No public sign of it", "Öffentlich nicht erkennbar")}</strong><span>${L("None of the three appears in EEW’s public plant portfolio. This is white space.", "Keine der drei taucht im öffentlichen Anlagenportfolio von EEW auf. Das ist weißes Feld.")}</span></div></div>
  ${outro(8, "Next stop: the wet side line", "Nächster Halt: die nasse Nebenlinie", "We leave the fire behind. Bring a towel.", "Wir lassen das Feuer hinter uns. Handtuch mitbringen.")}`,
  focus: {},
});

/* ---------- stations 5 and 6 ---------- */
STATIONS[5].live = true; STATIONS[6].live = true;
const noEew = (en, de) => ({ a: { en: "No public sign of it", de: "Öffentlich nicht erkennbar" }, p: { en, de }, src: ["eewShort", "eewFacts"] });

COURSE[5] = {
  goals: [
    { en: "Explain why hydrothermal processes suit wet waste, and tell HTL (liquid biocrude) from HTC (solid hydrochar).", de: "Erklären, warum hydrothermale Verfahren zu nassem Abfall passen, und HTL (flüssiges Biocrude) von HTC (feste Hydrokohle) unterscheiden." },
    { en: "Write the transesterification reaction that turns used cooking oil into biodiesel.", de: "Die Umesterungsreaktion aufschreiben, die aus altem Speiseöl Biodiesel macht." },
    { fun: 1, en: "Explain to a friend that a deep fryer is, technically, an upstream fuel asset.", de: "Einer Freundin erklären, dass eine Fritteuse streng genommen ein vorgelagerter Kraftstoff-Rohstoff ist." },
  ],
  eew: noEew("Hydrothermal plants and biodiesel production do not appear in EEW’s public plant portfolio. EEW handles wet sewage sludge by fluidized bed mono-incineration instead (stop 3).", "Hydrothermale Anlagen und Biodieselproduktion tauchen im öffentlichen Anlagenportfolio von EEW nicht auf. Nassen Klärschlamm verwertet EEW stattdessen per Wirbelschicht-Monoverbrennung (Station 3)."),
  src: ["db", "eewShort", "eewFacts"],
  beats: [
    { en: "Welcome to the wet side line. Everything so far needed dry fuel, and drying costs energy. Here we do the opposite: we leave the water in and make it part of the process.",
      de: "Willkommen auf der nassen Nebenlinie. Alles bisher brauchte trockenen Brennstoff, und Trocknen kostet Energie. Hier machen wir das Gegenteil: Wir lassen das Wasser drin und machen es zum Teil des Prozesses.",
      v: { en: "Line locator, stage 2", de: "Linienanzeige, Stufe 2" } },
    { en: "Think of a pressure cooker, just meaner. Hydrothermal liquefaction, H T L, runs at two hundred fifty to five hundred fifty degrees and up to two hundred fifty bar, and yields a liquid biocrude. Hydrothermal carbonization, H T C, is milder: around two hundred degrees and twenty bar. It yields a solid, coal like hydrochar. Both love sewage sludge, food waste and algae.",
      de: "Denkt an einen Schnellkochtopf, nur fieser. Die hydrothermale Verflüssigung, H T L, läuft bei zweihundertfünfzig bis fünfhundertfünfzig Grad und bis zu zweihundertfünfzig Bar und liefert ein flüssiges Biocrude. Die hydrothermale Karbonisierung, H T C, ist milder: rund zweihundert Grad und zwanzig Bar. Sie liefert eine feste, kohleähnliche Hydrokohle. Beide lieben Klärschlamm, Speisereste und Algen.",
      v: { en: "Two pressure vessels: HTL and HTC", de: "Zwei Druckbehälter: HTL und HTC" } },
    { en: "The chemistry runs in four steps. Depolymerisation breaks the big molecules. Dehydration removes water and with it oxygen. Decarboxylation splits off carbon dioxide. And repolymerisation glues fragments back together. In H T L that last step is an unwanted side reaction. In H T C it is the whole point: the hydrochar keeps ninety to ninety nine percent of the carbon.",
      de: "Die Chemie läuft in vier Schritten. Die Depolymerisation zerlegt die großen Moleküle. Die Dehydratisierung entfernt Wasser und damit Sauerstoff. Die Decarboxylierung spaltet Kohlendioxid ab. Und die Repolymerisation klebt Bruchstücke wieder zusammen. Bei H T L ist dieser letzte Schritt eine unerwünschte Nebenreaktion. Bei H T C ist er der ganze Sinn: Die Hydrokohle behält neunzig bis neunundneunzig Prozent des Kohlenstoffs.",
      v: { en: "Four reaction steps", de: "Vier Reaktionsschritte" } },
    { en: "Second topic on this line: biodiesel from used cooking oil and animal fat. A fat molecule is a triglyceride: three fatty acid chains on a glycerol backbone. Add three methanol and a base catalyst, and the chains swap partners. You get glycerol plus three fatty acid methyl esters. That is biodiesel. The reaction is called transesterification.",
      de: "Zweites Thema dieser Linie: Biodiesel aus altem Speiseöl und Tierfett. Ein Fettmolekül ist ein Triglycerid: drei Fettsäureketten an einem Glycerin-Rückgrat. Gibt man drei Methanol und einen basischen Katalysator dazu, tauschen die Ketten ihre Partner. Es entstehen Glycerin und drei Fettsäuremethylester. Das ist Biodiesel. Die Reaktion heißt Umesterung.",
      v: { en: "Triglyceride + 3 CH₃OH → glycerol + 3 FAME", de: "Triglycerid + 3 CH₃OH → Glycerin + 3 FAME" } },
    { en: "The numbers. Biodiesel is big business: around fifty billion litres worldwide in twenty twenty four. It reacts at a gentle forty to sixty five degrees. H T C is commercial too, with plants running since twenty ten. H T L is still mostly at demonstration scale.",
      de: "Die Zahlen. Biodiesel ist ein großes Geschäft: rund fünfzig Milliarden Liter weltweit im Jahr zweitausendvierundzwanzig. Die Reaktion läuft bei milden vierzig bis fünfundsechzig Grad. Auch H T C ist kommerziell, mit Anlagen seit zweitausendzehn. H T L steckt noch überwiegend im Demonstrationsmaßstab.",
      v: { en: "Four key figures", de: "Vier Kennzahlen" } },
    { en: "The upside: no drying step, a storable solid or liquid fuel, and waste oil becomes a drop in diesel substitute. The downside: high pressure equipment is expensive, biodiesel hates water and free fatty acids in the feed, and there is only so much used cooking oil in the world.",
      de: "Die Vorteile: kein Trocknungsschritt, ein lagerfähiger fester oder flüssiger Brennstoff, und Altöl wird zum direkten Dieselersatz. Die Nachteile: Hochdrucktechnik ist teuer, Biodiesel hasst Wasser und freie Fettsäuren im Einsatzstoff, und altes Speiseöl gibt es auf der Welt nur begrenzt.",
      v: { en: "Pros and cons", de: "Vor- und Nachteile" } },
    { en: "Readiness: biodiesel and H T C are at nine, H T L at six to eight. And EEW? No public sign of it. Wet sludge goes into the fluidized bed instead.",
      de: "Reifegrad: Biodiesel und H T C stehen bei neun, H T L bei sechs bis acht. Und EEW? Öffentlich nicht erkennbar. Nasser Klärschlamm geht stattdessen in die Wirbelschicht.",
      v: { en: "TRL ranges, EEW verdict card", de: "TRL-Bereiche, EEW-Antwortkarte" } },
    { en: "That was the pressure cooker. Next, we let billions of tiny employees do the work. Next stop: the biological side line.",
      de: "Das war der Schnellkochtopf. Als Nächstes lassen wir Milliarden winziger Mitarbeiter die Arbeit machen. Nächster Halt: die biologische Nebenlinie.",
      v: { en: "Outro with Resti", de: "Abspann mit Resti" } },
  ],
  quiz: [
    { q: { en: "What is the main advantage of hydrothermal processes over pyrolysis and gasification?", de: "Was ist der Hauptvorteil hydrothermaler Verfahren gegenüber Pyrolyse und Vergasung?" },
      o: [{ en: "They need no pressure", de: "Sie brauchen keinen Druck" }, { en: "They treat wet feed directly, without a drying step", de: "Sie verarbeiten nassen Einsatzstoff direkt, ohne Trocknung" }, { en: "They produce electricity directly", de: "Sie erzeugen direkt Strom" }, { en: "They work at room temperature", de: "Sie arbeiten bei Raumtemperatur" }],
      a: 1, e: { en: "Hot pressurised water is the reaction medium, so sludge, food waste and algae can go in wet.", de: "Heißes Wasser unter Druck ist das Reaktionsmedium, also können Schlamm, Speisereste und Algen nass hinein." } },
    { q: { en: "What is the target product of HTC?", de: "Was ist das Zielprodukt der HTC?" },
      o: [{ en: "A liquid biocrude", de: "Ein flüssiges Biocrude" }, { en: "Syngas", de: "Synthesegas" }, { en: "A solid, coal-like hydrochar", de: "Eine feste, kohleähnliche Hydrokohle" }, { en: "Biodiesel", de: "Biodiesel" }],
      a: 2, e: { en: "HTC is the milder process and keeps 90 to 99% of the carbon in a solid. HTL targets the liquid.", de: "HTC ist das mildere Verfahren und hält 90 bis 99 % des Kohlenstoffs im Feststoff. HTL zielt auf die Flüssigkeit." } },
    { q: { en: "Which step is unwanted in HTL but desired in HTC?", de: "Welcher Schritt ist bei HTL unerwünscht, bei HTC aber gewollt?" },
      o: [{ en: "Depolymerisation", de: "Depolymerisation" }, { en: "Repolymerisation", de: "Repolymerisation" }, { en: "Distillation", de: "Destillation" }, { en: "Filtration", de: "Filtration" }],
      a: 1, e: { en: "Repolymerisation forms char. That is a loss when you want oil, and the goal when you want hydrochar.", de: "Die Repolymerisation bildet Koks. Das ist ein Verlust, wenn man Öl will, und das Ziel, wenn man Hydrokohle will." } },
    { q: { en: "What does transesterification produce from a triglyceride and three methanol?", de: "Was entsteht bei der Umesterung aus einem Triglycerid und drei Methanol?" },
      o: [{ en: "Ethanol and CO₂", de: "Ethanol und CO₂" }, { en: "Glycerol and three fatty acid methyl esters (biodiesel)", de: "Glycerin und drei Fettsäuremethylester (Biodiesel)" }, { en: "Methane and water", de: "Methan und Wasser" }, { en: "Soap only", de: "Nur Seife" }],
      a: 1, e: { en: "Triglyceride + 3 CH₃OH → glycerol + 3 FAME. Soap is the unwanted side product when water and free fatty acids are present.", de: "Triglycerid + 3 CH₃OH → Glycerin + 3 FAME. Seife ist das unerwünschte Nebenprodukt, wenn Wasser und freie Fettsäuren vorhanden sind." } },
    { q: { en: "Which of these is least mature?", de: "Welches dieser Verfahren ist am wenigsten ausgereift?" },
      o: [{ en: "Biodiesel production", de: "Biodieselproduktion" }, { en: "HTC", de: "HTC" }, { en: "HTL", de: "HTL" }, { en: "They are all at TRL 9", de: "Alle stehen bei TRL 9" }],
      a: 2, e: { en: "Biodiesel and HTC are at TRL 9. HTL sits at 6 to 8, mostly at demonstration scale.", de: "Biodiesel und HTC stehen bei TRL 9. HTL liegt bei 6 bis 8, überwiegend im Demonstrationsmaßstab." } },
  ],
};

const vessel = (x, col) => `<rect x="${x}" y="150" width="180" height="250" rx="90" class="fd ln"/><rect x="${x + 4}" y="270" width="172" height="126" rx="80" class="${col}" opacity=".35"/>${dots(x + 30, x + 150, 290, 380, 10, "fw rise", 4, x)}<circle cx="${x + 90}" cy="120" r="26" class="fd ln"/><g class="spin slow" style="transform-origin:${x + 90}px 120px;transform-box:view-box"><path class="ln mt" d="M${x + 90} 120v-18" stroke-width="3"/></g>`;
const zig = (x, y, n = 5) => { let d = `M${x} ${y}`; for (let i = 0; i < n; i++) d += `l14 ${i % 2 ? 10 : -10}`; return d; };

SCENES[5] = () => ({
  svg: `${DEFS}${locator(2, "0")}
  <g data-b="1">
    ${vessel(150, "fh")}${vessel(560, "fgrey")}
    ${tx(240, 86, "HTL", "HTL", "big", "middle")}${tx(650, 86, "HTC", "HTC", "big", "middle")}
    ${tx(240, 430, "250–550 °C, 50–250 bar", "250–550 °C, 50–250 bar", "h", "middle")}${tx(650, 430, "about 200 °C, 20 bar", "rund 200 °C, 20 bar", "h", "middle")}
    ${arrow("M240 444v34", "ln mt")}${arrow("M650 444v34", "ln mt")}
    <path class="fh" d="M240 486c-12 16-12 28 0 28s12-12 0-28z"/>${tx(262, 508, "Liquid biocrude", "Flüssiges Biocrude", "h mint")}
    <g class="fgrey"><rect x="622" y="492" width="22" height="12" rx="6"/><rect x="648" y="492" width="22" height="12" rx="6"/><rect x="635" y="506" width="22" height="12" rx="6"/></g>${tx(682, 508, "Solid hydrochar", "Feste Hydrokohle", "h mint")}
    ${tx(445, 250, "Wet in:", "Nass rein:", "h", "middle")}${tx(445, 274, "sludge, food waste, algae", "Schlamm, Speisereste, Algen", "m", "middle")}
    ${arrow("M400 300h-62", "ln")}${arrow("M490 300h62", "ln")}
  </g>
  <g data-b="2">
    ${box(60, 200, 190, 110, "1 Depolymerisation", "1 Depolymerisation", "big molecules break", "große Moleküle brechen")}
    ${box(275, 200, 190, 110, "2 Dehydration", "2 Dehydratisierung", "− H₂O, less oxygen", "− H₂O, weniger Sauerstoff")}
    ${box(490, 200, 190, 110, "3 Decarboxylation", "3 Decarboxylierung", "− CO₂", "− CO₂")}
    <rect x="705" y="200" width="200" height="110" rx="8" class="fm"/><text x="805" y="250" text-anchor="middle" class="h" style="fill:#161616">${L("4 Repolymerisation", "4 Repolymerisation")}</text><text x="805" y="272" text-anchor="middle" style="fill:#161616;font-size:11.5px">${L("fragments recombine", "Bruchstücke verbinden sich")}</text>
    ${arrow("M250 255h20", "ln")}${arrow("M465 255h20", "ln")}${arrow("M680 255h20", "ln")}
    ${tx(805, 350, "HTL: unwanted char", "HTL: unerwünschter Koks", "h", "middle")}${tx(805, 376, "HTC: the whole point", "HTC: der ganze Sinn", "h mint", "middle")}
    ${tx(60, 420, "Hydrochar keeps 90–99% of the carbon", "Hydrokohle behält 90–99 % des Kohlenstoffs", "big")}
  </g>
  <g data-b="3">
    <path class="ln" d="M150 190v160M150 200h30M150 270h30M150 340h30" stroke-width="3"/>
    <path class="ln mt" d="${zig(184, 200)}"/><path class="ln mt" d="${zig(184, 270)}"/><path class="ln mt" d="${zig(184, 340)}"/>
    ${tx(200, 400, "Triglyceride", "Triglycerid", "h", "middle")}
    ${tx(310, 280, "+", "+", "big", "middle")}
    <g class="bob">${[230, 270, 310].map((y) => `<circle cx="372" cy="${y}" r="13" class="fd ln"/><text x="372" y="${y + 4}" text-anchor="middle" style="font-size:9px">MeOH</text>`).join("")}</g>
    ${tx(372, 400, "3 methanol", "3 Methanol", "h", "middle")}
    ${arrow("M430 270h110", "ln")}${tx(485, 256, "base catalyst", "basischer Katalysator", "m", "middle")}${tx(485, 294, "40–65 °C", "40–65 °C", "m", "middle")}
    <path class="ln" d="M590 190v160M590 200h22M590 270h22M590 340h22" stroke-width="3"/>${tx(600, 400, "Glycerol", "Glycerin", "h", "middle")}
    ${tx(660, 280, "+", "+", "big", "middle")}
    <g class="pulse"><path class="ln mt" d="${zig(720, 200)}"/><path class="ln mt" d="${zig(720, 270)}"/><path class="ln mt" d="${zig(720, 340)}"/><circle cx="712" cy="200" r="6" class="fm"/><circle cx="712" cy="270" r="6" class="fm"/><circle cx="712" cy="340" r="6" class="fm"/></g>
    ${tx(760, 400, "3 FAME = biodiesel", "3 FAME = Biodiesel", "h mint", "middle")}
  </g>`,
  html: `${intro("The wet side line", "Die nasse Nebenlinie", "Stop 5: HTL, HTC and biodiesel", "Station 5: HTL, HTC und Biodiesel")}
  <div class="ov tl" data-b="2" style="padding:3.5cqw"><h5>${L("Four steps in hot, pressurised water", "Vier Schritte in heißem Wasser unter Druck")}</h5></div>
  <div class="ov tl" data-b="3" style="padding:3.5cqw;gap:1.2cqw"><h5>${L("Biodiesel: transesterification", "Biodiesel: Umesterung")}</h5><div class="fxs"><span class="fx">${L("Triglyceride", "Triglycerid")} + 3 CH₃OH → ${L("glycerol", "Glycerin")} + 3 FAME</span></div></div>
  ${tiles(4, [["≈ 50", L("bn litres", "Mrd. Liter"), L("biodiesel worldwide in 2024", "Biodiesel weltweit 2024")], ["40–65", "°C", L("biodiesel reaction temperature", "Reaktionstemperatur Biodiesel")], ["2010", "", L("HTC commercial since then (Ingelia, Spain)", "HTC seitdem kommerziell (Ingelia, Spanien)")], ["6–8", "TRL", L("HTL: mostly demonstration scale", "HTL: überwiegend Demonstrationsmaßstab")]])}
  ${proscons(5, [L("No drying step for wet feed", "Kein Trocknungsschritt für nassen Einsatzstoff"), L("Storable solid or liquid fuel", "Lagerfähiger fester oder flüssiger Brennstoff"), L("Waste oil becomes a diesel substitute", "Altöl wird zum Dieselersatz")], [L("High-pressure equipment is expensive", "Hochdrucktechnik ist teuer"), L("Biodiesel is sensitive to water and free fatty acids", "Biodiesel ist empfindlich gegen Wasser und freie Fettsäuren"), L("Waste oil supply caps the scale", "Das Altölangebot begrenzt die Größe")])}
  <div class="ov" data-b="6" style="gap:1.2cqw">${trlRow("Biodiesel", 9, 9)}${trlRow("HTC", 9, 9)}${trlRow("HTL", 6, 8)}<div class="verdict" style="margin-top:1.4cqw"><q>${L("Does EEW use it?", "Nutzt EEW das?")}</q><strong>${L("No public sign of it", "Öffentlich nicht erkennbar")}</strong><span>${L("Wet sewage sludge goes into fluidized bed mono-incineration instead.", "Nasser Klärschlamm geht stattdessen in die Wirbelschicht-Monoverbrennung.")}</span></div></div>
  ${outro(7, "Next stop: the biological side line", "Nächster Halt: Nebenlinie Biologie", "Billions of tiny employees are waiting.", "Milliarden winziger Mitarbeiter warten schon.")}`,
  focus: {},
});

COURSE[6] = {
  goals: [
    { en: "Walk through the four stages of anaerobic digestion and write both methane-forming reactions.", de: "Die vier Stufen der Vergärung durchgehen und beide methanbildenden Reaktionen aufschreiben." },
    { en: "Explain how landfill gas capture and bioethanol fermentation relate to digestion, and where each stands commercially.", de: "Erklären, wie Deponiegasfassung und Bioethanol-Fermentation mit der Vergärung zusammenhängen und wo sie kommerziell stehen." },
    { fun: 1, en: "Feel genuine respect for a microbe whose entire career is eating vinegar and burping methane.", de: "Ehrlichen Respekt für eine Mikrobe empfinden, deren ganze Karriere darin besteht, Essig zu essen und Methan zu rülpsen." },
  ],
  eew: noEew("Digestion plants, landfills and bioethanol production do not appear in EEW’s public plant portfolio. Incineration is, in fact, the route that keeps organic waste out of landfills and so avoids landfill methane in the first place.", "Vergärungsanlagen, Deponien und Bioethanolproduktion tauchen im öffentlichen Anlagenportfolio von EEW nicht auf. Die Verbrennung ist vielmehr der Weg, der Organik von der Deponie fernhält und Deponiemethan gar nicht erst entstehen lässt."),
  src: ["db", "eewShort", "eewFacts"],
  beats: [
    { en: "Welcome to the biological side line. No fire, no pressure. Just microbes, warmth and patience. This is for wet organic waste: food scraps, sludge, manure.",
      de: "Willkommen auf der biologischen Nebenlinie. Kein Feuer, kein Druck. Nur Mikroben, Wärme und Geduld. Das hier ist für nassen organischen Abfall: Speisereste, Schlamm, Gülle.",
      v: { en: "Line locator, stage 2", de: "Linienanzeige, Stufe 2" } },
    { en: "The star is anaerobic digestion. In a sealed, stirred tank without oxygen, microbes break the waste down. Out comes biogas, forty five to seventy five percent methane, and a nutrient rich digestate for fertiliser. The tank is kept cosy: thirty to thirty eight degrees, or fifty to sixty for the fast and fussy version.",
      de: "Der Star ist die Vergärung. In einem geschlossenen, gerührten Tank ohne Sauerstoff bauen Mikroben den Abfall ab. Heraus kommen Biogas mit fünfundvierzig bis fünfundsiebzig Prozent Methan und ein nährstoffreicher Gärrest als Dünger. Der Tank wird kuschelig gehalten: dreißig bis achtunddreißig Grad, oder fünfzig bis sechzig für die schnelle, empfindliche Variante.",
      v: { en: "Stirred digester, biogas and digestate", de: "Gerührter Fermenter, Biogas und Gärrest" } },
    { en: "It is a relay race in four legs. Hydrolysis: enzymes cut big molecules into sugars, amino acids and fatty acids. Acidogenesis: bacteria ferment those into acids. Acetogenesis: the acids become acetate and hydrogen. And methanogenesis: one team turns carbon dioxide and four hydrogen into methane and water. The other splits acetic acid into methane and carbon dioxide. That second route makes about two thirds of the methane.",
      de: "Es ist ein Staffellauf in vier Etappen. Hydrolyse: Enzyme zerschneiden große Moleküle in Zucker, Aminosäuren und Fettsäuren. Acidogenese: Bakterien vergären diese zu Säuren. Acetogenese: Aus den Säuren werden Acetat und Wasserstoff. Und Methanogenese: Ein Team macht aus Kohlendioxid und vier Wasserstoff Methan und Wasser. Das andere spaltet Essigsäure in Methan und Kohlendioxid. Dieser zweite Weg liefert etwa zwei Drittel des Methans.",
      v: { en: "Four stages; CO₂ + 4 H₂ → CH₄ + 2 H₂O; CH₃COOH → CH₄ + CO₂", de: "Vier Stufen; CO₂ + 4 H₂ → CH₄ + 2 H₂O; CH₃COOH → CH₄ + CO₂" } },
    { en: "The same biology happens in every landfill, just slowly and out of control. Landfill gas capture drills wells into the waste, pulls a vacuum and collects the gas, forty five to sixty percent methane, for a flare or an engine. A landfill keeps producing for twenty years and more. And even flaring is a big climate win over letting methane escape.",
      de: "Dieselbe Biologie läuft in jeder Deponie ab, nur langsam und unkontrolliert. Die Deponiegasfassung bohrt Brunnen in den Abfall, legt Unterdruck an und sammelt das Gas, fünfundvierzig bis sechzig Prozent Methan, für eine Fackel oder einen Motor. Eine Deponie produziert zwanzig Jahre und länger. Und schon das Abfackeln ist ein großer Klimagewinn gegenüber entweichendem Methan.",
      v: { en: "Landfill with gas wells, flare and engine", de: "Deponie mit Gasbrunnen, Fackel und Motor" } },
    { en: "Third member of the family: fermentation to bioethanol. Yeast turns one glucose into two ethanol and two carbon dioxide. Distillation gets you to ninety five percent, where water and ethanol refuse to separate. A molecular sieve removes the rest. From sugar and starch this is routine. From woody waste it is still expensive.",
      de: "Drittes Familienmitglied: die Fermentation zu Bioethanol. Hefe macht aus einer Glucose zwei Ethanol und zwei Kohlendioxid. Die Destillation schafft fünfundneunzig Prozent, dann weigern sich Wasser und Ethanol, sich zu trennen. Ein Molekularsieb entfernt den Rest. Aus Zucker und Stärke ist das Routine. Aus holzigem Abfall ist es noch teuer.",
      v: { en: "C₆H₁₂O₆ → 2 C₂H₅OH + 2 CO₂; fermenter, column, sieve", de: "C₆H₁₂O₆ → 2 C₂H₅OH + 2 CO₂; Fermenter, Kolonne, Sieb" } },
    { en: "The numbers. The world produced about one point seven six exajoules of biogas in twenty twenty three, roughly half of it in Europe. Digestion takes four to more than sixty days, so the tanks are big. And the microbes only work at a pH between six and a half and eight point two.",
      de: "Die Zahlen. Die Welt hat zweitausenddreiundzwanzig rund eins Komma sieben sechs Exajoule Biogas erzeugt, etwa die Hälfte davon in Europa. Die Vergärung dauert vier bis über sechzig Tage, also sind die Tanks groß. Und die Mikroben arbeiten nur bei einem pH-Wert zwischen sechseinhalb und acht Komma zwei.",
      v: { en: "Four key figures", de: "Vier Kennzahlen" } },
    { en: "The upside: organic waste stays out of landfills, the gas can be stored and upgraded to biomethane, and the nutrients go back to the fields. The downside: the process is touchy, one acid build up can sour the tank, plastics and grit get in the way, and the raw gas contains corrosive hydrogen sulfide.",
      de: "Die Vorteile: Organik bleibt von der Deponie fern, das Gas lässt sich speichern und zu Biomethan aufbereiten, und die Nährstoffe gehen zurück aufs Feld. Die Nachteile: Der Prozess ist empfindlich, eine Säureanreicherung kann den Tank kippen lassen, Plastik und Sand stören, und das Rohgas enthält korrosiven Schwefelwasserstoff.",
      v: { en: "Pros and cons", de: "Vor- und Nachteile" } },
    { en: "Readiness: digestion, landfill gas and classic bioethanol are all at nine. Cellulosic ethanol from waste is at six to seven. And EEW? No public sign of it. Then again, incineration keeps organics out of landfills, so that methane never forms.",
      de: "Reifegrad: Vergärung, Deponiegas und klassisches Bioethanol stehen alle bei neun. Zellulose-Ethanol aus Abfall liegt bei sechs bis sieben. Und EEW? Öffentlich nicht erkennbar. Andererseits hält die Verbrennung Organik von der Deponie fern, sodass dieses Methan gar nicht erst entsteht.",
      v: { en: "TRL ranges, EEW verdict card", de: "TRL-Bereiche, EEW-Antwortkarte" } },
    { en: "That completes stage two. Every branch ends with something hot or something burnable. Time to make money from it. Next stop: boiler and turbine.",
      de: "Damit ist Stufe zwei komplett. Jeder Abzweig endet mit etwas Heißem oder etwas Brennbarem. Zeit, damit Geld zu verdienen. Nächster Halt: Kessel und Turbine.",
      v: { en: "Outro with Resti", de: "Abspann mit Resti" } },
  ],
  quiz: [
    { q: { en: "In which order do the four stages of anaerobic digestion run?", de: "In welcher Reihenfolge laufen die vier Stufen der Vergärung ab?" },
      o: [{ en: "Hydrolysis, acidogenesis, acetogenesis, methanogenesis", de: "Hydrolyse, Acidogenese, Acetogenese, Methanogenese" }, { en: "Methanogenesis, hydrolysis, acetogenesis, acidogenesis", de: "Methanogenese, Hydrolyse, Acetogenese, Acidogenese" }, { en: "Acidogenesis, hydrolysis, methanogenesis, acetogenesis", de: "Acidogenese, Hydrolyse, Methanogenese, Acetogenese" }, { en: "Acetogenesis, acidogenesis, hydrolysis, methanogenesis", de: "Acetogenese, Acidogenese, Hydrolyse, Methanogenese" }],
      a: 0, e: { en: "Big molecules are cut up, fermented to acids, converted to acetate and hydrogen, and finally turned into methane.", de: "Große Moleküle werden zerlegt, zu Säuren vergoren, in Acetat und Wasserstoff umgewandelt und schließlich zu Methan." } },
    { q: { en: "Which reaction produces about two thirds of the methane?", de: "Welche Reaktion liefert etwa zwei Drittel des Methans?" },
      o: [{ en: "CO₂ + 4 H₂ → CH₄ + 2 H₂O", de: "CO₂ + 4 H₂ → CH₄ + 2 H₂O" }, { en: "CH₃COOH → CH₄ + CO₂", de: "CH₃COOH → CH₄ + CO₂" }, { en: "C + O₂ → CO₂", de: "C + O₂ → CO₂" }, { en: "C₆H₁₂O₆ → 2 C₂H₅OH + 2 CO₂", de: "C₆H₁₂O₆ → 2 C₂H₅OH + 2 CO₂" }],
      a: 1, e: { en: "The acetoclastic route splits acetic acid. The hydrogenotrophic route (CO₂ + 4 H₂) supplies the rest.", de: "Der acetoklastische Weg spaltet Essigsäure. Der hydrogenotrophe Weg (CO₂ + 4 H₂) liefert den Rest." } },
    { q: { en: "Why is even flaring landfill gas a climate win?", de: "Warum ist schon das Abfackeln von Deponiegas ein Klimagewinn?" },
      o: [{ en: "Because flares produce oxygen", de: "Weil Fackeln Sauerstoff erzeugen" }, { en: "Because burning turns methane, a potent greenhouse gas, into CO₂", de: "Weil die Verbrennung Methan, ein starkes Treibhausgas, in CO₂ umwandelt" }, { en: "Because it cools the landfill", de: "Weil es die Deponie kühlt" }, { en: "Because it stops the microbes", de: "Weil es die Mikroben stoppt" }],
      a: 1, e: { en: "Methane warms far more per molecule than CO₂. Using the gas for energy is better still.", de: "Methan erwärmt pro Molekül deutlich stärker als CO₂. Das Gas energetisch zu nutzen ist noch besser." } },
    { q: { en: "Why does distillation of ethanol stop at about 95%?", de: "Warum endet die Destillation von Ethanol bei etwa 95 %?" },
      o: [{ en: "The yeast dies", de: "Die Hefe stirbt" }, { en: "Ethanol and water form an azeotrope", de: "Ethanol und Wasser bilden ein Azeotrop" }, { en: "The column melts", de: "Die Kolonne schmilzt" }, { en: "It is forbidden by law", de: "Es ist gesetzlich verboten" }],
      a: 1, e: { en: "At the azeotrope, liquid and vapour have the same composition. A molecular sieve removes the remaining water.", de: "Am azeotropen Punkt haben Flüssigkeit und Dampf dieselbe Zusammensetzung. Ein Molekularsieb entfernt das restliche Wasser." } },
    { q: { en: "What can make a digester “go sour”?", de: "Was kann einen Fermenter „kippen“ lassen?" },
      o: [{ en: "Too much stirring", de: "Zu viel Rühren" }, { en: "Acids building up faster than the methanogens consume them", de: "Säuren, die sich schneller anreichern, als die Methanbildner sie abbauen" }, { en: "Too much methane", de: "Zu viel Methan" }, { en: "Sunlight", de: "Sonnenlicht" }],
      a: 1, e: { en: "The stages depend on each other. If the pH drops below about 6.5, methane formation stalls.", de: "Die Stufen hängen voneinander ab. Fällt der pH-Wert unter etwa 6,5, kommt die Methanbildung zum Erliegen." } },
  ],
};

SCENES[6] = () => ({
  svg: `${DEFS}${locator(2, "0")}
  <g data-b="1">
    <path class="ln" d="M300 440V210q180-110 360 0v230z"/><path class="fg" d="M304 436V270h352v166z" opacity=".7"/>
    <path class="ln" d="M480 150v230"/><g class="spin slow" style="transform-origin:480px 380px;transform-box:view-box"><path class="ln" d="M420 380h120M480 350v60" stroke-width="3"/></g>
    ${dots(320, 640, 290, 420, 18, "fm rise", 4, 13)}
    <path class="ln mt flow" d="M560 168V100h160"/>${tx(730, 96, "Biogas", "Biogas", "big mint")}${tx(730, 120, "45–75% methane", "45–75 % Methan", "m")}
    ${arrow("M150 330h140", "ln")}${tx(150, 312, "Wet organic waste", "Nasser organischer Abfall", "h")}
    ${arrow("M660 410h120", "ln")}${tx(680, 392, "Digestate: fertiliser", "Gärrest: Dünger", "h")}
    ${tx(480, 480, "No oxygen, 30–38 °C or 50–60 °C", "Kein Sauerstoff, 30–38 °C oder 50–60 °C", "h", "middle")}
  </g>
  <g data-b="2">
    ${box(50, 150, 195, 110, "1 Hydrolysis", "1 Hydrolyse", "polymers to monomers", "Polymere zu Monomeren")}
    ${box(265, 150, 195, 110, "2 Acidogenesis", "2 Acidogenese", "monomers to acids", "Monomere zu Säuren")}
    ${box(480, 150, 195, 110, "3 Acetogenesis", "3 Acetogenese", "acids to acetate + H₂", "Säuren zu Acetat + H₂")}
    <rect x="695" y="150" width="215" height="110" rx="8" class="fm"/><text x="802" y="200" text-anchor="middle" class="h" style="fill:#161616">${L("4 Methanogenesis", "4 Methanogenese")}</text><text x="802" y="222" text-anchor="middle" style="fill:#161616;font-size:11.5px">${L("methane at last", "endlich Methan")}</text>
    ${arrow("M245 205h16", "ln")}${arrow("M460 205h16", "ln")}${arrow("M675 205h16", "ln")}
    <g class="bob">${resti(120, 420, 2.2)}</g>
  </g>
  <g data-b="3">
    <path class="ln dim" d="M40 430h880"/>
    <path class="fg" d="M90 430q120-170 330-170t330 170z"/><path class="ln" d="M90 430q120-170 330-170t330 170"/>
    <path class="ln" d="M250 250v150M420 220v190M590 250v150" stroke-width="3"/><path class="ln mt flow" d="M250 250V190h520M420 220v-30M590 250v-60"/>
    ${dots(140, 700, 330, 420, 14, "fm rise", 4, 21)}
    <path class="ln" d="M770 190v90"/><rect x="750" y="280" width="40" height="60" class="fd ln"/>${flame(770, 280, 1.4)}
    <rect x="830" y="300" width="80" height="60" rx="6" class="fd ln"/><g class="spin"><path class="ln mt" d="M870 316v28M856 330h28"/></g><path class="ln mt flow" d="M770 190h100v110"/>
    ${tx(770, 366, "Flare", "Fackel", "h", "middle")}${tx(870, 384, "Engine", "Motor", "h", "middle")}
    ${tx(420, 470, "Gas wells under vacuum", "Gasbrunnen unter Unterdruck", "h", "middle")}${tx(420, 494, "45–60% methane, for 20 years and more", "45–60 % Methan, 20 Jahre und länger", "m", "middle")}
  </g>
  <g data-b="4">
    <path class="ln" d="M90 420V260q70-50 140 0v160z"/><path class="fh" d="M94 416V300h132v116z" opacity=".5"/>${dots(104, 216, 310, 410, 8, "fw rise", 4, 2)}
    ${tx(160, 450, "Fermenter", "Fermenter", "h", "middle")}${tx(160, 472, "yeast at work", "Hefe bei der Arbeit", "m", "middle")}
    ${arrow("M230 340h110", "ln")}
    <rect x="350" y="170" width="70" height="250" rx="8" class="fd ln"/><path class="ln dim" d="M350 220h70M350 270h70M350 320h70M350 370h70"/>${dots(360, 410, 200, 400, 6, "fm rise", 3, 5)}
    ${tx(385, 450, "Distillation", "Destillation", "h", "middle")}${tx(385, 472, "up to 95%", "bis 95 %", "h mint", "middle")}
    ${arrow("M420 200h130", "ln")}
    <rect x="560" y="160" width="110" height="90" rx="8" class="fd ln"/><path class="ln dim" d="M574 176h82M574 192h82M574 208h82M574 224h82" stroke-dasharray="3 6"/>
    ${tx(615, 280, "Molecular sieve", "Molekularsieb", "h", "middle")}
    ${arrow("M670 205h100", "ln mt")}${tx(780, 200, "> 99.5%", "> 99,5 %", "big mint")}${tx(780, 224, "fuel ethanol", "Kraftstoff-Ethanol", "m")}
  </g>`,
  html: `${intro("The biological side line", "Nebenlinie Biologie", "Stop 6: digestion, landfill gas, bioethanol", "Station 6: Vergärung, Deponiegas, Bioethanol")}
  <div class="ov tl" data-b="1" style="padding:3.5cqw"><h5>${L("Anaerobic digestion", "Vergärung")}</h5></div>
  <div class="ov tl" data-b="2" style="padding:3.5cqw"><h5>${L("A relay race in four legs", "Ein Staffellauf in vier Etappen")}</h5></div>
  <div class="ov right" data-b="2" style="padding:3cqw 3.5cqw 6cqw;gap:1cqw;justify-content:flex-end"><span class="fx ghost">CO₂ + 4 H₂ → CH₄ + 2 H₂O</span><span class="fx">CH₃COOH → CH₄ + CO₂ <small style="font-weight:500">≈ ⅔</small></span></div>
  <div class="ov tl" data-b="3" style="padding:3.5cqw"><h5>${L("Landfill gas: the same biology, uncontrolled", "Deponiegas: dieselbe Biologie, unkontrolliert")}</h5></div>
  <div class="ov tl" data-b="4" style="padding:3.5cqw;gap:1.2cqw"><h5>${L("Fermentation to bioethanol", "Fermentation zu Bioethanol")}</h5><div class="fxs"><span class="fx">C₆H₁₂O₆ → 2 C₂H₅OH + 2 CO₂</span></div></div>
  ${tiles(5, [["1.76".replace(".", L(".", ",")), "EJ", L("biogas worldwide in 2023, about half in Europe", "Biogas weltweit 2023, etwa die Hälfte in Europa")], ["4–60+", L("days", "Tage"), L("retention time in the digester", "Verweilzeit im Fermenter")], ["6.5–8.2".replace(/\./g, L(".", ",")), "pH", L("the window the microbes need", "das Fenster, das die Mikroben brauchen")], ["≈ ⅔", "", L("of the methane comes from acetic acid", "des Methans stammen aus Essigsäure")]])}
  ${proscons(6, [L("Keeps organics out of landfills", "Hält Organik von der Deponie fern"), L("Storable gas, upgradable to biomethane", "Speicherbares Gas, aufbereitbar zu Biomethan"), L("Nutrients return to the fields", "Nährstoffe gehen zurück aufs Feld")], [L("Sensitive to pH and temperature swings", "Empfindlich gegen pH- und Temperaturschwankungen"), L("Long retention times, large tanks", "Lange Verweilzeiten, große Tanks"), L("Raw gas contains corrosive H₂S", "Rohgas enthält korrosives H₂S")])}
  <div class="ov" data-b="7" style="gap:1.2cqw">${trlRow(L("Anaerobic digestion", "Vergärung"), 9, 9)}${trlRow(L("Landfill gas capture", "Deponiegasfassung"), 9, 9)}${trlRow(L("Cellulosic ethanol", "Zellulose-Ethanol"), 6, 7)}<div class="verdict" style="margin-top:1.4cqw"><q>${L("Does EEW use it?", "Nutzt EEW das?")}</q><strong>${L("No public sign of it", "Öffentlich nicht erkennbar")}</strong><span>${L("Incineration keeps organics out of landfills, so landfill methane never forms.", "Die Verbrennung hält Organik von der Deponie fern, Deponiemethan entsteht so gar nicht erst.")}</span></div></div>
  ${outro(8, "Next stop: boiler & turbine", "Nächster Halt: Kessel & Turbine", "Stage 2 is complete. Time to make steam.", "Stufe 2 ist komplett. Zeit, Dampf zu machen.")}`,
  focus: {},
});

/* ---------- stations 7 and 8 ---------- */
STATIONS[7].live = true; STATIONS[8].live = true;
const stageIntro = (n) => locator(n, "0");
const bolt = (x, y) => `<path class="fm" d="M${x} ${y}l-12 20h9l-5 16 16-22h-9l6-14z"/>`;

COURSE[7] = {
  goals: [
    { en: "Trace the steam cycle from boiler to turbine to condenser and back, and name what each part does.", de: "Den Dampfkreislauf vom Kessel über die Turbine zum Kondensator und zurück verfolgen und benennen, was jedes Teil tut." },
    { en: "Explain why chlorine forces waste plants to run cooler steam than coal plants, and what that costs in efficiency.", de: "Erklären, warum Chlor Abfallanlagen zu kühlerem Dampf zwingt als Kohlekraftwerke und was das an Wirkungsgrad kostet." },
    { fun: 1, en: "Develop a strong emotional opinion about superheater corrosion.", de: "Eine ausgeprägte emotionale Meinung zur Überhitzerkorrosion entwickeln." },
  ],
  eew: {
    a: { en: "Yes, at every plant", de: "Ja, in jeder Anlage" },
    p: { en: "Steam turbines are how EEW’s plants turn heat into products. The group describes its output as electricity, district heating and process steam for neighbouring industry.", de: "Mit Dampfturbinen machen die EEW-Anlagen aus Wärme Produkte. Die Gruppe beschreibt ihre Erzeugnisse als Strom, Fernwärme und Prozessdampf für benachbarte Industrie." },
    src: ["eewShort", "eewFacts"],
  },
  src: ["db", "eewShort", "eewFacts"],
  beats: [
    { en: "Back on the main line. We have made heat. Now we turn it into something you can sell. Welcome to stage three: energy recovery, starting with the classic, boiler and steam turbine.",
      de: "Zurück auf der Hauptlinie. Wir haben Wärme erzeugt. Jetzt machen wir daraus etwas, das sich verkaufen lässt. Willkommen in Stufe drei: Energienutzung, beginnend mit dem Klassiker, Kessel und Dampfturbine.",
      v: { en: "Line locator, stage 3", de: "Linienanzeige, Stufe 3" } },
    { en: "It is a closed loop called the Rankine cycle. In the boiler, hot flue gas turns water into steam and superheats it. The steam expands through a turbine and spins a generator. A condenser turns the spent steam back into water, and a pump sends it round again.",
      de: "Es ist ein geschlossener Kreislauf, der Rankine-Prozess. Im Kessel macht heißes Rauchgas aus Wasser Dampf und überhitzt ihn. Der Dampf entspannt sich in einer Turbine und treibt einen Generator an. Ein Kondensator macht aus dem verbrauchten Dampf wieder Wasser, und eine Pumpe schickt es erneut auf die Runde.",
      v: { en: "Rankine cycle: boiler, turbine, generator, condenser, pump", de: "Rankine-Prozess: Kessel, Turbine, Generator, Kondensator, Pumpe" } },
    { en: "Here is the surprise. Waste plants run their steam much cooler than coal plants: typically around four hundred degrees and forty bar. Even the best in class, like Amsterdam, reach only four hundred forty to four hundred eighty degrees. The reason has two letters: C L. Waste flue gas carries four hundred to six hundred parts per million hydrogen chloride, about twenty times as much as coal.",
      de: "Jetzt die Überraschung. Abfallanlagen fahren ihren Dampf viel kühler als Kohlekraftwerke: typisch rund vierhundert Grad und vierzig Bar. Selbst die Besten, etwa Amsterdam, erreichen nur vierhundertvierzig bis vierhundertachtzig Grad. Der Grund hat zwei Buchstaben: C L. Rauchgas aus Abfall enthält vierhundert bis sechshundert p p m Chlorwasserstoff, etwa zwanzigmal so viel wie bei Kohle.",
      v: { en: "Four key figures on steam conditions", de: "Vier Kennzahlen zu den Dampfparametern" } },
    { en: "Look at a superheater tube up close. Normally a thin oxide layer protects the steel. But chloride salts settle on the tube and melt when the metal gets hotter than about four hundred degrees. Chlorine sneaks through the oxide layer, reacts with the iron to iron chloride, and that evaporates. The chlorine is released and attacks again. The hotter the tube, the faster it is eaten.",
      de: "Schaut euch ein Überhitzerrohr aus der Nähe an. Normalerweise schützt eine dünne Oxidschicht den Stahl. Aber Chloridsalze lagern sich auf dem Rohr ab und schmelzen, wenn das Metall heißer wird als etwa vierhundert Grad. Chlor schleicht sich durch die Oxidschicht, reagiert mit dem Eisen zu Eisenchlorid, und das verdampft. Das Chlor wird wieder frei und greift erneut an. Je heißer das Rohr, desto schneller wird es gefressen.",
      v: { en: "Tube wall, oxide scale, chloride deposit; Fe + Cl₂ → FeCl₂", de: "Rohrwand, Oxidschicht, Chloridbelag; Fe + Cl₂ → FeCl₂" } },
    { en: "Cooler steam means lower efficiency. A waste plant turns about twenty to twenty five percent of the energy into electricity, above thirty with the best designs. That is five hundred to six hundred kilowatt hours per tonne. A coal plant manages thirty to thirty five percent or more.",
      de: "Kühlerer Dampf bedeutet weniger Wirkungsgrad. Eine Abfallanlage macht etwa zwanzig bis fünfundzwanzig Prozent der Energie zu Strom, mit den besten Konzepten über dreißig. Das sind fünfhundert bis sechshundert Kilowattstunden pro Tonne. Ein Kohlekraftwerk schafft dreißig bis fünfunddreißig Prozent oder mehr.",
      v: { en: "Four key figures on efficiency", de: "Vier Kennzahlen zum Wirkungsgrad" } },
    { en: "But there is a way to win it back: use the heat. Take steam out of the turbine for a factory next door, and send the rest into a district heating network. With combined heat and power, seventy five to ninety percent of the energy does useful work.",
      de: "Aber es gibt einen Weg, das zurückzuholen: die Wärme nutzen. Man entnimmt der Turbine Dampf für die Fabrik nebenan und schickt den Rest in ein Fernwärmenetz. Mit Kraft-Wärme-Kopplung leisten fünfundsiebzig bis neunzig Prozent der Energie nützliche Arbeit.",
      v: { en: "Turbine with process steam and district heat", de: "Turbine mit Prozessdampf und Fernwärme" } },
    { en: "The upside: proven technology, power around the clock, and heat that replaces gas boilers. The downside: corrosion limits the steam temperature, electrical efficiency stays modest, and you need a heat customer nearby to shine.",
      de: "Die Vorteile: bewährte Technik, Strom rund um die Uhr und Wärme, die Gaskessel ersetzt. Die Nachteile: Korrosion begrenzt die Dampftemperatur, der elektrische Wirkungsgrad bleibt bescheiden, und für den großen Auftritt braucht es einen Wärmekunden in der Nähe.",
      v: { en: "Pros and cons", de: "Vor- und Nachteile" } },
    { en: "Status: T R L nine. Does EEW use it? Yes, at every plant. Electricity, district heating and process steam are the three products the group sells.",
      de: "Status: T R L neun. Nutzt EEW das? Ja, in jeder Anlage. Strom, Fernwärme und Prozessdampf sind die drei Produkte, die die Gruppe verkauft.",
      v: { en: "TRL 9, EEW verdict card", de: "TRL 9, EEW-Antwortkarte" } },
    { en: "That was the workhorse. Next we visit its fancier cousins, the ones that burn gas instead of boiling water. Next stop: alternative power blocks.",
      de: "Das war das Arbeitspferd. Als Nächstes besuchen wir seine schickeren Verwandten, die Gas verbrennen, statt Wasser zu kochen. Nächster Halt: alternative Kraftblöcke.",
      v: { en: "Outro with Resti", de: "Abspann mit Resti" } },
  ],
  quiz: [
    { q: { en: "In which order does water travel through the Rankine cycle?", de: "In welcher Reihenfolge durchläuft das Wasser den Rankine-Prozess?" },
      o: [{ en: "Boiler, turbine, condenser, pump", de: "Kessel, Turbine, Kondensator, Pumpe" }, { en: "Turbine, boiler, pump, condenser", de: "Turbine, Kessel, Pumpe, Kondensator" }, { en: "Condenser, turbine, boiler, pump", de: "Kondensator, Turbine, Kessel, Pumpe" }, { en: "Pump, condenser, turbine, boiler", de: "Pumpe, Kondensator, Turbine, Kessel" }],
      a: 0, e: { en: "Water becomes steam in the boiler, expands in the turbine, condenses, and is pumped back.", de: "Wasser wird im Kessel zu Dampf, entspannt sich in der Turbine, kondensiert und wird zurückgepumpt." } },
    { q: { en: "Why do waste plants use lower steam temperatures than coal plants?", de: "Warum fahren Abfallanlagen niedrigere Dampftemperaturen als Kohlekraftwerke?" },
      o: [{ en: "Waste burns colder than coal", de: "Abfall brennt kälter als Kohle" }, { en: "Chlorine in the flue gas causes severe corrosion on hot superheater tubes", de: "Chlor im Rauchgas verursacht starke Korrosion an heißen Überhitzerrohren" }, { en: "The turbines are older", de: "Die Turbinen sind älter" }, { en: "District heating needs cold steam", de: "Fernwärme braucht kalten Dampf" }],
      a: 1, e: { en: "With 400 to 600 ppm HCl in the gas, chloride deposits attack the tubes faster the hotter the metal is.", de: "Bei 400 bis 600 ppm HCl im Gas greifen Chloridbeläge die Rohre umso schneller an, je heißer das Metall ist." } },
    { q: { en: "What makes chlorine corrosion so persistent?", de: "Was macht die Chlorkorrosion so hartnäckig?" },
      o: [{ en: "The chlorine is consumed once and gone", de: "Das Chlor wird einmal verbraucht und ist weg" }, { en: "Iron chloride evaporates and releases the chlorine again, so the attack repeats", de: "Eisenchlorid verdampft und gibt das Chlor wieder frei, der Angriff wiederholt sich" }, { en: "It only happens during start-up", de: "Sie tritt nur beim Anfahren auf" }, { en: "It needs liquid water", de: "Sie braucht flüssiges Wasser" }],
      a: 1, e: { en: "This cycle is called active oxidation. Chlorine acts almost like a catalyst for eating steel.", de: "Dieser Kreislauf heißt aktive Oxidation. Chlor wirkt fast wie ein Katalysator beim Stahlfressen." } },
    { q: { en: "What is the typical net electrical efficiency of a waste-to-energy plant?", de: "Wie hoch ist der typische elektrische Nettowirkungsgrad einer Waste-to-Energy-Anlage?" },
      o: [{ en: "5 to 10%", de: "5 bis 10 %" }, { en: "20 to 25%", de: "20 bis 25 %" }, { en: "45 to 50%", de: "45 bis 50 %" }, { en: "Above 60%", de: "Über 60 %" }],
      a: 1, e: { en: "High-efficiency designs exceed 30%. That equals roughly 500 to 600 kWh per tonne of waste.", de: "Hocheffiziente Konzepte übertreffen 30 %. Das entspricht etwa 500 bis 600 kWh pro Tonne Abfall." } },
    { q: { en: "How does combined heat and power raise the total energy use to 75–90%?", de: "Wie hebt die Kraft-Wärme-Kopplung die Gesamtnutzung auf 75–90 %?" },
      o: [{ en: "By burning more waste", de: "Durch mehr verbrannten Abfall" }, { en: "By also selling the heat as process steam and district heating", de: "Indem auch die Wärme als Prozessdampf und Fernwärme verkauft wird" }, { en: "By removing the condenser", de: "Durch Weglassen des Kondensators" }, { en: "By raising the stack", de: "Durch einen höheren Kamin" }],
      a: 1, e: { en: "Heat that would otherwise be rejected in the condenser replaces fossil heat elsewhere.", de: "Wärme, die sonst im Kondensator verloren ginge, ersetzt anderswo fossile Wärme." } },
  ],
};

SCENES[7] = () => ({
  svg: `${DEFS}${stageIntro(3)}
  <g data-b="1">
    <rect x="90" y="170" width="170" height="240" rx="8" class="fd ln"/><path class="ln" d="M112 380h126v-30H112v-30h126v-30H112v-30h126v-30H112" stroke-width="1.6" opacity=".8"/>
    ${flame(140, 470, 1.3)}${flame(176, 474, 1.7, "b")}${flame(212, 470, 1.2, "c")}
    ${tx(175, 150, "Boiler", "Kessel", "h", "middle")}
    <path class="ln flow" d="M260 200h180" style="stroke:#fff"/>${tx(350, 186, "Steam, about 400 °C", "Dampf, rund 400 °C", "m", "middle")}
    <path class="fd ln" d="M440 170l130-40v180l-130-40z"/><g class="spin"><path class="ln mt" d="M505 190v60M475 220h60M484 199l42 42M526 199l-42 42"/></g>
    ${tx(505, 116, "Turbine", "Turbine", "h", "middle")}
    <line class="ln" x1="570" y1="220" x2="640" y2="220" stroke-width="4"/><circle cx="690" cy="220" r="50" class="fd ln"/><text x="690" y="229" text-anchor="middle" class="big">G</text>
    ${tx(690, 150, "Generator", "Generator", "h", "middle")}${bolt(790, 200)}${tx(812, 226, "Electricity", "Strom", "h mint")}
    <path class="ln flow slow" d="M505 290v80" style="stroke:#fff"/>
    <rect x="420" y="370" width="170" height="70" rx="8" class="fd ln"/><path class="ln mt" d="M436 394h138M436 416h138" stroke-dasharray="6 6"/>${tx(505, 468, "Condenser", "Kondensator", "h", "middle")}
    <path class="ln mt flow" d="M420 405H330"/><circle cx="305" cy="405" r="24" class="fd ln"/><g class="spin"><path class="ln mt" d="M305 389v32M289 405h32"/></g>${tx(305, 456, "Pump", "Pumpe", "h", "middle")}
    <path class="ln mt flow" d="M281 405h-21"/>${tx(350, 390, "Water", "Wasser", "m mint", "middle")}
  </g>
  <g data-b="3">
    <path class="fgrey" d="M120 470V330q360-110 720 0v140z"/><path d="M120 330q360-110 720 0" fill="none" stroke="#fff" stroke-width="7"/>
    <path class="fh" d="M300 268q30-40 70-16 40-34 80-6 50-30 90 2 36-22 70 14-160-34-310 6z" opacity=".95"/>
    ${dots(330, 620, 180, 250, 10, "fm sinkB", 6, 4)}
    <g class="rise"><circle cx="480" cy="250" r="9" class="fw"/></g>
    ${tx(480, 420, "Steel tube wall", "Stahlrohrwand", "big", "middle")}${tx(480, 446, "steam inside, 400 °C and more", "innen Dampf, 400 °C und mehr", "m", "middle")}
    ${tx(60, 300, "Oxide layer", "Oxidschicht", "h")}${tx(640, 232, "Molten chloride salts", "Geschmolzene Chloridsalze", "h")}
    ${tx(270, 236, "Cl", "Cl", "big mint", "end")}${tx(270, 258, "sneaks in", "schleicht sich ein", "m", "end")}
    ${tx(700, 150, "FeCl₂ evaporates,", "FeCl₂ verdampft,", "h")}${tx(700, 172, "chlorine attacks again", "Chlor greift wieder an", "h")}
  </g>
  <g data-b="5">
    <path class="fd ln" d="M120 190l150-50v200l-150-50z"/><g class="spin"><path class="ln mt" d="M195 205v70M160 240h70"/></g>
    ${arrow("M40 240h76", "ln")}${tx(40, 222, "Steam", "Dampf", "h")}
    <line class="ln" x1="270" y1="240" x2="330" y2="240" stroke-width="4"/><circle cx="372" cy="240" r="40" class="fd ln"/><text x="372" y="249" text-anchor="middle" class="big">G</text>${bolt(446, 220)}${tx(466, 246, "Electricity", "Strom", "h mint")}
    <path class="ln flow" d="M220 322v70h250" style="stroke:#fff"/>
    <path class="ln" d="M480 430v-70h30v-30h24v30h30v-22h24v92z"/>${tx(534, 458, "Process steam for industry", "Prozessdampf für die Industrie", "h", "middle")}
    <path class="ln flow slow" d="M260 330v150h440" style="stroke:#fff"/>
    ${[700, 770, 840].map((x) => `<path class="ln" d="M${x} 500v-40l25-22 25 22v40z"/><rect x="${x + 18}" y="476" width="14" height="24" class="fm"/>`).join("")}
    ${tx(795, 426, "District heating", "Fernwärme", "h", "middle")}
    ${tx(700, 180, "75–90%", "75–90 %", "big mint")}${tx(700, 206, "of the energy does useful work", "der Energie leisten nützliche Arbeit", "m")}
  </g>`,
  html: `${intro("Boiler & turbine", "Kessel & Turbine", "Stop 7, the start of energy recovery", "Station 7, der Beginn der Energienutzung", "TRL 9")}
  <div class="ov tl" data-b="1" style="padding:3cqw 3.5cqw"><h5>${L("The Rankine cycle", "Der Rankine-Prozess")}</h5></div>
  ${tiles(2, [["≈ 400", "°C", L("typical steam temperature, at about 40 bar", "typische Dampftemperatur, bei rund 40 bar")], ["440–480", "°C", L("best in class, for example Amsterdam", "die Besten, zum Beispiel Amsterdam")], ["400–600", "ppm", L("hydrogen chloride in waste flue gas", "Chlorwasserstoff im Abfall-Rauchgas")], ["≈ 20", "×", L("as much HCl as in coal flue gas", "so viel HCl wie im Kohle-Rauchgas")]])}
  <div class="ov tl" data-b="3" style="padding:3cqw 3.5cqw;gap:1.2cqw"><h5>${L("Chlorine eats the tubes", "Chlor frisst die Rohre")}</h5><div class="fxs"><span class="fx">Fe + Cl₂ → FeCl₂</span><span class="fx ghost">${L("active oxidation", "aktive Oxidation")}</span></div></div>
  ${tiles(4, [["20–25", "%", L("net electrical efficiency of a waste plant", "elektrischer Nettowirkungsgrad einer Abfallanlage")], ["> 30", "%", L("with high-efficiency designs", "mit hocheffizienten Konzepten")], ["500–600", "kWh/t", L("electricity per tonne of waste", "Strom pro Tonne Abfall")], ["30–35+", "%", L("a coal plant, for comparison", "ein Kohlekraftwerk zum Vergleich")]])}
  <div class="ov tl" data-b="5" style="padding:3cqw 3.5cqw"><h5>${L("Win it back: sell the heat", "Zurückholen: die Wärme verkaufen")}</h5></div>
  ${proscons(6, [L("Proven, robust technology", "Bewährte, robuste Technik"), L("Power around the clock", "Strom rund um die Uhr"), L("Heat replaces gas boilers nearby", "Wärme ersetzt Gaskessel in der Nähe")], [L("Corrosion limits the steam temperature", "Korrosion begrenzt die Dampftemperatur"), L("Modest electrical efficiency", "Bescheidener elektrischer Wirkungsgrad"), L("Needs a heat customer nearby", "Braucht einen Wärmekunden in der Nähe")])}
  ${verdict(7, L("Yes, at every plant", "Ja, in jeder Anlage"), L("Electricity, district heating and process steam are the three products EEW’s plants sell.", "Strom, Fernwärme und Prozessdampf sind die drei Produkte, die die EEW-Anlagen verkaufen."), 9)}
  ${outro(8, "Next stop: alternative power blocks", "Nächster Halt: alternative Kraftblöcke", "Meet the fancier cousins.", "Zeit für die schickeren Verwandten.")}`,
  focus: {},
});

COURSE[8] = {
  goals: [
    { en: "Compare gas engines, gas turbines and solid oxide fuel cells by working principle and efficiency.", de: "Gasmotoren, Gasturbinen und Festoxid-Brennstoffzellen nach Funktionsprinzip und Wirkungsgrad vergleichen." },
    { en: "Explain why hydrogen sulfide and siloxanes decide whether these machines survive on waste-derived gas.", de: "Erklären, warum Schwefelwasserstoff und Siloxane darüber entscheiden, ob diese Maschinen mit Gas aus Abfall überleben." },
    { fun: 1, en: "Blame shampoo for a broken engine, and be technically correct.", de: "Shampoo die Schuld an einem kaputten Motor geben und damit technisch recht haben." },
  ],
  eew: {
    a: { en: "No public sign of it", de: "Öffentlich nicht erkennbar" },
    p: { en: "Gas engines, gas turbines and fuel cells need a fuel gas. EEW’s plants burn solid waste and sludge and make steam, so these power blocks do not appear in its public plant portfolio.", de: "Gasmotoren, Gasturbinen und Brennstoffzellen brauchen ein Brenngas. Die EEW-Anlagen verbrennen festen Abfall und Schlamm und erzeugen Dampf, deshalb tauchen diese Kraftblöcke im öffentlichen Anlagenportfolio nicht auf." },
    src: ["eewShort", "eewFacts"],
  },
  src: ["db", "eewShort", "eewFacts"],
  beats: [
    { en: "This stop belongs to the side lines. Gasifiers, digesters and landfills all deliver a burnable gas. So instead of boiling water, you can burn that gas directly in a machine. There are three candidates.",
      de: "Diese Station gehört zu den Nebenlinien. Vergaser, Fermenter und Deponien liefern alle ein brennbares Gas. Statt Wasser zu kochen, kann man dieses Gas also direkt in einer Maschine verbrennen. Es gibt drei Kandidaten.",
      v: { en: "Line locator, stage 3", de: "Linienanzeige, Stufe 3" } },
    { en: "Candidate one: the gas engine. It works like a car engine with spark plugs, just bigger: from ten kilowatts to eighteen megawatts. Electrical efficiency runs from thirty to more than forty six percent. Use the waste heat too, and you reach about eighty percent overall. This is the standard for biogas and landfill gas.",
      de: "Kandidat eins: der Gasmotor. Er arbeitet wie ein Automotor mit Zündkerzen, nur größer: von zehn Kilowatt bis achtzehn Megawatt. Der elektrische Wirkungsgrad reicht von dreißig bis über sechsundvierzig Prozent. Nutzt man auch die Abwärme, kommt man insgesamt auf etwa achtzig Prozent. Das ist der Standard für Biogas und Deponiegas.",
      v: { en: "Gas engine with moving piston", de: "Gasmotor mit bewegtem Kolben" } },
    { en: "But the gas must be clean. Hydrogen sulfide burns to sulfur dioxide and ends up as sulfuric acid inside the engine. And siloxanes, silicon compounds from shampoo and cosmetics, burn to silicon dioxide. That is sand. It coats pistons and valves like sandpaper. So the limit for siloxanes is around three milligrams per cubic metre.",
      de: "Aber das Gas muss sauber sein. Schwefelwasserstoff verbrennt zu Schwefeldioxid und endet als Schwefelsäure im Motor. Und Siloxane, Siliziumverbindungen aus Shampoo und Kosmetik, verbrennen zu Siliziumdioxid. Das ist Sand. Er legt sich wie Schmirgelpapier auf Kolben und Ventile. Der Grenzwert für Siloxane liegt deshalb bei etwa drei Milligramm pro Kubikmeter.",
      v: { en: "H₂S → SO₂ → H₂SO₄; siloxanes → SiO₂", de: "H₂S → SO₂ → H₂SO₄; Siloxane → SiO₂" } },
    { en: "Candidate two: the gas turbine. A compressor squeezes air, a combustor burns the gas in it, and the hot gas drives a turbine. Alone it reaches more than forty percent. Add a steam cycle behind it, and the combined cycle passes sixty percent. The catch: syngas from waste is weak, variable and rich in hydrogen, so it needs special burners and costly cleaning.",
      de: "Kandidat zwei: die Gasturbine. Ein Verdichter presst Luft zusammen, eine Brennkammer verbrennt darin das Gas, und das heiße Gas treibt eine Turbine an. Allein schafft sie mehr als vierzig Prozent. Schaltet man einen Dampfprozess dahinter, übertrifft das Kombikraftwerk sechzig Prozent. Der Haken: Synthesegas aus Abfall ist schwach, schwankend und wasserstoffreich, es braucht also Spezialbrenner und teure Reinigung.",
      v: { en: "Compressor, combustor, turbine, steam bottoming cycle", de: "Verdichter, Brennkammer, Turbine, nachgeschalteter Dampfprozess" } },
    { en: "Candidate three is not an engine at all. A solid oxide fuel cell makes electricity by electrochemistry. At the cathode, oxygen picks up four electrons and becomes two oxide ions. They travel through a hot ceramic to the anode. There, hydrogen plus an oxide ion gives water and two electrons. Carbon monoxide works as fuel as well. Efficiency: fifty to sixty percent, with no flame involved.",
      de: "Kandidat drei ist gar kein Motor. Eine Festoxid-Brennstoffzelle erzeugt Strom elektrochemisch. An der Kathode nimmt Sauerstoff vier Elektronen auf und wird zu zwei Oxidionen. Sie wandern durch eine heiße Keramik zur Anode. Dort ergeben Wasserstoff und ein Oxidion Wasser und zwei Elektronen. Auch Kohlenmonoxid taugt als Brennstoff. Wirkungsgrad: fünfzig bis sechzig Prozent, ganz ohne Flamme.",
      v: { en: "Fuel cell: cathode, electrolyte, anode, ion flow", de: "Brennstoffzelle: Kathode, Elektrolyt, Anode, Ionenfluss" } },
    { en: "The fuel cell is also the biggest diva. More than about five parts per million hydrogen sulfide damages its nickel anode. A couple of parts per million siloxanes can kill it. On waste derived gas, it is still at readiness level four to five.",
      de: "Die Brennstoffzelle ist auch die größte Diva. Mehr als etwa fünf p p m Schwefelwasserstoff schädigen ihre Nickelanode. Ein paar p p m Siloxane können sie umbringen. Mit Gas aus Abfall steht sie noch bei Reifegrad vier bis fünf.",
      v: { en: "Four key figures on gas quality", de: "Vier Kennzahlen zur Gasqualität" } },
    { en: "Put side by side, the pattern is clear. The steam cycle of a waste plant: twenty to twenty five percent. Gas engine: thirty to forty six. Fuel cell: fifty to sixty. Combined cycle gas turbine: above sixty. The higher the efficiency, the cleaner the gas has to be.",
      de: "Nebeneinander wird das Muster klar. Der Dampfprozess einer Abfallanlage: zwanzig bis fünfundzwanzig Prozent. Gasmotor: dreißig bis sechsundvierzig. Brennstoffzelle: fünfzig bis sechzig. Gasturbine im Kombiprozess: über sechzig. Je höher der Wirkungsgrad, desto sauberer muss das Gas sein.",
      v: { en: "Efficiency comparison chart", de: "Wirkungsgradvergleich" } },
    { en: "Readiness on waste derived gas: gas engines nine, gas turbines six to eight, fuel cells four to five. And EEW? No public sign of it. Its plants burn solids and make steam, so there is no fuel gas to feed these machines.",
      de: "Reifegrad mit Gas aus Abfall: Gasmotoren neun, Gasturbinen sechs bis acht, Brennstoffzellen vier bis fünf. Und EEW? Öffentlich nicht erkennbar. Die Anlagen verbrennen Feststoffe und erzeugen Dampf, es gibt also kein Brenngas für diese Maschinen.",
      v: { en: "TRL ranges, EEW verdict card", de: "TRL-Bereiche, EEW-Antwortkarte" } },
    { en: "Stage three is done. Energy sold. What is left is the mess. Next stop: flue gas cleaning, where we deal with the three troublemakers from the furnace.",
      de: "Stufe drei ist geschafft. Energie verkauft. Übrig bleibt der Dreck. Nächster Halt: die Rauchgasreinigung, wo wir uns um die drei Störenfriede aus der Feuerung kümmern.",
      v: { en: "Outro with Resti", de: "Abspann mit Resti" } },
  ],
  quiz: [
    { q: { en: "Which machine is the standard choice for biogas and landfill gas?", de: "Welche Maschine ist der Standard für Biogas und Deponiegas?" },
      o: [{ en: "Steam turbine", de: "Dampfturbine" }, { en: "Gas engine", de: "Gasmotor" }, { en: "Solid oxide fuel cell", de: "Festoxid-Brennstoffzelle" }, { en: "Plasma torch", de: "Plasmabrenner" }],
      a: 1, e: { en: "Gas engines are mature (TRL 9), come in sizes from 10 kW to 18 MW and reach about 80% with heat use.", de: "Gasmotoren sind ausgereift (TRL 9), es gibt sie von 10 kW bis 18 MW, und mit Wärmenutzung erreichen sie etwa 80 %." } },
    { q: { en: "Why are siloxanes a problem in gas engines?", de: "Warum sind Siloxane im Gasmotor ein Problem?" },
      o: [{ en: "They make the gas explosive", de: "Sie machen das Gas explosiv" }, { en: "They burn to silicon dioxide, an abrasive deposit on pistons and valves", de: "Sie verbrennen zu Siliziumdioxid, einem schleifenden Belag auf Kolben und Ventilen" }, { en: "They cool the engine too much", de: "Sie kühlen den Motor zu stark" }, { en: "They smell bad", de: "Sie riechen schlecht" }],
      a: 1, e: { en: "SiO₂ is essentially sand. Siloxanes come from cosmetics and detergents in the waste.", de: "SiO₂ ist im Grunde Sand. Siloxane stammen aus Kosmetik und Reinigungsmitteln im Abfall." } },
    { q: { en: "How does a combined cycle pass 60% efficiency?", de: "Wie übertrifft ein Kombikraftwerk 60 % Wirkungsgrad?" },
      o: [{ en: "By running two gas turbines in a row", de: "Durch zwei Gasturbinen hintereinander" }, { en: "By using the hot turbine exhaust to raise steam for a second, steam cycle", de: "Indem das heiße Turbinenabgas Dampf für einen zweiten Prozess erzeugt" }, { en: "By cooling the air to −100 °C", de: "Durch Abkühlen der Luft auf −100 °C" }, { en: "By burning hydrogen only", de: "Durch reine Wasserstoffverbrennung" }],
      a: 1, e: { en: "Brayton cycle on top, Rankine cycle below. The waste heat of one is the input of the other.", de: "Oben der Joule-Prozess, darunter der Rankine-Prozess. Die Abwärme des einen ist der Antrieb des anderen." } },
    { q: { en: "What happens at the anode of a solid oxide fuel cell?", de: "Was passiert an der Anode einer Festoxid-Brennstoffzelle?" },
      o: [{ en: "O₂ + 4 e⁻ → 2 O²⁻", de: "O₂ + 4 e⁻ → 2 O²⁻" }, { en: "H₂ + O²⁻ → H₂O + 2 e⁻", de: "H₂ + O²⁻ → H₂O + 2 e⁻" }, { en: "C + O₂ → CO₂", de: "C + O₂ → CO₂" }, { en: "CH₃COOH → CH₄ + CO₂", de: "CH₃COOH → CH₄ + CO₂" }],
      a: 1, e: { en: "Fuel meets oxide ions at the anode and releases electrons. The first option is the cathode reaction.", de: "An der Anode trifft Brennstoff auf Oxidionen und setzt Elektronen frei. Die erste Option ist die Kathodenreaktion." } },
    { q: { en: "Which rule of thumb links efficiency and gas quality?", de: "Welche Faustregel verbindet Wirkungsgrad und Gasqualität?" },
      o: [{ en: "The more efficient the machine, the cleaner the gas must be", de: "Je effizienter die Maschine, desto sauberer muss das Gas sein" }, { en: "Efficient machines tolerate dirtier gas", de: "Effiziente Maschinen vertragen schmutzigeres Gas" }, { en: "Gas quality never matters", de: "Die Gasqualität spielt nie eine Rolle" }, { en: "Only steam turbines need clean gas", de: "Nur Dampfturbinen brauchen sauberes Gas" }],
      a: 0, e: { en: "A boiler shrugs off dirty flue gas. An engine needs cleaning. A fuel cell dies from a few ppm of the wrong thing.", de: "Ein Kessel steckt schmutziges Rauchgas weg. Ein Motor braucht Reinigung. Eine Brennstoffzelle stirbt an ein paar ppm vom Falschen." } },
  ],
};

const effBar = (y, en, de, lo, hi, txt) => {
  const x0 = 300, w = 560, a = x0 + (lo / 70) * w, b = x0 + (hi / 70) * w;
  return `${tx(284, y + 20, en, de, "h", "end")}<rect x="${x0}" y="${y}" width="${w}" height="30" rx="5" class="fd"/><rect x="${x0}" y="${y}" width="${a - x0}" height="30" rx="5" class="fg"/><rect x="${a}" y="${y}" width="${b - a}" height="30" rx="5" class="fm"/><text x="${b + 10}" y="${y + 20}" class="h">${txt}</text>`;
};

SCENES[8] = () => ({
  svg: `${DEFS}${stageIntro(3)}
  <g data-b="1">
    <path class="ln" d="M380 110v250M580 110v250M380 110h200"/>
    <g class="pistonA"><rect x="386" y="190" width="188" height="56" rx="6" class="fgrey"/><path class="ln" d="M480 246v96" stroke-width="6"/></g>
    <g class="spin" style="transform-origin:480px 410px;transform-box:view-box"><circle cx="480" cy="410" r="46" class="fd ln"/><circle cx="480" cy="376" r="9" class="fm"/></g>
    <path class="ln" d="M470 110V70h20v40"/><g class="pulse">${flame(480, 176, 1.1)}</g>
    ${arrow("M250 150h124", "ln mt")}${tx(240, 136, "Biogas + air", "Biogas + Luft", "h mint", "end")}
    ${arrow("M586 150h110", "ln")}${tx(706, 156, "Exhaust heat: reusable", "Abgaswärme: nutzbar", "h")}
    ${tx(500, 92, "Spark plug", "Zündkerze", "m")}${tx(600, 224, "Piston", "Kolben", "m")}
    <line class="ln" x1="526" y1="410" x2="640" y2="410" stroke-width="4"/><circle cx="680" cy="410" r="38" class="fd ln"/><text x="680" y="419" text-anchor="middle" class="big">G</text>${bolt(750, 390)}
    ${tx(120, 400, "10 kW to 18 MW", "10 kW bis 18 MW", "big")}${tx(120, 426, "30 to 46% electrical efficiency", "30 bis 46 % elektrischer Wirkungsgrad", "m")}
  </g>
  <g data-b="2">
    ${box(70, 170, 170, 90, "H₂S", "H₂S", "hydrogen sulfide", "Schwefelwasserstoff", "big")}${arrow("M240 215h50", "ln")}
    ${box(300, 170, 170, 90, "SO₂", "SO₂", "after combustion", "nach der Verbrennung", "big")}${arrow("M470 215h50", "ln")}
    <rect x="530" y="170" width="200" height="90" rx="8" class="fc"/><text x="630" y="212" text-anchor="middle" class="big">H₂SO₄</text><text x="630" y="238" text-anchor="middle" class="m" style="fill:#fff">${L("sulfuric acid: corrosion", "Schwefelsäure: Korrosion")}</text>
    ${box(70, 330, 170, 90, "Siloxanes", "Siloxane", "from shampoo, cosmetics", "aus Shampoo, Kosmetik", "big")}${arrow("M240 375h280", "ln")}
    <rect x="530" y="330" width="200" height="90" rx="8" class="fc"/><text x="630" y="372" text-anchor="middle" class="big">SiO₂</text><text x="630" y="398" text-anchor="middle" class="m" style="fill:#fff">${L("sand: abrasion", "Sand: Abrieb")}</text>
    ${tx(760, 210, "limit: 50–250 ppm", "Grenzwert: 50–250 ppm", "h")}${tx(760, 370, "limit: about 3 mg/m³", "Grenzwert: etwa 3 mg/m³", "h")}
    <g class="bob">${resti(830, 470, 1.8)}</g>
  </g>
  <g data-b="3">
    <path class="fd ln" d="M110 170l130 40v80l-130 40z"/>${tx(175, 150, "Compressor", "Verdichter", "h", "middle")}
    <rect x="280" y="200" width="130" height="100" rx="8" class="fd ln"/>${flame(330, 290, 1.2)}${flame(362, 292, 1.5, "b")}${tx(345, 180, "Combustor", "Brennkammer", "h", "middle")}
    <path class="fd ln" d="M450 210l130-40v160l-130-40z"/><g class="spin"><path class="ln mt" d="M515 220v60M485 250h60"/></g>${tx(515, 150, "Turbine", "Turbine", "h", "middle")}
    <path class="ln" d="M110 250h-40M580 250h60" stroke-width="4"/><circle cx="680" cy="250" r="40" class="fd ln"/><text x="680" y="259" text-anchor="middle" class="big">G</text>${bolt(752, 230)}
    <path class="ln mt flow" d="M240 250h40M410 250h40"/>${arrow("M40 250h28", "ln")}${tx(30, 232, "Air", "Luft", "h")}
    ${arrow("M345 360v-56", "ln mt")}${tx(345, 384, "Fuel gas", "Brenngas", "h mint", "middle")}
    <path class="ln flow slow" d="M515 330v90h130" style="stroke:#fff"/><rect x="650" y="380" width="200" height="80" rx="8" class="fd ln"/>${tx(750, 416, "Steam cycle behind it", "Dampfprozess dahinter", "h", "middle")}${tx(750, 438, "combined cycle: above 60%", "Kombiprozess: über 60 %", "m mint", "middle")}
    ${tx(110, 440, "Alone: above 40%", "Allein: über 40 %", "big")}
  </g>
  <g data-b="4">
    <rect x="230" y="190" width="140" height="250" class="fd ln"/><rect x="370" y="190" width="220" height="250" class="fg ln"/><rect x="590" y="190" width="140" height="250" class="fd ln"/>
    ${tx(300, 176, "Cathode", "Kathode", "h", "middle")}${tx(480, 176, "Hot ceramic electrolyte", "Heißer Keramik-Elektrolyt", "h", "middle")}${tx(660, 176, "Anode", "Anode", "h", "middle")}
    ${[230, 280, 330, 380].map((y, i) => `<g class="ionA" style="animation-delay:-${i * 0.5}s"><circle cx="380" cy="${y}" r="13" class="fm"/><text x="380" y="${y + 4}" text-anchor="middle" style="fill:#161616;font-size:10px;font-weight:700">O²⁻</text></g>`).join("")}
    ${arrow("M120 315h100", "ln")}${tx(110, 300, "Air: O₂", "Luft: O₂", "h")}
    ${arrow("M840 280h-100", "ln mt")}${tx(850, 266, "Fuel: H₂, CO", "Brennstoff: H₂, CO", "h mint", "end")}
    ${arrow("M740 380h100", "ln")}${tx(850, 410, "H₂O, CO₂", "H₂O, CO₂", "h", "end")}
    <path class="ln mt flow" d="M660 190v-80H300v80"/><circle cx="480" cy="110" r="20" class="fd ln"/>${bolt(484, 92)}
    ${tx(480, 76, "Electrons take the outside route", "Elektronen nehmen den Außenweg", "m", "middle")}
    ${tx(480, 474, "500 to 1,000 °C, efficiency 50 to 60%", "500 bis 1.000 °C, Wirkungsgrad 50 bis 60 %", "h", "middle")}
  </g>
  <g data-b="6">
    ${effBar(170, "Steam cycle, waste plant", "Dampfprozess, Abfallanlage", 20, 25, "20–25%")}
    ${effBar(240, "Gas engine", "Gasmotor", 30, 46, "30–46%")}
    ${effBar(310, "Solid oxide fuel cell", "Festoxid-Brennstoffzelle", 50, 60, "50–60%")}
    ${effBar(380, "Combined cycle gas turbine", "Gasturbine im Kombiprozess", 60, 64, "> 60%")}
    <path class="ln" d="M300 460h560" marker-end="url(#ah)"/>${tx(300, 490, "Tolerates dirty gas", "Verträgt schmutziges Gas", "h")}${tx(860, 490, "Needs very clean gas", "Braucht sehr sauberes Gas", "h mint", "end")}
  </g>`,
  html: `${intro("Alternative power blocks", "Alternative Kraftblöcke", "Stop 8: gas engines, gas turbines, fuel cells", "Station 8: Gasmotoren, Gasturbinen, Brennstoffzellen")}
  <div class="ov tl" data-b="1" style="padding:3cqw 3.5cqw"><h5>${L("Candidate 1: the gas engine", "Kandidat 1: der Gasmotor")}</h5></div>
  <div class="ov tl" data-b="2" style="padding:3cqw 3.5cqw"><h5>${L("But the gas must be clean", "Aber das Gas muss sauber sein")}</h5></div>
  <div class="ov tl" data-b="3" style="padding:3cqw 3.5cqw"><h5>${L("Candidate 2: the gas turbine", "Kandidat 2: die Gasturbine")}</h5></div>
  <div class="ov tl" data-b="4" style="padding:2.4cqw 3.5cqw;gap:1cqw"><h5>${L("Candidate 3: the fuel cell", "Kandidat 3: die Brennstoffzelle")}</h5></div>
  <div class="ov bl" data-b="4" style="padding:0 3cqw 1.6cqw"><div class="fxs" style="justify-content:space-between"><span class="fx ghost">O₂ + 4 e⁻ → 2 O²⁻</span><span class="fx">H₂ + O²⁻ → H₂O + 2 e⁻</span></div></div>
  ${tiles(5, [["> 5", "ppm H₂S", L("damages the nickel anode", "schädigt die Nickelanode")], ["≈ 2", "ppm", L("siloxanes can be fatal", "Siloxane können tödlich sein")], ["500–1,000".replace(",", L(",", ".")), "°C", L("operating temperature of the cell", "Betriebstemperatur der Zelle")], ["4–5", "TRL", L("on biogas or syngas from waste", "mit Biogas oder Synthesegas aus Abfall")]])}
  <div class="ov tl" data-b="6" style="padding:3cqw 3.5cqw"><h5>${L("Electrical efficiency, side by side", "Elektrischer Wirkungsgrad im Vergleich")}</h5></div>
  <div class="ov" data-b="7" style="gap:1.2cqw">${trlRow(L("Gas engine", "Gasmotor"), 9, 9)}${trlRow(L("Gas turbine, waste syngas", "Gasturbine, Abfall-Synthesegas"), 6, 8)}${trlRow(L("Fuel cell, waste gas", "Brennstoffzelle, Abfallgas"), 4, 5)}<div class="verdict" style="margin-top:1.4cqw"><q>${L("Does EEW use it?", "Nutzt EEW das?")}</q><strong>${L("No public sign of it", "Öffentlich nicht erkennbar")}</strong><span>${L("EEW’s plants burn solids and make steam, so there is no fuel gas for these machines.", "Die EEW-Anlagen verbrennen Feststoffe und erzeugen Dampf, es gibt also kein Brenngas für diese Maschinen.")}</span></div></div>
  ${outro(8, "Next stop: flue gas cleaning", "Nächster Halt: Rauchgasreinigung", "Energy sold. Now for the mess.", "Energie verkauft. Jetzt zum Dreck.")}`,
  focus: {},
});

/* ---------- stations 9, 10, 11 ---------- */
STATIONS[9].live = true; STATIONS[10].live = true; STATIONS[11].live = true;
Object.assign(SRC, {
  eewHann: { u: "https://www.eew-energyfromwaste.com/fileadmin/content/veranstaltungen/ifat_2024/broschueren/eew_hannover_d.pdf", en: "EEW Hannover brochure: spray absorber, fabric filter, lime, activated carbon; residues", de: "EEW-Broschüre Hannover: Sprühabsorber, Gewebefilter, Kalk, Aktivkohle; Reststoffe" },
  eewLeud: { u: "https://www.eew-energyfromwaste.com/fileadmin/content/veranstaltungen/ifat_2024/broschueren/eew_leudelange_d.pdf", en: "EEW Leudelange brochure: ammonia water against nitrogen oxides, sodium bicarbonate, lignite coke", de: "EEW-Broschüre Leudelange: Ammoniakwasser gegen Stickoxide, Natriumbicarbonat, Herdofenkoks" },
  eewHelm: { u: "https://www.eew-energyfromwaste.com/fileadmin/content/veranstaltungen/ifat_2024/broschueren/eew_helmstedt_d.pdf", en: "EEW Helmstedt brochure: spray dryer, lignite coke, fabric filter; residues", de: "EEW-Broschüre Helmstedt: Sprühtrockner, Herdofenkoks, Gewebefilter; Reststoffe" },
  bat: { en: "Waste Incineration BAT Conclusions, Commission Implementing Decision (EU) 2019/2010", de: "BVT-Schlussfolgerungen Abfallverbrennung, Durchführungsbeschluss (EU) 2019/2010" },
});
const mol = (x, y, t, cls = "fd ln", r = 17) => `<circle cx="${x}" cy="${y}" r="${r}" class="${cls}"/><text x="${x}" y="${y + Math.max(4, r * 0.18)}" text-anchor="middle" style="font-size:${Math.max(10.5, r * 0.5).toFixed(1)}px;font-weight:700${cls.includes("fm") ? ";fill:#161616" : ""}">${t}</text>`;

COURSE[9] = {
  goals: [
    { en: "Explain how SNCR and SCR turn nitrogen oxides back into nitrogen, and why one is cheap and the other thorough.", de: "Erklären, wie SNCR und SCR Stickoxide wieder zu Stickstoff machen und warum das eine günstig und das andere gründlich ist." },
    { en: "Write the lime reactions that capture hydrogen chloride and sulfur dioxide, and compare dry, semi-dry and wet cleaning.", de: "Die Kalkreaktionen aufschreiben, die Chlorwasserstoff und Schwefeldioxid binden, und trockene, halbtrockene und nasse Reinigung vergleichen." },
    { fun: 1, en: "Realise that a waste plant fights acid with the same stuff that is in your garden lime.", de: "Erkennen, dass eine Abfallanlage Säure mit demselben Zeug bekämpft, das im Gartenkalk steckt." },
  ],
  eew: {
    a: { en: "Yes, in several variants", de: "Ja, in mehreren Varianten" },
    p: { en: "EEW’s plant brochures describe ammonia water against nitrogen oxides (Leudelange), lime milk spray absorbers with fabric filters (Hannover, Großräschen) and sodium bicarbonate as an alternative reagent (Delfzijl, Leudelange).", de: "Die Standortbroschüren von EEW beschreiben Ammoniakwasser gegen Stickoxide (Leudelange), Sprühabsorber mit Kalkmilch und Gewebefilter (Hannover, Großräschen) und Natriumbicarbonat als alternatives Reagenz (Delfzijl, Leudelange)." },
    src: ["eewLeud", "eewHann", "eewDelf"],
  },
  src: ["db", "bat", "eewLeud", "eewHann", "eewDelf"],
  beats: [
    { en: "Welcome to stage four: cleaning up. Remember the three troublemakers from the furnace? Nitric oxide, hydrogen chloride and sulfur dioxide. This stop deals with all three.",
      de: "Willkommen in Stufe vier: dem Aufräumen. Erinnert ihr euch an die drei Störenfriede aus der Feuerung? Stickstoffmonoxid, Chlorwasserstoff und Schwefeldioxid. Diese Station kümmert sich um alle drei.",
      v: { en: "Line locator, stage 4", de: "Linienanzeige, Stufe 4" } },
    { en: "First, nitrogen oxides. The simple method is S N C R: spray ammonia or urea straight into the hot furnace. Four nitric oxide plus four ammonia plus oxygen give four nitrogen and six water. Plain air and steam. It needs no catalyst, but it only works between seven hundred sixty and ten hundred ninety degrees. Too cold, and ammonia slips through. Too hot, and it burns to even more nitric oxide.",
      de: "Zuerst die Stickoxide. Die einfache Methode ist S N C R: Ammoniak oder Harnstoff direkt in die heiße Feuerung sprühen. Vier Stickstoffmonoxid plus vier Ammoniak plus Sauerstoff ergeben vier Stickstoff und sechs Wasser. Schlicht Luft und Dampf. Es braucht keinen Katalysator, funktioniert aber nur zwischen siebenhundertsechzig und tausendneunzig Grad. Zu kalt, und Ammoniak schlüpft durch. Zu heiß, und es verbrennt zu noch mehr Stickoxid.",
      v: { en: "Ammonia injection; 4 NO + 4 NH₃ + O₂ → 4 N₂ + 6 H₂O", de: "Ammoniakeindüsung; 4 NO + 4 NH₃ + O₂ → 4 N₂ + 6 H₂O" } },
    { en: "The thorough method is S C R. The same reaction, but on a catalyst, a honeycomb of titanium dioxide with vanadium and tungsten oxides. It works at only two hundred fifty to four hundred thirty degrees and removes more than ninety percent, up to ninety nine. The price: a big reactor, a catalyst that can be poisoned, and often reheating the gas.",
      de: "Die gründliche Methode ist S C R. Dieselbe Reaktion, aber an einem Katalysator, einer Wabe aus Titandioxid mit Vanadium- und Wolframoxid. Sie arbeitet schon bei zweihundertfünfzig bis vierhundertdreißig Grad und entfernt mehr als neunzig Prozent, bis zu neunundneunzig. Der Preis: ein großer Reaktor, ein Katalysator, der vergiftet werden kann, und oft das Wiederaufheizen des Gases.",
      v: { en: "Catalyst honeycomb, 250–430 °C", de: "Katalysatorwabe, 250–430 °C" } },
    { en: "Now the acid gases. The classic weapon is lime. In a spray dryer, lime slurry is atomised into the hot gas. Calcium hydroxide plus two hydrogen chloride gives calcium chloride and two water. Calcium hydroxide plus sulfur dioxide gives calcium sulfite and water. The droplets dry to a powder, and a filter catches it. That removes ninety to ninety seven percent of the hydrogen chloride.",
      de: "Jetzt die sauren Gase. Die klassische Waffe ist Kalk. Im Sprühabsorber wird Kalkmilch in das heiße Gas zerstäubt. Calciumhydroxid plus zwei Chlorwasserstoff ergibt Calciumchlorid und zwei Wasser. Calciumhydroxid plus Schwefeldioxid ergibt Calciumsulfit und Wasser. Die Tröpfchen trocknen zu Pulver, und ein Filter fängt es auf. Das entfernt neunzig bis siebenundneunzig Prozent des Chlorwasserstoffs.",
      v: { en: "Spray dryer; Ca(OH)₂ + 2 HCl → CaCl₂ + 2 H₂O", de: "Sprühabsorber; Ca(OH)₂ + 2 HCl → CaCl₂ + 2 H₂O" } },
    { en: "The heavy artillery is wet scrubbing, in two towers. An acidic first stage washes out hydrogen chloride. An alkaline second stage takes the sulfur dioxide, and can even produce sellable gypsum. More than ninety eight percent of the hydrogen chloride is gone. But it is the most expensive option, and it leaves wastewater to treat.",
      de: "Die schwere Artillerie ist die Nasswäsche, in zwei Türmen. Eine saure erste Stufe wäscht den Chlorwasserstoff aus. Eine alkalische zweite Stufe nimmt das Schwefeldioxid und kann sogar verkaufsfähigen Gips liefern. Mehr als achtundneunzig Prozent des Chlorwasserstoffs sind weg. Aber es ist die teuerste Variante, und es bleibt Abwasser zu behandeln.",
      v: { en: "Two-stage wet scrubber", de: "Zweistufiger Nasswäscher" } },
    { en: "The numbers. Europe’s best available technique rules allow roughly forty to one hundred fifty milligrams of nitrogen oxides per cubic metre as a daily average. And because gas and solid lime react sluggishly, plants dose one and a half to three times the lime the chemistry strictly needs.",
      de: "Die Zahlen. Die europäischen Regeln zur besten verfügbaren Technik erlauben etwa vierzig bis hundertfünfzig Milligramm Stickoxide pro Kubikmeter im Tagesmittel. Und weil Gas und fester Kalk träge reagieren, dosieren Anlagen das Eineinhalb- bis Dreifache dessen, was die Chemie streng genommen braucht.",
      v: { en: "Four key figures", de: "Vier Kennzahlen" } },
    { en: "Status: T R L nine across the board. Does EEW use it? Yes, in several variants. Its plant brochures describe ammonia water against nitrogen oxides, lime milk spray absorbers, and at some sites sodium bicarbonate instead of lime.",
      de: "Status: durchweg T R L neun. Nutzt EEW das? Ja, in mehreren Varianten. Die Standortbroschüren beschreiben Ammoniakwasser gegen Stickoxide, Sprühabsorber mit Kalkmilch und an manchen Standorten Natriumbicarbonat statt Kalk.",
      v: { en: "TRL 9, EEW verdict card", de: "TRL 9, EEW-Antwortkarte" } },
    { en: "Three troublemakers down. But the real villains are still in the gas: dioxins, mercury and dust. Next stop: flue gas cleaning, part two.",
      de: "Drei Störenfriede erledigt. Aber die echten Bösewichte sind noch im Gas: Dioxine, Quecksilber und Staub. Nächster Halt: Rauchgasreinigung, Teil zwei.",
      v: { en: "Outro with Resti", de: "Abspann mit Resti" } },
  ],
  quiz: [
    { q: { en: "What does SNCR turn nitric oxide into?", de: "Wozu macht SNCR das Stickstoffmonoxid?" },
      o: [{ en: "Nitrogen and water", de: "Stickstoff und Wasser" }, { en: "Nitric acid", de: "Salpetersäure" }, { en: "Ammonia", de: "Ammoniak" }, { en: "Carbon dioxide", de: "Kohlendioxid" }],
      a: 0, e: { en: "4 NO + 4 NH₃ + O₂ → 4 N₂ + 6 H₂O. The products are what air mostly consists of, plus steam.", de: "4 NO + 4 NH₃ + O₂ → 4 N₂ + 6 H₂O. Die Produkte sind das, woraus Luft überwiegend besteht, plus Dampf." } },
    { q: { en: "Why is the temperature window of SNCR critical?", de: "Warum ist das Temperaturfenster der SNCR kritisch?" },
      o: [{ en: "Outside 760–1,090 °C you get either ammonia slip or extra NO", de: "Außerhalb von 760–1.090 °C gibt es entweder Ammoniakschlupf oder zusätzliches NO" }, { en: "The lances melt below 760 °C", de: "Die Lanzen schmelzen unter 760 °C" }, { en: "Urea freezes above 1,090 °C", de: "Harnstoff gefriert über 1.090 °C" }, { en: "It has no temperature window", de: "Sie hat kein Temperaturfenster" }],
      a: 0, e: { en: "Too cold: the reaction is too slow and ammonia escapes. Too hot: ammonia oxidises to NO.", de: "Zu kalt: Die Reaktion ist zu langsam, Ammoniak entweicht. Zu heiß: Ammoniak oxidiert zu NO." } },
    { q: { en: "What is the main difference between SCR and SNCR?", de: "Was ist der Hauptunterschied zwischen SCR und SNCR?" },
      o: [{ en: "SCR uses a catalyst, works at lower temperature and removes more", de: "SCR nutzt einen Katalysator, arbeitet bei niedrigerer Temperatur und entfernt mehr" }, { en: "SCR uses lime instead of ammonia", de: "SCR nutzt Kalk statt Ammoniak" }, { en: "SNCR is the more expensive one", de: "SNCR ist das teurere Verfahren" }, { en: "SCR removes dust", de: "SCR entfernt Staub" }],
      a: 0, e: { en: "SCR reaches more than 90%, up to 99%, at 250–430 °C, for a higher investment.", de: "SCR erreicht über 90 %, bis zu 99 %, bei 250–430 °C, gegen höhere Investition." } },
    { q: { en: "Which reaction captures hydrogen chloride with lime?", de: "Welche Reaktion bindet Chlorwasserstoff mit Kalk?" },
      o: [{ en: "Ca(OH)₂ + 2 HCl → CaCl₂ + 2 H₂O", de: "Ca(OH)₂ + 2 HCl → CaCl₂ + 2 H₂O" }, { en: "CaCO₃ → CaO + CO₂", de: "CaCO₃ → CaO + CO₂" }, { en: "Fe + Cl₂ → FeCl₂", de: "Fe + Cl₂ → FeCl₂" }, { en: "H₂ + O²⁻ → H₂O + 2 e⁻", de: "H₂ + O²⁻ → H₂O + 2 e⁻" }],
      a: 0, e: { en: "A base neutralises an acid: the result is a salt, calcium chloride, and water.", de: "Eine Base neutralisiert eine Säure: Es entstehen ein Salz, Calciumchlorid, und Wasser." } },
    { q: { en: "What is the trade-off of wet scrubbing?", de: "Was ist der Zielkonflikt der Nasswäsche?" },
      o: [{ en: "Best removal, but highest cost and wastewater", de: "Beste Abscheidung, aber höchste Kosten und Abwasser" }, { en: "Cheapest, but weakest removal", de: "Am günstigsten, aber schwächste Abscheidung" }, { en: "It only works for dust", de: "Sie funktioniert nur für Staub" }, { en: "It needs no water", de: "Sie braucht kein Wasser" }],
      a: 0, e: { en: "More than 98% HCl and 95% SO₂ removal, possibly with gypsum as a product, against cost and effluent treatment.", de: "Über 98 % HCl- und 95 % SO₂-Abscheidung, eventuell mit Gips als Produkt, gegen Kosten und Abwasserbehandlung." } },
  ],
};

SCENES[9] = () => ({
  svg: `${DEFS}${locator(4, "0")}
  <g data-b="1">
    <path class="ln" d="M380 500V150h200v350"/>${flame(430, 500, 1.6)}${flame(480, 504, 2.2, "b")}${flame(530, 500, 1.5, "c")}
    <path class="ln" d="M300 300h80M660 300h-80" stroke-width="5"/><path class="ln mt flow" d="M384 300q50-10 80-40M576 300q-50-10-80-40M384 300q50 10 80 40M576 300q-50 10-80 40"/>
    ${tx(290, 290, "NH₃ or urea", "NH₃ oder Harnstoff", "h mint", "end")}
    <g class="rise">${mol(440, 420, "NO")}${mol(520, 400, "NO")}</g><g class="rise" style="animation-delay:-1.5s">${mol(450, 230, "N₂", "fm")}${mol(515, 215, "H₂O", "fm")}</g>
    <rect x="700" y="210" width="26" height="200" class="fg"/><rect x="700" y="260" width="26" height="90" class="fm"/>
    ${tx(740, 268, "1,090 °C", "1.090 °C", "h")}${tx(740, 354, "760 °C", "760 °C", "h")}${tx(740, 310, "the window", "das Fenster", "m mint")}
    ${tx(740, 230, "too hot: more NO", "zu heiß: mehr NO", "m")}${tx(740, 400, "too cold: NH₃ slips", "zu kalt: NH₃-Schlupf", "m")}
  </g>
  <g data-b="2">
    <path class="ln" d="M330 150h300v300H330z"/>
    <g class="ln dim" stroke-width="1.4"><path d="M330 200h300M330 250h300M330 300h300M330 350h300M330 400h300M380 150v300M430 150v300M480 150v300M530 150v300M580 150v300"/></g>
    <path class="ln mt flow" d="M150 300h170"/><path class="ln mt flow" d="M640 300h170"/>
    <g class="ionA">${mol(200, 250, "NO")}</g><g class="ionA" style="animation-delay:-1s">${mol(190, 350, "NH₃")}</g>
    ${mol(730, 250, "N₂", "fm")}${mol(760, 350, "H₂O", "fm")}
    ${tx(480, 136, "Catalyst honeycomb: TiO₂ with V₂O₅ and WO₃", "Katalysatorwabe: TiO₂ mit V₂O₅ und WO₃", "h", "middle")}
    ${tx(480, 484, "250–430 °C, more than 90% removal", "250–430 °C, mehr als 90 % Abscheidung", "big", "middle")}
  </g>
  <g data-b="3">
    <path class="ln" d="M300 130h180v230l-90 90-90-90z"/><rect x="376" y="130" width="28" height="30" class="fw"/>
    ${dots(320, 460, 180, 330, 16, "fw sinkB", 3, 17)}
    <path class="ln mt flow" d="M150 250h150"/>${tx(150, 232, "Hot flue gas", "Heißes Rauchgas", "h")}
    ${arrow("M390 70v56", "ln")}${tx(390, 60, "Lime slurry, Ca(OH)₂", "Kalkmilch, Ca(OH)₂", "h", "middle")}
    <path class="ln mt flow" d="M480 300h150"/>
    <rect x="630" y="180" width="170" height="220" rx="8" class="fd ln"/><path class="ln dim" d="M660 200v170M690 200v170M720 200v170M750 200v170" stroke-width="6" opacity=".7"/>
    ${tx(715, 428, "Fabric filter", "Gewebefilter", "h", "middle")}${tx(390, 484, "Droplets dry to a powder of salts", "Tröpfchen trocknen zu Salzpulver", "h", "middle")}
    ${arrow("M800 240h80", "ln mt")}
  </g>
  <g data-b="4">
    ${[[250, "Stage 1: acidic", "Stufe 1: sauer", "takes HCl", "nimmt HCl"], [560, "Stage 2: alkaline", "Stufe 2: alkalisch", "takes SO₂", "nimmt SO₂"]].map((s) => `
      <rect x="${s[0]}" y="140" width="170" height="290" rx="85" class="fd ln"/>${dots(s[0] + 20, s[0] + 150, 190, 330, 14, "fm sinkB", 3, s[0])}
      <path class="fm" d="M${s[0] + 12} 380h146q-10 44-73 46-63-2-73-46z" opacity=".35"/>
      ${tx(s[0] + 85, 122, s[1], s[2], "h", "middle")}${tx(s[0] + 85, 170, s[3], s[4], "h mint", "middle")}`).join("")}
    <path class="ln mt flow" d="M110 330h140M420 200h140M730 200h130"/>
    ${tx(110, 312, "Raw gas", "Rohgas", "h")}${tx(866, 190, "Clean", "Sauber", "h mint")}
    ${arrow("M645 430v50", "ln")}${tx(660, 496, "Gypsum", "Gips", "h")}${arrow("M335 430v50", "ln")}${tx(350, 496, "Wastewater to treat", "Abwasser zur Behandlung", "h")}
  </g>`,
  html: `${intro("Flue gas cleaning I", "Rauchgasreinigung I", "Stop 9: nitrogen oxides and acid gases", "Station 9: Stickoxide und saure Gase", "TRL 9")}
  <div class="ov tl" data-b="1" style="padding:3cqw 3.5cqw;gap:1.2cqw"><h5>SNCR: ${L("ammonia into the furnace", "Ammoniak in die Feuerung")}</h5><div class="fxs"><span class="fx">4 NO + 4 NH₃ + O₂ → 4 N₂ + 6 H₂O</span></div></div>
  <div class="ov tl" data-b="2" style="padding:3cqw 3.5cqw"><h5>SCR: ${L("the same reaction on a catalyst", "dieselbe Reaktion am Katalysator")}</h5></div>
  <div class="ov right" data-b="3" style="padding:3cqw;gap:1cqw;justify-content:flex-start"><span class="fx">Ca(OH)₂ + 2 HCl → CaCl₂ + 2 H₂O</span><span class="fx ghost">Ca(OH)₂ + SO₂ → CaSO₃ + H₂O</span></div>
  <div class="ov tl" data-b="4" style="padding:3cqw 3.5cqw"><h5>${L("Wet scrubbing: the heavy artillery", "Nasswäsche: die schwere Artillerie")}</h5></div>
  ${tiles(5, [["40–150", "mg/Nm³", L("NOx allowed as daily average (EU BAT)", "NOx im Tagesmittel erlaubt (EU-BVT)")], ["> 90", "%", L("NOx removal with SCR", "NOx-Abscheidung mit SCR")], ["90–97", "%", L("HCl removal with lime, semi-dry", "HCl-Abscheidung mit Kalk, halbtrocken")], ["1.5–3".replace(".", L(".", ",")), "×", L("the lime the chemistry strictly needs", "der Kalk, den die Chemie streng genommen braucht")]])}
  ${verdict(6, L("Yes, in several variants", "Ja, in mehreren Varianten"), L("Plant brochures describe ammonia water against NOx, lime milk spray absorbers with fabric filters, and sodium bicarbonate at some sites.", "Standortbroschüren beschreiben Ammoniakwasser gegen NOx, Sprühabsorber mit Kalkmilch und Gewebefilter sowie Natriumbicarbonat an manchen Standorten."), 9)}
  ${outro(7, "Next stop: flue gas cleaning II", "Nächster Halt: Rauchgasreinigung II", "The real villains are still in the gas.", "Die echten Bösewichte sind noch im Gas.")}`,
  focus: {},
});

COURSE[10] = {
  goals: [
    { en: "Explain how activated carbon traps dioxins physically and mercury chemically.", de: "Erklären, wie Aktivkohle Dioxine physikalisch und Quecksilber chemisch bindet." },
    { en: "Compare electrostatic precipitators and fabric filters, and say why the filter cake is more than just dirt.", de: "Elektrofilter und Gewebefilter vergleichen und sagen, warum der Filterkuchen mehr ist als nur Dreck." },
    { fun: 1, en: "Accept that the most important part of a hundred-million-euro plant is, essentially, a very good vacuum cleaner bag.", de: "Akzeptieren, dass das wichtigste Teil einer Hundert-Millionen-Euro-Anlage im Grunde ein sehr guter Staubsaugerbeutel ist." },
  ],
  eew: {
    a: { en: "Yes, at its plants", de: "Ja, in den Anlagen" },
    p: { en: "EEW’s plant brochures describe activated carbon or lignite coke injection followed by fabric filters, for example at Hannover and Helmstedt. Delfzijl even runs two fabric filters in a row.", de: "Die Standortbroschüren von EEW beschreiben die Eindüsung von Aktivkohle oder Herdofenkoks mit nachgeschaltetem Gewebefilter, etwa in Hannover und Helmstedt. Delfzijl betreibt sogar zwei Gewebefilter hintereinander." },
    src: ["eewHann", "eewHelm", "eewDelf"],
  },
  src: ["db", "bat", "eewHann", "eewHelm", "eewDelf"],
  beats: [
    { en: "Part two of the clean up. The acids are gone. What is left are the smallest and nastiest passengers: dioxins, mercury and fine dust.",
      de: "Teil zwei des Aufräumens. Die Säuren sind weg. Übrig sind die kleinsten und fiesesten Passagiere: Dioxine, Quecksilber und Feinstaub.",
      v: { en: "Line locator, stage 4", de: "Linienanzeige, Stufe 4" } },
    { en: "The answer to dioxins is powdered activated carbon, blown into the gas just before the filter. Each grain is a sponge full of tiny pores, with an enormous inner surface. Dioxin molecules drift in and get stuck, held only by weak van der Waals forces. No chemical reaction. It is a parking garage, not a prison.",
      de: "Die Antwort auf Dioxine ist pulverförmige Aktivkohle, die kurz vor dem Filter ins Gas geblasen wird. Jedes Korn ist ein Schwamm voller winziger Poren mit einer enormen inneren Oberfläche. Dioxinmoleküle treiben hinein und bleiben hängen, gehalten nur von schwachen Van-der-Waals-Kräften. Keine chemische Reaktion. Es ist ein Parkhaus, kein Gefängnis.",
      v: { en: "Porous carbon grain adsorbing dioxins", de: "Poröses Kohlekorn adsorbiert Dioxine" } },
    { en: "Mercury is trickier, because elemental mercury is a slippery gas. First it gets oxidised, helped by the chlorine in the flue gas. Then it binds chemically to the carbon surface. That works best below about one hundred fifty degrees, and takes two hundred fifty to a thousand grams of carbon for every gram of mercury.",
      de: "Quecksilber ist kniffliger, denn elementares Quecksilber ist ein glitschiges Gas. Zuerst wird es oxidiert, unterstützt vom Chlor im Rauchgas. Dann bindet es chemisch an die Kohleoberfläche. Das funktioniert am besten unter etwa hundertfünfzig Grad und braucht zweihundertfünfzig bis tausend Gramm Kohle für jedes Gramm Quecksilber.",
      v: { en: "Hg⁰ → Hg²⁺ → bound on carbon", de: "Hg⁰ → Hg²⁺ → an Kohle gebunden" } },
    { en: "Now dust. Option one is the electrostatic precipitator. A wire at twenty to one hundred kilovolts charges the particles, and they fly to grounded plates. Every so often the plates are rapped and the dust falls off. It catches ninety to ninety nine point nine percent, but it is weaker on the finest particles.",
      de: "Jetzt der Staub. Variante eins ist der Elektrofilter. Ein Draht mit zwanzig bis hundert Kilovolt lädt die Partikel auf, und sie fliegen zu geerdeten Platten. Ab und zu werden die Platten abgeklopft, und der Staub fällt herunter. Er fängt neunzig bis neunundneunzig Komma neun Prozent, ist aber bei den feinsten Partikeln schwächer.",
      v: { en: "Electrostatic precipitator: wire, plates, charged particles", de: "Elektrofilter: Draht, Platten, geladene Partikel" } },
    { en: "Option two is the fabric filter, also called a baghouse. Hundreds of long filter bags, like vacuum cleaner bags. The clever part is the dust layer on them, the filter cake. It is full of lime and carbon, so the gas has to squeeze through a reactive layer one last time. More than ninety nine point nine percent of the dust is caught. This is the standard final stage at new European plants.",
      de: "Variante zwei ist der Gewebefilter. Hunderte lange Filterschläuche, wie Staubsaugerbeutel. Der Clou ist die Staubschicht darauf, der Filterkuchen. Er steckt voller Kalk und Kohle, das Gas muss sich also ein letztes Mal durch eine reaktive Schicht zwängen. Mehr als neunundneunzig Komma neun Prozent des Staubs bleiben hängen. Das ist die Standard-Endstufe neuer europäischer Anlagen.",
      v: { en: "Baghouse with filter cake", de: "Gewebefilter mit Filterkuchen" } },
    { en: "The numbers. After a fabric filter, the gas carries only about one to five milligrams of dust per cubic metre. And one warning about the electrostatic precipitator: it often runs at two hundred to four hundred fifty degrees. That overlaps the window where dioxins form again.",
      de: "Die Zahlen. Nach einem Gewebefilter enthält das Gas nur noch etwa ein bis fünf Milligramm Staub pro Kubikmeter. Und eine Warnung zum Elektrofilter: Er läuft oft bei zweihundert bis vierhundertfünfzig Grad. Das überlappt mit dem Fenster, in dem sich Dioxine neu bilden.",
      v: { en: "Four key figures", de: "Vier Kennzahlen" } },
    { en: "Status: T R L nine. Does EEW use it? Yes. Its plant brochures describe activated carbon or lignite coke followed by fabric filters. Delfzijl even has two fabric filters in a row.",
      de: "Status: T R L neun. Nutzt EEW das? Ja. Die Standortbroschüren beschreiben Aktivkohle oder Herdofenkoks mit nachgeschaltetem Gewebefilter. Delfzijl hat sogar zwei Gewebefilter hintereinander.",
      v: { en: "TRL 9, EEW verdict card", de: "TRL 9, EEW-Antwortkarte" } },
    { en: "The gas is clean and leaves through the stack. But everything we caught has to go somewhere. Last regular stop: residues.",
      de: "Das Gas ist sauber und verlässt den Kamin. Aber alles, was wir eingefangen haben, muss irgendwohin. Letzte reguläre Station: die Reststoffe.",
      v: { en: "Outro with Resti", de: "Abspann mit Resti" } },
  ],
  quiz: [
    { q: { en: "How does activated carbon hold dioxins?", de: "Wie hält Aktivkohle Dioxine fest?" },
      o: [{ en: "By burning them", de: "Indem sie sie verbrennt" }, { en: "By physical adsorption in its micropores (van der Waals forces)", de: "Durch physikalische Adsorption in ihren Mikroporen (Van-der-Waals-Kräfte)" }, { en: "By dissolving them in water", de: "Indem sie sie in Wasser löst" }, { en: "By magnetism", de: "Durch Magnetismus" }],
      a: 1, e: { en: "No new chemical bond forms. The huge inner surface of the pores does the work.", de: "Es entsteht keine neue chemische Bindung. Die riesige innere Oberfläche der Poren erledigt die Arbeit." } },
    { q: { en: "Why must elemental mercury be oxidised first?", de: "Warum muss elementares Quecksilber zuerst oxidiert werden?" },
      o: [{ en: "Oxidised mercury binds far better to the carbon surface", de: "Oxidiertes Quecksilber bindet viel besser an die Kohleoberfläche" }, { en: "Elemental mercury is solid", de: "Elementares Quecksilber ist fest" }, { en: "To make it visible", de: "Um es sichtbar zu machen" }, { en: "It does not need to be", de: "Das muss es gar nicht" }],
      a: 0, e: { en: "Chlorine species in the gas help with the oxidation. Capture works best below about 150 °C.", de: "Chlorverbindungen im Gas helfen bei der Oxidation. Die Abscheidung funktioniert am besten unter etwa 150 °C." } },
    { q: { en: "How does an electrostatic precipitator remove dust?", de: "Wie entfernt ein Elektrofilter Staub?" },
      o: [{ en: "It charges particles with high voltage so they migrate to grounded plates", de: "Er lädt Partikel mit Hochspannung auf, sodass sie zu geerdeten Platten wandern" }, { en: "It sieves them through cloth", de: "Er siebt sie durch Gewebe" }, { en: "It washes them out with water", de: "Er wäscht sie mit Wasser aus" }, { en: "It burns them", de: "Er verbrennt sie" }],
      a: 0, e: { en: "A corona discharge at 20–100 kV does the charging. It is a purely physical process.", de: "Eine Koronaentladung bei 20–100 kV übernimmt das Aufladen. Es ist ein rein physikalischer Vorgang." } },
    { q: { en: "Why is the filter cake on a fabric filter valuable?", de: "Warum ist der Filterkuchen auf einem Gewebefilter wertvoll?" },
      o: [{ en: "It contains lime and carbon and acts as a final reaction and adsorption layer", de: "Er enthält Kalk und Kohle und wirkt als letzte Reaktions- und Adsorptionsschicht" }, { en: "It can be sold as fertiliser", de: "Er lässt sich als Dünger verkaufen" }, { en: "It cools the gas", de: "Er kühlt das Gas" }, { en: "It is not; it only blocks the filter", de: "Ist er nicht; er verstopft nur den Filter" }],
      a: 0, e: { en: "The gas must pass through the cake, which gives the injected reagents extra contact time.", de: "Das Gas muss durch den Kuchen, das gibt den eingedüsten Reagenzien zusätzliche Kontaktzeit." } },
    { q: { en: "What is a known weakness of electrostatic precipitators in waste plants?", de: "Was ist eine bekannte Schwäche von Elektrofiltern in Abfallanlagen?" },
      o: [{ en: "Their 200–450 °C operating range can overlap the dioxin re-formation window", de: "Ihr Betriebsbereich von 200–450 °C kann mit dem Dioxin-Neubildungsfenster überlappen" }, { en: "They need lime", de: "Sie brauchen Kalk" }, { en: "They produce wastewater", de: "Sie erzeugen Abwasser" }, { en: "They cannot remove coarse dust", de: "Sie können groben Staub nicht entfernen" }],
      a: 0, e: { en: "Fly ash sitting on hot plates at 200–400 °C is exactly the recipe for de novo synthesis from stop 2.", de: "Flugasche auf heißen Platten bei 200–400 °C ist genau das Rezept für die De-novo-Synthese aus Station 2." } },
  ],
};

const hexa = (x, y, cls = "") => `<g class="${cls}"><path class="ln mt" d="M${x} ${y - 9}l8 4.5v9l-8 4.5-8-4.5v-9zM${x + 22} ${y - 9}l8 4.5v9l-8 4.5-8-4.5v-9z" stroke-width="1.6"/></g>`;

SCENES[10] = () => ({
  svg: `${DEFS}${locator(4, "0")}
  <g data-b="1">
    <path class="fg ln" d="M330 300q-30-120 90-150 130-40 200 50 70 100-20 190-110 80-220 10-40-40-50-100z"/>
    <path d="M330 290q60 10 90-20M420 150q10 70 60 80M620 200q-70 20-80 70M600 390q-40-60-100-50M380 400q30-50 90-40M480 230q20 40 0 100" fill="none" stroke="#161616" stroke-width="12" stroke-linecap="round"/>
    ${hexa(180, 220, "ionA")}${hexa(170, 330, "ionA")}${hexa(210, 420, "ionA")}
    ${hexa(456, 258)}${hexa(520, 300)}${hexa(420, 380)}
    ${tx(480, 500, "One grain of activated carbon, magnified", "Ein Korn Aktivkohle, vergrößert", "h", "middle")}
    ${tx(700, 220, "Pores", "Poren", "big")}${tx(700, 246, "enormous inner surface", "enorme innere Oberfläche", "m")}
    ${tx(700, 330, "Dioxins park here", "Dioxine parken hier", "h mint")}${tx(700, 352, "held by van der Waals forces", "gehalten von Van-der-Waals-Kräften", "m")}
  </g>
  <g data-b="2">
    ${mol(190, 270, "Hg⁰", "fd ln", 44)}${arrow("M246 270h110", "ln")}${tx(300, 252, "+ Cl", "+ Cl", "h mint", "middle")}
    ${mol(420, 270, "Hg²⁺", "fd ln", 44)}${arrow("M476 270h110", "ln")}
    <rect x="600" y="210" width="220" height="120" rx="8" class="fg ln"/>${mol(660, 240, "Hg", "fm", 18)}${mol(730, 300, "Hg", "fm", 18)}${mol(780, 250, "Hg", "fm", 18)}
    ${tx(190, 350, "slippery gas", "glitschiges Gas", "h", "middle")}${tx(420, 350, "oxidised", "oxidiert", "h", "middle")}${tx(710, 362, "bound to the carbon", "an die Kohle gebunden", "h mint", "middle")}
    ${tx(480, 450, "Best below about 150 °C", "Am besten unter etwa 150 °C", "big", "middle")}${tx(480, 478, "250 to 1,000 g of carbon per gram of mercury", "250 bis 1.000 g Kohle pro Gramm Quecksilber", "m", "middle")}
  </g>
  <g data-b="3">
    <rect x="250" y="150" width="14" height="290" class="fw"/><rect x="696" y="150" width="14" height="290" class="fw"/>
    <path class="ln mt" d="M480 130v330" stroke-width="3"/><g class="pulse"><circle cx="480" cy="295" r="26" class="ln mt" opacity=".5"/></g>
    ${[[190, 0], [250, 0.4], [320, 0.8], [390, 1.2]].map((p, i) => `<g class="${i % 2 ? "toL" : "toR"}" style="animation-delay:-${p[1]}s"><circle cx="${i % 2 ? 450 : 510}" cy="${p[0]}" r="7" class="fgrey"/><text x="${i % 2 ? 450 : 510}" y="${p[0] + 3.5}" text-anchor="middle" style="font-size:9px;font-weight:700">−</text></g>`).join("")}
    ${tx(480, 116, "Wire: 20–100 kV", "Draht: 20–100 kV", "h mint", "middle")}${tx(232, 300, "Grounded plate", "Geerdete Platte", "h", "end")}${tx(726, 300, "Grounded plate", "Geerdete Platte", "h")}
    <path class="fgrey" d="M230 470h60l-12 26h-36zM676 470h60l-12 26h-36z"/>${tx(480, 496, "Rapped off into hoppers", "Abgeklopft in Trichter", "m", "middle")}
  </g>
  <g data-b="4">
    <path class="ln" d="M250 120h460v300l-60 60H310l-60-60z"/><line class="ln" x1="250" y1="170" x2="710" y2="170"/>
    ${[310, 395, 480, 565, 650].map((x) => `<rect x="${x - 22}" y="170" width="44" height="220" rx="20" class="fd ln"/><rect x="${x - 27}" y="186" width="10" height="200" rx="5" class="fgrey"/><rect x="${x + 17}" y="186" width="10" height="200" rx="5" class="fgrey"/><path class="ln mt flow" d="M${x} 380V132"/>`).join("")}
    <path class="ln mt flow" d="M110 400h140"/>${tx(110, 382, "Dusty gas", "Staubiges Gas", "h")}
    <path class="ln mt flow" d="M710 145h130"/>${tx(848, 150, "Clean", "Sauber", "h mint")}
    ${tx(740, 300, "Filter cake:", "Filterkuchen:", "h")}${tx(740, 322, "lime + carbon + dust", "Kalk + Kohle + Staub", "m")}${tx(740, 342, "a last reactive layer", "eine letzte reaktive Schicht", "m mint")}
    ${arrow("M480 480v30", "ln")}${tx(500, 510, "Fly ash", "Flugasche", "m")}
  </g>`,
  html: `${intro("Flue gas cleaning II", "Rauchgasreinigung II", "Stop 10: activated carbon and filters", "Station 10: Aktivkohle und Filter", "TRL 9")}
  <div class="ov tl" data-b="1" style="padding:3cqw 3.5cqw"><h5>${L("A parking garage for dioxins", "Ein Parkhaus für Dioxine")}</h5></div>
  <div class="ov tl" data-b="2" style="padding:3cqw 3.5cqw"><h5>${L("Mercury: oxidise first, then bind", "Quecksilber: erst oxidieren, dann binden")}</h5></div>
  <div class="ov tl" data-b="3" style="padding:2.4cqw 3.5cqw"><h5>${L("Electrostatic precipitator", "Elektrofilter")}</h5></div>
  <div class="ov tl" data-b="4" style="padding:2cqw 3.5cqw"><h5>${L("Fabric filter", "Gewebefilter")}</h5></div>
  ${tiles(5, [["1–5", "mg/Nm³", L("dust left after a fabric filter", "Reststaub nach einem Gewebefilter")], ["> 99.9".replace(".", L(".", ",")), "%", L("of the dust caught, even the finest", "des Staubs gefangen, auch der feinste")], ["20–100", "kV", L("on the wire of an electrostatic precipitator", "am Draht eines Elektrofilters")], ["200–450", "°C", L("its range: overlaps the dioxin window", "sein Bereich: überlappt das Dioxinfenster")]])}
  ${verdict(6, L("Yes, at its plants", "Ja, in den Anlagen"), L("Plant brochures describe activated carbon or lignite coke followed by fabric filters. Delfzijl runs two fabric filters in a row.", "Standortbroschüren beschreiben Aktivkohle oder Herdofenkoks mit nachgeschaltetem Gewebefilter. Delfzijl betreibt zwei Gewebefilter hintereinander."), 9)}
  ${outro(7, "Next stop: residues", "Nächster Halt: Reststoffe", "Everything we caught has to go somewhere.", "Alles Eingefangene muss irgendwohin.")}`,
  focus: {},
});

COURSE[11] = {
  goals: [
    { en: "Follow bottom ash from the quench to a road embankment, including metal recovery and carbonation.", de: "Die Schlacke vom Nassentschlacker bis in den Straßendamm verfolgen, einschließlich Metallrückgewinnung und Karbonatisierung." },
    { en: "Explain why fly ash is hazardous, and compare cement stabilisation with backfilling in salt mines.", de: "Erklären, warum Flugasche gefährlich ist, und die Zementverfestigung mit dem Versatz in Salzbergwerken vergleichen." },
    { fun: 1, en: "Drive over a road and wonder, with affection, whose pizza box you are driving on.", de: "Über eine Straße fahren und sich liebevoll fragen, auf wessen Pizzakarton man gerade fährt." },
  ],
  eew: {
    a: { en: "No, partners do the treatment", de: "Nein, das machen Partner" },
    p: { en: "According to EEW’s Sustainability Report 2025, metals and minerals are recovered from the bottom ash, as a rule in multi-stage treatment lines at specialised partner companies. Fly ash and filter dust go downstream as backfill material in mining. EEW’s own part ends with quenching the ash in the plant’s water bath. Tar does not arise, because EEW does not gasify.", de: "Laut EEW-Nachhaltigkeitsbericht 2025 werden Metalle und Mineralik aus der Rostasche in der Regel über mehrstufige Aufbereitungslinien bei spezialisierten Partnerunternehmen zurückgewonnen. Flugasche und Filterstaub gehen nachgelagert als Versatzmaterial in den Bergbau. Der eigene Teil von EEW endet mit dem Abkühlen der Asche im Wasserbad der Anlage. Teer entsteht nicht, weil EEW nicht vergast." },
    src: ["eewRep77", "eewRep11"],
  },
  src: ["db", "eewRep77", "eewRep11", "eewHann", "eewHelm"],
  beats: [
    { en: "End of the line. The energy is sold, the gas is clean. Two piles are left. Bottom ash from the grate, twenty to twenty five percent of the waste by mass. And fly ash from the filters. I have a personal interest in this stop. I am in the first pile.",
      de: "Endstation. Die Energie ist verkauft, das Gas ist sauber. Zwei Haufen bleiben übrig. Die Schlacke vom Rost, zwanzig bis fünfundzwanzig Prozent der Abfallmasse. Und die Flugasche aus den Filtern. An dieser Station habe ich ein persönliches Interesse. Ich liege im ersten Haufen.",
      v: { en: "Line locator, stage 4", de: "Linienanzeige, Stufe 4" } },
    { en: "Bottom ash first. It drops into a water bath in the plant. Then it leaves for a treatment line, usually run by a specialised partner. Screens sort by size and crushers break the lumps. A magnet pulls out iron. And our old friend the eddy current separator flings out aluminium and copper. One to five percent of the ash is non ferrous metal. That is a mine on a conveyor belt.",
      de: "Zuerst die Schlacke. Sie fällt in das Wasserbad der Anlage. Dann geht sie in eine Aufbereitungslinie, meist bei einem spezialisierten Partner. Siebe sortieren nach Größe, Brecher zerkleinern die Brocken. Ein Magnet zieht das Eisen heraus. Und unser alter Freund, der Wirbelstromabscheider, schleudert Aluminium und Kupfer heraus. Ein bis fünf Prozent der Schlacke sind Nichteisenmetalle. Das ist ein Bergwerk auf dem Förderband.",
      v: { en: "Quench, screen, crusher, magnet, eddy current", de: "Nassentschlacker, Sieb, Brecher, Magnet, Wirbelstrom" } },
    { en: "The mineral rest is aged outdoors for weeks. Rain and air do the chemistry: calcium hydroxide plus carbon dioxide gives calcium carbonate and water. That is carbonation. It lowers the pH and locks metals in place. After that the ash is a construction material, used under roads and in landfill construction.",
      de: "Der mineralische Rest altert wochenlang im Freien. Regen und Luft erledigen die Chemie: Calciumhydroxid plus Kohlendioxid ergibt Calciumcarbonat und Wasser. Das ist die Karbonatisierung. Sie senkt den pH-Wert und hält Metalle fest. Danach ist die Schlacke ein Baustoff, eingesetzt unter Straßen und im Deponiebau.",
      v: { en: "Ageing heap; Ca(OH)₂ + CO₂ → CaCO₃ + H₂O", de: "Alterungshalde; Ca(OH)₂ + CO₂ → CaCO₃ + H₂O" } },
    { en: "Fly ash is a different animal. It concentrates everything we caught: heavy metals, leftover dioxins and soluble salts. It is hazardous waste. The textbook treatment is to mix it with cement. As the cement hardens, its crystals bind lead, zinc and chromium, and a mineral called Friedel’s salt locks up the chloride. More than ninety eight percent of the metals stay put.",
      de: "Die Flugasche ist ein anderes Kaliber. Sie konzentriert alles, was wir eingefangen haben: Schwermetalle, restliche Dioxine und lösliche Salze. Sie ist gefährlicher Abfall. Die Lehrbuchbehandlung ist das Mischen mit Zement. Beim Aushärten binden seine Kristalle Blei, Zink und Chrom, und ein Mineral namens Friedelsches Salz schließt das Chlorid ein. Mehr als achtundneunzig Prozent der Metalle bleiben an Ort und Stelle.",
      v: { en: "Cement block locking in Pb, Zn, Cr and chloride", de: "Zementblock schließt Pb, Zn, Cr und Chlorid ein" } },
    { en: "There is a second route, and it is where EEW’s fly ash ends up. The ash is mixed into a slurry and pumped into the cavities of old mines, where it hardens and supports the rock. Deep underground, dry, and sealed off for good. A different method, the same goal: safe isolation for the long term.",
      de: "Es gibt einen zweiten Weg, und dort landet die Flugasche von EEW. Die Asche wird zu einem Brei angemischt und in die Hohlräume alter Bergwerke gepumpt, wo sie aushärtet und das Gebirge stützt. Tief unter der Erde, trocken und dauerhaft abgeschlossen. Eine andere Methode, dasselbe Ziel: sichere Isolation auf lange Sicht.",
      v: { en: "Mine backfilling: shaft, cavern, slurry", de: "Bergversatz: Schacht, Hohlraum, Versatzbrei" } },
    { en: "One footnote for the gasification branch. Its residue problem is tar. You can crack it with heat at a thousand to twelve hundred fifty degrees, split it on a catalyst, or wash it out with an oil scrubber that removes eighty to ninety two percent. Since tar only exists where you gasify, this is not an issue on the main line.",
      de: "Eine Fußnote für den Vergasungsabzweig. Sein Reststoffproblem ist der Teer. Man kann ihn mit Hitze bei tausend bis zwölfhundertfünfzig Grad spalten, an einem Katalysator zerlegen oder mit einem Ölwäscher auswaschen, der achtzig bis zweiundneunzig Prozent entfernt. Da Teer nur entsteht, wo vergast wird, ist das auf der Hauptlinie kein Thema.",
      v: { en: "Three ways to clean tar", de: "Drei Wege der Teerreinigung" } },
    { en: "Does EEW treat its residues itself? No. The bottom ash is quenched in the plant’s water bath and then handed to specialised partners, who recover the metals and the minerals. Fly ash and filter dust also go to partners, as backfill for mines. And tar never arises, because EEW does not gasify.",
      de: "Behandelt EEW seine Reststoffe selbst? Nein. Die Schlacke wird im Wasserbad der Anlage abgekühlt und dann an spezialisierte Partner übergeben, die Metalle und Mineralik zurückgewinnen. Auch Flugasche und Filterstaub gehen an Partner, als Versatz für Bergwerke. Und Teer entsteht gar nicht, weil EEW nicht vergast.",
      v: { en: "EEW verdict card", de: "EEW-Antwortkarte" } },
    { en: "And that is where I end up: under a road, holding up your morning commute. Not bad for a pizza box. One stop left: the final, where you choose the route.",
      de: "Und dort lande ich: unter einer Straße, wo ich euren Weg zur Arbeit trage. Nicht schlecht für einen Pizzakarton. Eine Station bleibt: das Finale, in dem ihr die Route wählt.",
      v: { en: "Outro: Resti under the road", de: "Abspann: Resti unter der Straße" } },
  ],
  quiz: [
    { q: { en: "Roughly how much of the incoming waste mass ends up as bottom ash?", de: "Wie viel der angelieferten Abfallmasse wird ungefähr zu Schlacke?" },
      o: [{ en: "1 to 2%", de: "1 bis 2 %" }, { en: "20 to 25%", de: "20 bis 25 %" }, { en: "50 to 60%", de: "50 bis 60 %" }, { en: "90%", de: "90 %" }],
      a: 1, e: { en: "The volume shrinks by about 90%, but a fifth to a quarter of the mass remains.", de: "Das Volumen schrumpft um etwa 90 %, aber ein Fünftel bis ein Viertel der Masse bleibt." } },
    { q: { en: "Which machine recovers aluminium and copper from bottom ash?", de: "Welche Maschine holt Aluminium und Kupfer aus der Schlacke?" },
      o: [{ en: "The overband magnet", de: "Der Überbandmagnet" }, { en: "The eddy current separator", de: "Der Wirbelstromabscheider" }, { en: "The spray dryer", de: "Der Sprühabsorber" }, { en: "The cyclone", de: "Der Zyklon" }],
      a: 1, e: { en: "The same Lenz’s law trick as at stop 1. The magnet only gets the iron.", de: "Derselbe Trick mit der Lenzschen Regel wie an Station 1. Der Magnet erwischt nur das Eisen." } },
    { q: { en: "What does carbonation do during ageing?", de: "Was bewirkt die Karbonatisierung während der Alterung?" },
      o: [{ en: "Ca(OH)₂ + CO₂ → CaCO₃ + H₂O: pH drops and metals leach less", de: "Ca(OH)₂ + CO₂ → CaCO₃ + H₂O: Der pH sinkt, Metalle werden weniger ausgelaugt" }, { en: "It melts the ash", de: "Sie schmilzt die Schlacke" }, { en: "It adds carbon as fuel", de: "Sie fügt Kohlenstoff als Brennstoff hinzu" }, { en: "It makes the ash magnetic", de: "Sie macht die Schlacke magnetisch" }],
      a: 0, e: { en: "CO₂ from the air turns reactive lime into stable limestone. That takes weeks to months.", de: "CO₂ aus der Luft macht aus reaktivem Kalk stabilen Kalkstein. Das dauert Wochen bis Monate." } },
    { q: { en: "Why is fly ash classified as hazardous?", de: "Warum gilt Flugasche als gefährlicher Abfall?" },
      o: [{ en: "It concentrates heavy metals, residual dioxins and soluble salts", de: "Sie konzentriert Schwermetalle, restliche Dioxine und lösliche Salze" }, { en: "It is radioactive", de: "Sie ist radioaktiv" }, { en: "It is still burning", de: "Sie brennt noch" }, { en: "It is too coarse", de: "Sie ist zu grob" }],
      a: 0, e: { en: "Flue gas cleaning works by moving pollutants from the gas into this solid. Then the solid needs a safe home.", de: "Die Rauchgasreinigung verlagert Schadstoffe aus dem Gas in diesen Feststoff. Dann braucht der Feststoff ein sicheres Zuhause." } },
    { q: { en: "According to EEW’s Sustainability Report 2025, who recovers metals and minerals from its bottom ash?", de: "Wer gewinnt laut EEW-Nachhaltigkeitsbericht 2025 Metalle und Mineralik aus der Rostasche zurück?" },
      o: [{ en: "EEW, in its own treatment line at every plant", de: "EEW, in einer eigenen Aufbereitungslinie an jeder Anlage" }, { en: "As a rule, specialised partner companies", de: "In der Regel spezialisierte Partnerunternehmen" }, { en: "Nobody; the ash is landfilled untreated", de: "Niemand; die Asche wird unbehandelt deponiert" }, { en: "The municipalities that deliver the waste", de: "Die Kommunen, die den Abfall anliefern" }],
      a: 1, e: { en: "EEW quenches the ash in the plant and hands it on. Multi-stage treatment lines at partner companies recover the metals and minerals.", de: "EEW kühlt die Asche in der Anlage ab und gibt sie weiter. Mehrstufige Aufbereitungslinien bei Partnerunternehmen gewinnen Metalle und Mineralik zurück." } },
  ],
};

SCENES[11] = () => ({
  svg: `${DEFS}${locator(4, "0")}
  <g data-b="1">
    <line class="ln" x1="40" y1="372" x2="920" y2="372" stroke-width="4"/><path class="ln dim flow" d="M40 384h880"/>
    <g class="beltA"><rect x="0" y="352" width="18" height="14" class="fgrey"/><rect x="60" y="356" width="12" height="10" class="fw"/><circle cx="120" cy="360" r="7" class="fm"/><rect x="170" y="354" width="16" height="12" class="fgrey"/></g>
    ${box(50, 220, 130, 80, "1 Water bath", "1 Wasserbad", "cools the ash", "kühlt die Schlacke")}${box(210, 220, 130, 80, "2 Screens", "2 Siebe", "sort by size", "nach Größe")}${box(370, 220, 130, 80, "3 Crusher", "3 Brecher", "breaks lumps", "bricht Brocken")}
    ${box(530, 220, 130, 80, "4 Magnet", "4 Magnet", "iron, steel", "Eisen, Stahl")}
    <rect x="690" y="220" width="200" height="80" rx="8" class="fm"/><text x="790" y="256" text-anchor="middle" class="h" style="fill:#161616">${L("5 Eddy current", "5 Wirbelstrom")}</text><text x="790" y="278" text-anchor="middle" style="fill:#161616;font-size:11.5px">${L("aluminium, copper", "Aluminium, Kupfer")}</text>
    ${tx(480, 450, "1–5% of the ash is non-ferrous metal", "1–5 % der Schlacke sind Nichteisenmetalle", "big", "middle")}
  </g>
  <g data-b="2">
    <path class="ln dim" d="M80 440h800"/><path class="fgrey" d="M180 440l180-190 110 80 90-60 220 170z"/>
    ${dots(240, 700, 110, 180, 10, "fm sinkB", 4, 12)}${tx(780, 150, "CO₂ and rain", "CO₂ und Regen", "h mint", "middle")}
    <g class="bob">${resti(130, 404, 1.6, "", true)}</g>
    ${tx(480, 480, "Aged outdoors for weeks, then used under roads", "Wochenlange Alterung im Freien, dann Einsatz unter Straßen", "h", "middle")}
  </g>
  <g data-b="3">
    <rect x="330" y="170" width="300" height="250" rx="8" class="fgrey ln"/>
    <g class="ln" stroke="#161616" stroke-width="1.4" opacity=".5"><path d="M330 232h300M330 294h300M330 356h300M405 170v250M480 170v250M555 170v250"/></g>
    ${mol(368, 202, "Pb", "fm")}${mol(518, 264, "Zn", "fm")}${mol(442, 326, "Cr", "fm")}${mol(592, 388, "Cl⁻", "fd ln")}${mol(368, 388, "Hg", "fm")}${mol(592, 202, "Cl⁻", "fd ln")}
    ${tx(480, 452, "Cement block", "Zementblock", "big", "middle")}
    ${tx(300, 250, "Cement crystals", "Zementkristalle", "h", "end")}${tx(300, 272, "bind lead, zinc, chromium", "binden Blei, Zink, Chrom", "m", "end")}
    ${tx(660, 330, "Friedel’s salt", "Friedelsches Salz", "h")}${tx(660, 352, "locks up the chloride", "schließt das Chlorid ein", "m")}
  </g>
  <g data-b="4">
    <path class="ln" d="M40 170h880"/><path class="fg" d="M40 172h880v330H40z" opacity=".5"/>
    <rect x="440" y="110" width="40" height="60" class="fd ln"/><path class="ln" d="M452 170v170M468 170v170"/>
    <rect x="250" y="340" width="460" height="120" rx="40" fill="#161616" class="ln"/>
    <rect x="254" y="400" width="452" height="56" rx="26" class="fgrey fillUp"/>
    <path class="ln mt flow" d="M460 120v260"/>
    ${tx(500, 136, "Ash slurry goes down", "Aschebrei geht nach unten", "h")}${tx(480, 490, "Old mine cavity: filled, hardened, sealed", "Alter Bergwerkshohlraum: verfüllt, ausgehärtet, verschlossen", "h", "middle")}
    ${tx(740, 300, "Supports the rock", "Stützt das Gebirge", "m")}${tx(120, 150, "Surface", "Oberfläche", "m")}
  </g>
  <g data-b="5">
    ${box(70, 200, 240, 130, "Thermal cracking", "Thermisches Spalten", "1,000–1,250 °C; costs energy", "1.000–1.250 °C; kostet Energie")}
    ${box(360, 200, 240, 130, "Catalytic cracking", "Katalytisches Spalten", "efficient; catalyst can be poisoned", "effizient; Katalysator vergiftbar")}
    ${box(650, 200, 240, 130, "Oil scrubbing", "Ölwäsche", "removes 80–92%; tar recycled", "entfernt 80–92 %; Teer zurückgeführt")}
    ${tx(480, 400, "Only needed where you gasify", "Nur nötig, wo vergast wird", "big", "middle")}
  </g>
  <g data-b="7">
    <path class="fg" d="M0 400h960v140H0z"/><path class="ln" d="M0 400h960"/><path class="ln" d="M40 372h880" stroke-dasharray="40 30" stroke-width="3" opacity=".6"/>
    <g class="beltA"><rect x="0" y="352" width="70" height="26" rx="8" class="fw"/><circle cx="16" cy="382" r="8" class="fgrey"/><circle cx="54" cy="382" r="8" class="fgrey"/></g>
    <g class="bob">${resti(760, 460, 2.4, "", true)}</g>
  </g>`,
  html: `${intro("End of the line: residues", "Endstation: Reststoffe", "Stop 11: bottom ash, fly ash, tar", "Station 11: Schlacke, Flugasche, Teer", "TRL 9")}
  <div class="ov tl" data-b="1" style="padding:3cqw 3.5cqw"><h5>${L("Bottom ash: a mine on a conveyor belt", "Schlacke: ein Bergwerk auf dem Förderband")}</h5></div>
  <div class="ov tl" data-b="2" style="padding:3cqw 3.5cqw;gap:1.2cqw"><h5>${L("Ageing: air does the chemistry", "Alterung: Die Luft macht die Chemie")}</h5><div class="fxs"><span class="fx">Ca(OH)₂ + CO₂ → CaCO₃ + H₂O</span></div></div>
  <div class="ov tl" data-b="3" style="padding:3cqw 3.5cqw"><h5>${L("Fly ash: lock it in cement", "Flugasche: in Zement einschließen")}</h5></div>
  <div class="ov tl" data-b="4" style="padding:2cqw 3.5cqw"><h5>${L("Or put it back underground", "Oder zurück unter die Erde")}</h5></div>
  <div class="ov tl" data-b="5" style="padding:3cqw 3.5cqw"><h5>${L("Footnote: tar from gasification", "Fußnote: Teer aus der Vergasung")}</h5></div>
  ${verdict(6, L("No, partners do the treatment", "Nein, das machen Partner"), L("EEW quenches the bottom ash in the plant. Specialised partners recover metals and minerals; fly ash and filter dust go to partners as mine backfill. No tar: EEW does not gasify.", "EEW kühlt die Schlacke in der Anlage ab. Spezialisierte Partner gewinnen Metalle und Mineralik zurück; Flugasche und Filterstaub gehen als Bergversatz an Partner. Kein Teer: EEW vergast nicht."))}
  <div class="ov tl" data-b="7" style="padding:5cqw 7cqw"><h4 style="max-width:14ch">${L("Next stop: the final", "Nächster Halt: das Finale")}</h4><p>${L("Not bad for a pizza box.", "Nicht schlecht für einen Pizzakarton.")}</p></div>`,
  focus: {},
});

/* ---------- station 12: final ---------- */
STATIONS[12].live = true;
const FINAL_NEW = [
  { q: { en: "A city has 300,000 tonnes a year of unsorted household waste and wants proven technology. Which route fits?", de: "Eine Stadt hat 300.000 Tonnen unsortierten Hausmüll pro Jahr und will bewährte Technik. Welche Route passt?" },
    o: [{ en: "Moving grate incineration", de: "Rostfeuerung" }, { en: "Plasma gasification", de: "Plasmavergasung" }, { en: "Hydrothermal liquefaction", de: "Hydrothermale Verflüssigung" }, { en: "Bioethanol fermentation", de: "Bioethanol-Fermentation" }],
    a: 0, e: { en: "The grate handles unsorted, mixed waste at TRL 9. The others need prepared or wet organic feed, or lack the track record.", de: "Der Rost verträgt unsortierten, gemischten Abfall bei TRL 9. Die anderen brauchen aufbereiteten oder nassen organischen Einsatzstoff oder haben zu wenig Referenzen." } },
  { q: { en: "A water utility must dispose of wet sewage sludge and wants to recover phosphorus later. Which route fits?", de: "Ein Wasserverband muss nassen Klärschlamm entsorgen und will später Phosphor zurückgewinnen. Welche Route passt?" },
    o: [{ en: "Co-firing in a cement kiln", de: "Mitverbrennung im Zementwerk" }, { en: "Fluidized bed mono-incineration", de: "Wirbelschicht-Monoverbrennung" }, { en: "Landfill with gas capture", de: "Deponie mit Gasfassung" }, { en: "Entrained flow gasification", de: "Flugstromvergasung" }],
    a: 1, e: { en: "The fluidized bed suits wet, uniform fuel, and burning sludge on its own keeps the phosphorus recoverable from the ash.", de: "Die Wirbelschicht passt zu nassem, gleichmäßigem Brennstoff, und die Monoverbrennung hält den Phosphor in der Asche rückgewinnbar." } },
  { q: { en: "A canteen operator has clean food waste and wants renewable gas for the grid. Which route fits?", de: "Ein Kantinenbetreiber hat saubere Speisereste und will erneuerbares Gas fürs Netz. Welche Route passt?" },
    o: [{ en: "Anaerobic digestion with upgrading to biomethane", de: "Vergärung mit Aufbereitung zu Biomethan" }, { en: "Mass-burn incineration", de: "Rostfeuerung" }, { en: "Slow pyrolysis", de: "Langsame Pyrolyse" }, { en: "Transesterification", de: "Umesterung" }],
    a: 0, e: { en: "Wet organics are what the microbes want. The biogas can be cleaned and upgraded to biomethane.", de: "Nasse Organik ist genau das, was die Mikroben wollen. Das Biogas lässt sich reinigen und zu Biomethan aufbereiten." } },
  { q: { en: "Which of these technologies is proven in full commercial operation (TRL 9)?", de: "Welche dieser Technologien ist im kommerziellen Dauerbetrieb bewährt (TRL 9)?" },
    o: [{ en: "Mixed waste pyrolysis", de: "Pyrolyse von gemischtem Abfall" }, { en: "Solid oxide fuel cells on syngas", de: "Festoxid-Brennstoffzellen mit Synthesegas" }, { en: "Hydrothermal liquefaction", de: "Hydrothermale Verflüssigung" }, { en: "Mass-burn incineration", de: "Rostfeuerung" }],
    a: 3, e: { en: "Waste pyrolysis sits at 4–7, fuel cells on waste gas at 4–5, HTL at 6–8.", de: "Abfallpyrolyse liegt bei 4–7, Brennstoffzellen mit Abfallgas bei 4–5, HTL bei 6–8." } },
  { q: { en: "A start-up pitches a plasma plant with “huge net electricity output”. What is the first thing to check?", de: "Ein Start-up präsentiert eine Plasmaanlage mit „enormem Nettostromertrag“. Was prüft man zuerst?" },
    o: [{ en: "The colour of the slag", de: "Die Farbe der Schlacke" }, { en: "The electricity the torches consume", de: "Den Strom, den die Brenner verbrauchen" }, { en: "The height of the stack", de: "Die Höhe des Kamins" }, { en: "The number of bunker cranes", de: "Die Zahl der Bunkerkräne" }],
    a: 1, e: { en: "Plasma torches use so much power that net output can approach zero. Many projects underperformed for this reason.", de: "Plasmabrenner brauchen so viel Strom, dass der Nettoertrag gegen null gehen kann. Viele Projekte haben deshalb enttäuscht." } },
  { q: { en: "Why can’t you simply bolt a gas engine onto a grate-fired plant?", de: "Warum kann man an eine Rostfeuerung nicht einfach einen Gasmotor anschließen?" },
    o: [{ en: "Gas engines are forbidden in waste plants", de: "Gasmotoren sind in Abfallanlagen verboten" }, { en: "The grate delivers hot, fully burned flue gas, not a fuel gas", de: "Der Rost liefert heißes, ausgebranntes Rauchgas, kein Brenngas" }, { en: "Engines only run on diesel", de: "Motoren laufen nur mit Diesel" }, { en: "The engine would be too efficient", de: "Der Motor wäre zu effizient" }],
    a: 1, e: { en: "Combustion ends in heat, so the match is a boiler and steam turbine. Engines need gas from a gasifier, digester or landfill.", de: "Verbrennung endet in Wärme, dazu passen Kessel und Dampfturbine. Motoren brauchen Gas aus Vergaser, Fermenter oder Deponie." } },
  { q: { en: "A plant must cut nitrogen oxides by more than 90%. Which technique is the safe choice?", de: "Eine Anlage muss Stickoxide um mehr als 90 % senken. Welche Technik ist die sichere Wahl?" },
    o: [{ en: "SNCR", de: "SNCR" }, { en: "SCR", de: "SCR" }, { en: "A fabric filter", de: "Ein Gewebefilter" }, { en: "Activated carbon", de: "Aktivkohle" }],
    a: 1, e: { en: "SCR reaches more than 90%, up to 99%. SNCR is cheaper but stays well below its theoretical ceiling in practice.", de: "SCR erreicht über 90 %, bis zu 99 %. SNCR ist günstiger, bleibt in der Praxis aber deutlich unter dem theoretischen Maximum." } },
  { q: { en: "Which process makes a solid, coal-like fuel directly from wet biomass?", de: "Welches Verfahren macht aus nasser Biomasse direkt einen festen, kohleähnlichen Brennstoff?" },
    o: [{ en: "Hydrothermal carbonization (HTC)", de: "Hydrothermale Karbonisierung (HTC)" }, { en: "Fast pyrolysis", de: "Schnelle Pyrolyse" }, { en: "Transesterification", de: "Umesterung" }, { en: "Wet scrubbing", de: "Nasswäsche" }],
    a: 0, e: { en: "HTC works in hot pressurised water at around 200 °C and keeps 90–99% of the carbon in the hydrochar.", de: "HTC arbeitet in heißem Wasser unter Druck bei rund 200 °C und hält 90–99 % des Kohlenstoffs in der Hydrokohle." } },
  { q: { en: "Put these in order of electrical efficiency, lowest first.", de: "Ordne nach elektrischem Wirkungsgrad, der niedrigste zuerst." },
    o: [{ en: "Waste steam cycle, gas engine, fuel cell, combined cycle gas turbine", de: "Abfall-Dampfprozess, Gasmotor, Brennstoffzelle, Gasturbine im Kombiprozess" }, { en: "Fuel cell, gas engine, waste steam cycle, combined cycle", de: "Brennstoffzelle, Gasmotor, Abfall-Dampfprozess, Kombiprozess" }, { en: "Combined cycle, fuel cell, gas engine, waste steam cycle", de: "Kombiprozess, Brennstoffzelle, Gasmotor, Abfall-Dampfprozess" }, { en: "Gas engine, waste steam cycle, combined cycle, fuel cell", de: "Gasmotor, Abfall-Dampfprozess, Kombiprozess, Brennstoffzelle" }],
    a: 0, e: { en: "Roughly 20–25%, 30–46%, 50–60% and above 60%. The cleaner the gas must be, the higher the efficiency.", de: "Etwa 20–25 %, 30–46 %, 50–60 % und über 60 %. Je sauberer das Gas sein muss, desto höher der Wirkungsgrad." } },
  { q: { en: "Where on the line is EEW, by its own public statements, only just getting started?", de: "Wo auf der Linie fängt EEW laut eigenen öffentlichen Angaben gerade erst an?" },
    o: [{ en: "Grate firing", de: "Rostfeuerung" }, { en: "Steam turbines", de: "Dampfturbinen" }, { en: "Pre-sorting of mixed waste", de: "Vorsortierung gemischter Abfälle" }, { en: "Fabric filters", de: "Gewebefilter" }],
    a: 2, e: { en: "The first pre-sorting facility went into trial operation at Delfzijl in 2026. Everything else listed is core business.", de: "Die erste Vorsortieranlage ging 2026 in Delfzijl in den Probebetrieb. Alles andere Genannte ist Kerngeschäft." } },
  { q: { en: "What is the common thread through the technologies with no public sign of EEW activity?", de: "Was verbindet die Technologien, bei denen keine EEW-Aktivität öffentlich erkennbar ist?" },
    o: [{ en: "They are all banned in Germany", de: "Sie sind alle in Deutschland verboten" }, { en: "They sit upstream of or alongside the combustion chain: side lines, not the main line", de: "Sie liegen vor oder neben der Verbrennungskette: Nebenlinien, nicht die Hauptlinie" }, { en: "They all have TRL 9", de: "Sie haben alle TRL 9" }, { en: "They all need salt mines", de: "Sie brauchen alle Salzbergwerke" }],
    a: 1, e: { en: "EEW is a specialist in the thermal chain from furnace to flue gas cleaning. The white space is the thermochemical, hydrothermal and biological branches.", de: "EEW ist Spezialist für die thermische Kette von der Feuerung bis zur Rauchgasreinigung. Das weiße Feld sind die thermochemischen, hydrothermalen und biologischen Abzweige." } },
  { q: { en: "A gasifier keeps clogging its gas engine. What is the most likely culprit?", de: "Ein Vergaser verstopft immer wieder seinen Gasmotor. Was ist der wahrscheinlichste Schuldige?" },
    o: [{ en: "Tar", de: "Teer" }, { en: "Gypsum", de: "Gips" }, { en: "Bottom ash", de: "Schlacke" }, { en: "Nitrogen", de: "Stickstoff" }],
    a: 0, e: { en: "Condensable aromatics foul everything downstream. Hotter reactors, catalysts or oil scrubbing are the remedies.", de: "Kondensierbare Aromaten verschmutzen alles Nachfolgende. Heißere Reaktoren, Katalysatoren oder eine Ölwäsche sind die Gegenmittel." } },
];
COURSE[12] = {
  goals: [
    { en: "Match a waste stream to a sensible route: unsorted, uniform, wet organic or sludge.", de: "Einem Abfallstrom eine sinnvolle Route zuordnen: unsortiert, gleichmäßig, nass-organisch oder Schlamm." },
    { en: "Summarise where EEW is active along the line and where the white space lies.", de: "Zusammenfassen, wo EEW entlang der Linie aktiv ist und wo das weiße Feld liegt." },
    { fun: 1, en: "Finish a training about rubbish and be slightly sad that it is over.", de: "Ein Training über Müll beenden und ein kleines bisschen traurig sein, dass es vorbei ist." },
  ],
  eew: {
    a: { en: "A specialist in the main line", de: "Ein Spezialist für die Hauptlinie" },
    p: { en: "Public sources show EEW active from furnace to stack: grate firing, fluidized beds for sludge, steam turbines and flue gas cleaning, plus a first pre-sorting pilot. Bottom ash and fly ash are treated by specialised partners. The thermochemical, hydrothermal and biological side lines show no public activity.", de: "Öffentliche Quellen zeigen EEW von der Feuerung bis zum Kamin aktiv: Rostfeuerung, Wirbelschicht für Schlamm, Dampfturbinen und Rauchgasreinigung, dazu ein erster Vorsortier-Pilot. Schlacke und Flugasche behandeln spezialisierte Partner. Auf den thermochemischen, hydrothermalen und biologischen Nebenlinien ist keine Aktivität öffentlich erkennbar." },
    src: ["eewShort", "eewPresort", "eewSludge", "eewRep77"],
  },
  src: ["db", "eewShort", "eewPresort", "eewSludge", "eewRep77", "eewRep11"],
  beats: [
    { en: "Final stop. You have ridden the whole line, from the tipping hall to the road I now live under. Before the test, let us look at the map one last time.",
      de: "Endstation. Ihr seid die ganze Linie gefahren, von der Anlieferung bis zu der Straße, unter der ich jetzt wohne. Vor dem Test schauen wir ein letztes Mal auf den Plan.",
      v: { en: "Title card", de: "Titelkarte" } },
    { en: "First, maturity. The whole main line is at readiness level nine: pre-treatment, grate, fluidized bed, steam turbine, flue gas cleaning, ash treatment. So are digestion, landfill gas and biodiesel. Still climbing are waste gasification, pyrolysis, plasma, hydrothermal liquefaction and fuel cells on waste gas.",
      de: "Zuerst die Reife. Die gesamte Hauptlinie steht bei Reifegrad neun: Vorbehandlung, Rost, Wirbelschicht, Dampfturbine, Rauchgasreinigung, Aschebehandlung. Ebenso Vergärung, Deponiegas und Biodiesel. Noch auf dem Weg nach oben sind Abfallvergasung, Pyrolyse, Plasma, hydrothermale Verflüssigung und Brennstoffzellen mit Abfallgas.",
      v: { en: "Maturity overview", de: "Reifeübersicht" } },
    { en: "Second, how to choose a route. Start with the waste, not the technology. Unsorted and mixed? The grate. Uniform and prepared, or wet sludge? The fluidized bed. Wet and organic? Digestion or the hydrothermal routes. And if you want fuels or chemicals instead of steam, look at gasification and pyrolysis, and accept the lower maturity.",
      de: "Zweitens: Wie wählt man eine Route? Man beginnt beim Abfall, nicht bei der Technik. Unsortiert und gemischt? Der Rost. Gleichmäßig und aufbereitet, oder nasser Schlamm? Die Wirbelschicht. Nass und organisch? Vergärung oder die hydrothermalen Wege. Und wer Kraftstoffe oder Chemikalien statt Dampf will, schaut auf Vergasung und Pyrolyse und akzeptiert die geringere Reife.",
      v: { en: "Route chooser: waste type to technology", de: "Routenwahl: Abfallart zu Technologie" } },
    { en: "Third, where EEW stands. In use: grate firing, fluidized beds for sludge, steam turbines and flue gas cleaning. Handed to partners: the treatment of bottom ash and fly ash. Just starting: pre-sorting. And no public sign of the side lines: gasification, pyrolysis, plasma, hydrothermal, biological, and the gas fired power blocks.",
      de: "Drittens: Wo steht EEW? Im Einsatz: Rostfeuerung, Wirbelschicht für Schlamm, Dampfturbinen und Rauchgasreinigung. An Partner übergeben: die Behandlung von Schlacke und Flugasche. Gerade am Start: die Vorsortierung. Und öffentlich nicht erkennbar sind die Nebenlinien: Vergasung, Pyrolyse, Plasma, hydrothermal, biologisch und die gasbefeuerten Kraftblöcke.",
      v: { en: "EEW matrix: in use, partners, starting, no public sign", de: "EEW-Matrix: im Einsatz, Partner, am Start, nicht erkennbar" } },
    { en: "So the picture is clear. EEW is a deep specialist in the thermal chain, from the furnace through to clean flue gas, with the residues handed to specialised partners. The white space lies upstream and alongside. Whether that is a gap or a sensible focus is exactly the kind of question you can now discuss.",
      de: "Das Bild ist also klar. EEW ist ein tiefer Spezialist für die thermische Kette, von der Feuerung bis zum sauberen Rauchgas, die Reststoffe gehen an spezialisierte Partner. Das weiße Feld liegt davor und daneben. Ob das eine Lücke ist oder eine sinnvolle Konzentration, ist genau die Art Frage, die ihr jetzt diskutieren könnt.",
      v: { en: "Main line versus white space", de: "Hauptlinie und weißes Feld" } },
    { en: "That is it from me. Twenty four questions stand between you and the end of the line. You need eighty percent. Good luck, and thank you for travelling with the Waste to Energy line.",
      de: "Das war es von mir. Vierundzwanzig Fragen stehen zwischen euch und dem Ende der Linie. Ihr braucht achtzig Prozent. Viel Erfolg, und danke, dass ihr mit der Waste-to-Energy-Linie gefahren seid.",
      v: { en: "Outro with Resti", de: "Abspann mit Resti" } },
  ],
  get quiz() { return FINAL_NEW.concat([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((id) => COURSE[id].quiz[1])); },
};
const mcol = (title, cls, items) => `<div style="background:#262A2A;border-radius:.8cqw;padding:1.8cqw;display:grid;gap:.8cqw;align-content:start"><span class="fx ${cls}" style="font-size:1.8cqw;white-space:normal">${title}</span>${items.map((i) => `<span style="font-size:1.7cqw;line-height:1.25;color:#EFEFEF">${i}</span>`).join("")}</div>`;
SCENES[12] = () => ({
  svg: `${DEFS}
  <g data-b="0">${resti(770, 290, 5, "bob", true)}</g>
  <g data-b="2">
    ${[[150, "Unsorted, mixed", "Unsortiert, gemischt", "Grate", "Rost"], [250, "Uniform, or wet sludge", "Gleichmäßig oder nasser Schlamm", "Fluidized bed", "Wirbelschicht"], [350, "Wet and organic", "Nass und organisch", "Digestion, hydrothermal", "Vergärung, hydrothermal"], [450, "You want fuels, chemicals", "Kraftstoffe, Chemikalien gewünscht", "Gasification, pyrolysis", "Vergasung, Pyrolyse"]].map((r, i) => `
      <rect x="80" y="${r[0] - 34}" width="330" height="64" rx="8" class="fd ln"/>${tx(245, r[0] + 4, r[1], r[2], "h", "middle")}
      <path class="ln mt flow" d="M410 ${r[0]}h130"/>
      <rect x="550" y="${r[0] - 34}" width="330" height="64" rx="8" class="${i === 3 ? "fd ln" : "fm"}"/><text x="715" y="${r[0] + 4}" text-anchor="middle" class="h" style="${i === 3 ? "" : "fill:#161616"}">${esc(L(r[3], r[4]))}</text>`).join("")}
    ${tx(892, 456, "lower TRL", "geringere Reife", "m")}
  </g>
  <g data-b="4">
    <line x1="90" y1="270" x2="870" y2="270" stroke="#00FF84" stroke-width="14" stroke-linecap="round"/>
    ${[150, 330, 510, 690, 830].map((x) => `<circle cx="${x}" cy="270" r="15" fill="#161616" stroke="#00FF84" stroke-width="4"/>`).join("")}
    ${tx(480, 226, "Main line: furnace to stack", "Hauptlinie: Feuerung bis Kamin", "big mint", "middle")}
    <path class="ln dim" d="M250 270q30 0 40 60t60 60h220M250 270q30 0 40 110t60 110h160" stroke-width="6" stroke-dasharray="2 12"/>
    ${tx(600, 396, "White space: the side lines", "Weißes Feld: die Nebenlinien", "h")}
    ${resti(150, 236, 1.2, "bob")}
  </g>
  <g data-b="5">${resti(770, 290, 5, "bob", true)}</g>`,
  html: `<div class="ov" data-b="0"><h4 style="max-width:12ch">${L("Final: pick the right route", "Finale: die richtige Route")}</h4><h5>${L("Stop 12, the end of the line", "Station 12, das Ende der Linie")}</h5></div>
  <div class="ov" data-b="1" style="gap:1cqw;padding:4cqw 6cqw"><h5>${L("Maturity at a glance", "Reife auf einen Blick")}</h5>${trlRow(L("Main line, start to end", "Hauptlinie, Anfang bis Ende"), 9, 9)}${trlRow(L("Digestion, biodiesel, HTC", "Vergärung, Biodiesel, HTC"), 9, 9)}${trlRow(L("Plasma gasification", "Plasmavergasung"), 7, 8)}${trlRow("HTL", 6, 8)}${trlRow(L("Waste gasification", "Abfallvergasung"), 5, 8)}${trlRow(L("Waste pyrolysis", "Abfallpyrolyse"), 4, 7)}${trlRow(L("Fuel cells, waste gas", "Brennstoffzellen, Abfallgas"), 4, 5)}</div>
  <div class="ov tl" data-b="2" style="padding:3cqw 3.5cqw"><h5>${L("Start with the waste, not the technology", "Beim Abfall beginnen, nicht bei der Technik")}</h5></div>
  <div class="ov" data-b="3" style="padding:3cqw;gap:1.4cqw"><h5>${L("Does EEW use it? The whole line", "Nutzt EEW das? Die ganze Linie")}</h5><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:1.2cqw;width:100%">
    ${mcol(L("In use", "Im Einsatz"), "", [L("Grate firing", "Rostfeuerung"), L("Fluidized bed (sludge)", "Wirbelschicht (Schlamm)"), L("Steam turbines", "Dampfturbinen"), L("Flue gas cleaning", "Rauchgasreinigung")])}
    ${mcol(L("Handed to partners", "An Partner übergeben"), "ghost", [L("Bottom ash treatment", "Schlackeaufbereitung"), L("Fly ash: mine backfilling", "Flugasche: Bergversatz")])}
    ${mcol(L("Just starting", "Am Start"), "ghost", [L("Pre-sorting pilot, Delfzijl, 2026", "Vorsortier-Pilot, Delfzijl, 2026")])}
    ${mcol(L("No public sign", "Nicht erkennbar"), "ghost", [L("Gasification, pyrolysis, plasma", "Vergasung, Pyrolyse, Plasma"), L("HTL, HTC, biodiesel", "HTL, HTC, Biodiesel"), L("Digestion, landfill gas, bioethanol", "Vergärung, Deponiegas, Bioethanol"), L("Gas engines, turbines, fuel cells", "Gasmotoren, Turbinen, Brennstoffzellen")])}
  </div></div>
  <div class="ov tl" data-b="4" style="padding:3cqw 3.5cqw"><h5>${L("A deep specialist in the thermal chain", "Ein tiefer Spezialist für die thermische Kette")}</h5></div>
  <div class="ov" data-b="5"><h4 style="max-width:13ch">${L("24 questions to go", "Noch 24 Fragen")}</h4><p>${L("You need 80%. Thank you for travelling with us.", "Ihr braucht 80 %. Danke fürs Mitfahren.")}</p></div>`,
  focus: {},
});

