import type { Lesson } from "../types";

// All texts on this page are original short readings written for this site,
// inspired by the kinds of leveled reading practice you see on Lingua.com,
// DW Top-Thema and Nachrichtenleicht. Audio is generated on the fly in the
// browser using the Web Speech API.
export const LESSONS: Lesson[] = [
  // ───────────────────────────── A1 ─────────────────────────────
  {
    id: "a1-vorstellung",
    level: "A1",
    title: "Hallo, ich bin Mia",
    titleEn: "Hello, I am Mia",
    summary: "Mia introduces herself, her family and her hobbies.",
    text: `Hallo! Ich heiße Mia und ich bin zwanzig Jahre alt. Ich komme aus München, aber ich wohne jetzt in Hamburg. Ich studiere Biologie an der Universität.

Meine Familie ist klein. Ich habe einen Bruder und eine Schwester. Mein Bruder heißt Tim, er ist sechzehn Jahre alt. Meine Schwester heißt Lisa, sie ist neun. Mein Vater arbeitet als Lehrer und meine Mutter ist Ärztin.

In meiner Freizeit lese ich gern Bücher und spiele Gitarre. Am Wochenende treffe ich oft meine Freunde. Wir gehen zusammen ins Kino oder kochen etwas Leckeres.`,
    translation: `Hello! My name is Mia and I am twenty years old. I come from Munich, but I now live in Hamburg. I study biology at the university.

My family is small. I have one brother and one sister. My brother's name is Tim, he is sixteen. My sister's name is Lisa, she is nine. My father works as a teacher and my mother is a doctor.

In my free time I like reading books and playing guitar. On the weekend I often meet my friends. We go to the cinema together or cook something tasty.`,
    vocabulary: [
      { de: "heißen", en: "to be called" },
      { de: "kommen aus", en: "to come from" },
      { de: "wohnen", en: "to live (somewhere)" },
      { de: "studieren", en: "to study (at university)" },
      { de: "die Familie", en: "the family" },
      { de: "der Bruder / die Schwester", en: "brother / sister" },
      { de: "die Freizeit", en: "free time" },
      { de: "treffen", en: "to meet" },
    ],
    exercises: [
      {
        id: "q1",
        kind: "multiple_choice",
        question: "Wie alt ist Mia?",
        options: ["16 Jahre", "20 Jahre", "9 Jahre", "30 Jahre"],
        correctIndex: 1,
      },
      {
        id: "q2",
        kind: "multiple_choice",
        question: "Wo wohnt Mia jetzt?",
        options: ["In München", "In Berlin", "In Hamburg", "In Köln"],
        correctIndex: 2,
      },
      {
        id: "q3",
        kind: "true_false",
        statement: "Mias Mutter arbeitet als Lehrerin.",
        isTrue: false,
        explanation: "Mias Vater ist Lehrer. Ihre Mutter ist Ärztin.",
      },
      {
        id: "q4",
        kind: "fill_blank",
        sentence: "Mia spielt in ihrer Freizeit ___.",
        answer: "Gitarre",
        hint: "Es ist ein Musikinstrument.",
      },
    ],
    tags: ["family", "introduction", "daily life"],
    sourceCredit: "Original text written for this site.",
  },
  {
    id: "a1-im-cafe",
    level: "A1",
    title: "Im Café",
    titleEn: "At the café",
    summary: "A short dialogue between a customer and a waiter at a café.",
    text: `Kellner: Guten Tag! Was möchten Sie trinken?
Anna: Guten Tag. Ich möchte einen Kaffee mit Milch, bitte.
Kellner: Und etwas zu essen?
Anna: Ja, ich nehme ein Stück Apfelkuchen.
Kellner: Sehr gern. Möchten Sie hier sitzen oder am Fenster?
Anna: Am Fenster, bitte.
Kellner: Kommt sofort.

Zehn Minuten später bringt der Kellner den Kaffee und den Kuchen. Anna trinkt langsam ihren Kaffee und liest ein Buch. Der Kuchen schmeckt super.`,
    translation: `Waiter: Good day! What would you like to drink?
Anna: Good day. I'd like a coffee with milk, please.
Waiter: And something to eat?
Anna: Yes, I'll have a piece of apple cake.
Waiter: With pleasure. Would you like to sit here or by the window?
Anna: By the window, please.
Waiter: Coming right up.

Ten minutes later the waiter brings the coffee and the cake. Anna slowly drinks her coffee and reads a book. The cake tastes great.`,
    vocabulary: [
      { de: "der Kellner / die Kellnerin", en: "waiter / waitress" },
      { de: "möchten", en: "would like to" },
      { de: "ein Stück", en: "a piece" },
      { de: "der Apfelkuchen", en: "apple cake" },
      { de: "am Fenster", en: "by the window" },
      { de: "sofort", en: "immediately" },
      { de: "schmecken", en: "to taste (good)" },
    ],
    exercises: [
      {
        id: "q1",
        kind: "multiple_choice",
        question: "Was bestellt Anna zu trinken?",
        options: ["Tee", "Kaffee mit Milch", "Wasser", "Saft"],
        correctIndex: 1,
      },
      {
        id: "q2",
        kind: "multiple_choice",
        question: "Wo möchte Anna sitzen?",
        options: ["Am Fenster", "An der Bar", "Draußen", "An der Tür"],
        correctIndex: 0,
      },
      {
        id: "q3",
        kind: "fill_blank",
        sentence: "Anna nimmt ein Stück ___.",
        answer: "Apfelkuchen",
      },
      {
        id: "q4",
        kind: "true_false",
        statement: "Der Kuchen schmeckt Anna nicht.",
        isTrue: false,
        explanation: "Im Text steht: „Der Kuchen schmeckt super.“",
      },
    ],
    tags: ["dialogue", "food", "café"],
    sourceCredit: "Original dialogue written for this site.",
  },
  {
    id: "a1-mein-tag",
    level: "A1",
    title: "Mein Tag",
    titleEn: "My day",
    summary: "Daniel describes his daily routine from morning until night.",
    text: `Ich heiße Daniel. Mein Tag beginnt um halb sieben. Ich stehe auf, dusche und frühstücke. Zum Frühstück trinke ich einen Tee und esse ein Brötchen mit Käse.

Um acht Uhr fahre ich mit dem Bus zur Arbeit. Ich arbeite in einem Büro im Stadtzentrum. Mittags esse ich mit Kollegen in der Kantine.

Nach der Arbeit gehe ich oft in den Park und laufe eine halbe Stunde. Am Abend koche ich zu Hause und schaue eine Serie. Um elf Uhr gehe ich ins Bett.`,
    translation: `My name is Daniel. My day starts at half past six. I get up, take a shower and have breakfast. For breakfast I drink a tea and eat a roll with cheese.

At eight o'clock I take the bus to work. I work in an office in the city centre. At midday I eat with colleagues in the canteen.

After work I often go to the park and run for half an hour. In the evening I cook at home and watch a series. At eleven I go to bed.`,
    vocabulary: [
      { de: "aufstehen", en: "to get up" },
      { de: "duschen", en: "to shower" },
      { de: "frühstücken", en: "to have breakfast" },
      { de: "das Brötchen", en: "bread roll" },
      { de: "die Kantine", en: "canteen" },
      { de: "die Serie", en: "TV series" },
      { de: "ins Bett gehen", en: "to go to bed" },
    ],
    exercises: [
      {
        id: "q1",
        kind: "multiple_choice",
        question: "Wann beginnt Daniels Tag?",
        options: ["Um 6:00", "Um 6:30", "Um 7:00", "Um 8:00"],
        correctIndex: 1,
      },
      {
        id: "q2",
        kind: "multiple_choice",
        question: "Wie fährt Daniel zur Arbeit?",
        options: ["Mit dem Auto", "Mit dem Fahrrad", "Mit dem Bus", "Zu Fuß"],
        correctIndex: 2,
      },
      {
        id: "q3",
        kind: "true_false",
        statement: "Daniel kocht am Abend zu Hause.",
        isTrue: true,
      },
      {
        id: "q4",
        kind: "fill_blank",
        sentence: "Daniel arbeitet in einem ___ im Stadtzentrum.",
        answer: "Büro",
      },
    ],
    tags: ["routine", "daily life"],
    sourceCredit: "Original text written for this site.",
  },

  // ───────────────────────────── A2 ─────────────────────────────
  {
    id: "a2-wochenmarkt",
    level: "A2",
    title: "Auf dem Wochenmarkt",
    titleEn: "At the weekly market",
    summary:
      "Sara goes to the weekly market on a Saturday morning and chats with the stall owners.",
    text: `Jeden Samstagmorgen geht Sara auf den Wochenmarkt in ihrem Viertel. Sie nimmt einen großen Korb mit, weil sie viel Obst und Gemüse kaufen möchte.

Am ersten Stand kauft sie frische Äpfel und Birnen. „Probieren Sie mal“, sagt die Verkäuferin und gibt Sara ein Stück Birne. „Sehr süß“, findet Sara und nimmt ein Kilo mit.

Weiter hinten gibt es einen Bäcker. Sara bestellt ein dunkles Roggenbrot und zwei Brezeln für ihre Kinder. Zum Schluss kauft sie noch Blumen für den Esstisch. Mit dem vollen Korb geht sie zufrieden nach Hause.`,
    translation: `Every Saturday morning Sara goes to the weekly market in her neighbourhood. She brings a big basket because she wants to buy a lot of fruit and vegetables.

At the first stall she buys fresh apples and pears. "Have a taste," says the saleswoman and gives Sara a piece of pear. "Very sweet," Sara thinks, and takes a kilo with her.

Further back there's a baker. Sara orders a dark rye bread and two pretzels for her children. Finally she buys flowers for the dining table. With her full basket she walks home happily.`,
    vocabulary: [
      { de: "der Wochenmarkt", en: "weekly market" },
      { de: "der Korb", en: "basket" },
      { de: "das Obst / das Gemüse", en: "fruit / vegetables" },
      { de: "probieren", en: "to try / taste" },
      { de: "der Bäcker", en: "baker" },
      { de: "das Roggenbrot", en: "rye bread" },
      { de: "zufrieden", en: "content, satisfied" },
    ],
    exercises: [
      {
        id: "q1",
        kind: "multiple_choice",
        question: "Wann geht Sara auf den Markt?",
        options: [
          "Jeden Sonntag",
          "Jeden Samstagmorgen",
          "Am Mittwochabend",
          "Nur einmal im Monat",
        ],
        correctIndex: 1,
      },
      {
        id: "q2",
        kind: "multiple_choice",
        question: "Warum nimmt Sara einen großen Korb mit?",
        options: [
          "Sie möchte ein Geschenk kaufen.",
          "Sie geht spazieren.",
          "Sie möchte viel Obst und Gemüse kaufen.",
          "Sie hat keinen Rucksack.",
        ],
        correctIndex: 2,
      },
      {
        id: "q3",
        kind: "true_false",
        statement: "Sara kauft am Ende noch Blumen.",
        isTrue: true,
      },
      {
        id: "q4",
        kind: "fill_blank",
        sentence: "Sara kauft beim Bäcker zwei ___ für ihre Kinder.",
        answer: "Brezeln",
      },
    ],
    tags: ["shopping", "food"],
    sourceCredit: "Original text written for this site.",
  },
  {
    id: "a2-urlaub-berge",
    level: "A2",
    title: "Urlaub in den Bergen",
    titleEn: "Holiday in the mountains",
    summary: "Lukas and Eva spend a week hiking in the Alps.",
    text: `Letzten Sommer haben Lukas und Eva eine Woche Urlaub in den Alpen gemacht. Sie sind mit dem Zug von Berlin nach Innsbruck gefahren und haben dort ein kleines Hotel im Dorf reserviert.

Jeden Morgen sind sie früh aufgestanden und haben eine Wanderung gemacht. Die Wege waren manchmal steil, aber die Aussicht war fantastisch. Sie haben Kühe auf den Wiesen gesehen und in einem kühlen Bergsee gebadet.

Am Abend haben sie in der Hütte Käsespätzle gegessen und mit anderen Wanderern gesprochen. „Nächstes Jahr kommen wir wieder“, hat Lukas gesagt, als sie zurück nach Berlin gefahren sind.`,
    translation: `Last summer Lukas and Eva spent a week on holiday in the Alps. They took the train from Berlin to Innsbruck and reserved a small hotel in the village.

Every morning they got up early and went hiking. The paths were sometimes steep, but the view was fantastic. They saw cows on the meadows and bathed in a cool mountain lake.

In the evening they ate cheese spätzle in the lodge and chatted with other hikers. "Next year we'll come back," Lukas said as they travelled back to Berlin.`,
    vocabulary: [
      { de: "der Urlaub", en: "holiday / vacation" },
      { de: "die Wanderung", en: "hike" },
      { de: "steil", en: "steep" },
      { de: "die Aussicht", en: "view" },
      { de: "die Hütte", en: "mountain hut / lodge" },
      { de: "der Bergsee", en: "mountain lake" },
    ],
    exercises: [
      {
        id: "q1",
        kind: "multiple_choice",
        question: "Wie sind Lukas und Eva in die Alpen gefahren?",
        options: ["Mit dem Auto", "Mit dem Zug", "Mit dem Flugzeug", "Mit dem Bus"],
        correctIndex: 1,
      },
      {
        id: "q2",
        kind: "multiple_choice",
        question: "Was haben sie am Abend gegessen?",
        options: ["Pizza", "Käsespätzle", "Wiener Schnitzel", "Suppe"],
        correctIndex: 1,
      },
      {
        id: "q3",
        kind: "true_false",
        statement: "Sie haben in einem Bergsee gebadet.",
        isTrue: true,
      },
      {
        id: "q4",
        kind: "fill_blank",
        sentence: "Sie haben jeden Morgen eine ___ gemacht.",
        answer: "Wanderung",
      },
    ],
    tags: ["travel", "perfekt tense"],
    sourceCredit: "Original text written for this site.",
  },
  {
    id: "a2-beim-arzt",
    level: "A2",
    title: "Beim Arzt",
    titleEn: "At the doctor's",
    summary: "Paul visits his doctor because he has a sore throat and a cough.",
    text: `Paul fühlt sich seit drei Tagen nicht gut. Er hat Halsschmerzen und einen starken Husten. Heute Morgen ruft er beim Arzt an und bekommt einen Termin um zehn Uhr.

In der Praxis nimmt die Sprechstundenhilfe seine Versicherungskarte. Paul wartet ungefähr zwanzig Minuten, dann darf er ins Behandlungszimmer.

„Wo tut es weh?“, fragt der Arzt. Paul zeigt auf seinen Hals. Der Arzt schaut in den Hals und misst Fieber. „Sie haben eine Erkältung. Trinken Sie viel Tee und bleiben Sie zwei Tage zu Hause.“ Er schreibt ein Rezept für Halstabletten. Paul bedankt sich und geht zur Apotheke.`,
    translation: `Paul hasn't been feeling well for three days. He has a sore throat and a strong cough. This morning he calls the doctor and gets an appointment at ten o'clock.

At the practice the receptionist takes his insurance card. Paul waits about twenty minutes, then he can go into the consulting room.

"Where does it hurt?" asks the doctor. Paul points to his throat. The doctor looks into his throat and takes his temperature. "You have a cold. Drink lots of tea and stay home for two days." He writes a prescription for throat lozenges. Paul says thank you and goes to the pharmacy.`,
    vocabulary: [
      { de: "die Halsschmerzen", en: "sore throat" },
      { de: "der Husten", en: "cough" },
      { de: "der Termin", en: "appointment" },
      { de: "die Versicherungskarte", en: "insurance card" },
      { de: "wehtun", en: "to hurt" },
      { de: "das Rezept", en: "prescription" },
      { de: "die Apotheke", en: "pharmacy" },
    ],
    exercises: [
      {
        id: "q1",
        kind: "multiple_choice",
        question: "Wie lange fühlt sich Paul schon nicht gut?",
        options: ["Seit gestern", "Seit drei Tagen", "Seit einer Woche", "Seit zwei Stunden"],
        correctIndex: 1,
      },
      {
        id: "q2",
        kind: "multiple_choice",
        question: "Was bekommt Paul vom Arzt?",
        options: [
          "Eine Spritze",
          "Ein Rezept für Halstabletten",
          "Nur einen Tee",
          "Einen neuen Termin",
        ],
        correctIndex: 1,
      },
      {
        id: "q3",
        kind: "true_false",
        statement: "Paul soll noch zwei Tage zu Hause bleiben.",
        isTrue: true,
      },
      {
        id: "q4",
        kind: "fill_blank",
        sentence: "Der Arzt misst Pauls ___.",
        answer: "Fieber",
      },
    ],
    tags: ["health", "dialogue"],
    sourceCredit: "Original text written for this site.",
  },

  // ───────────────────────────── B1 ─────────────────────────────
  {
    id: "b1-fahrrad-stadt",
    level: "B1",
    title: "Mit dem Fahrrad durch die Stadt",
    titleEn: "Through the city by bike",
    summary:
      "More and more German cities are reshaping their streets to make space for cyclists.",
    text: `Immer mehr Menschen in deutschen Städten lassen ihr Auto stehen und fahren stattdessen mit dem Fahrrad zur Arbeit. Die Gründe sind unterschiedlich: einige möchten Geld sparen, andere etwas für ihre Gesundheit tun, und viele machen sich Sorgen um das Klima.

In Städten wie Münster, Freiburg oder Leipzig gibt es schon lange ein gutes Radwegenetz. Doch auch in größeren Städten wie Berlin und Hamburg wird in den letzten Jahren immer mehr Platz für Fahrräder reserviert. Manche Straßen sind heute nur noch für Räder und Busse offen.

Trotzdem ist Radfahren nicht immer einfach. Im Winter ist es kalt, im Sommer manchmal zu heiß, und nicht alle Autofahrer respektieren die Radspuren. Viele Städte planen deshalb neue, breitere Wege, die deutlich vom Autoverkehr getrennt sind. Wenn das gut funktioniert, könnte das Fahrrad in zehn Jahren das wichtigste Verkehrsmittel in der Innenstadt sein.`,
    translation: `More and more people in German cities are leaving their cars behind and cycling to work instead. The reasons vary: some want to save money, others want to do something for their health, and many are concerned about the climate.

Cities like Münster, Freiburg or Leipzig have had a good network of bike paths for a long time. But in bigger cities like Berlin and Hamburg, more space has also been reserved for bikes in recent years. Some streets today are only open to bikes and buses.

Even so, cycling isn't always easy. In winter it's cold, in summer sometimes too hot, and not all drivers respect the bike lanes. That's why many cities are planning new, wider paths that are clearly separated from car traffic. If this works well, the bike could be the most important mode of transport in city centres in ten years' time.`,
    vocabulary: [
      { de: "das Radwegenetz", en: "network of bike paths" },
      { de: "sparen", en: "to save (money/time)" },
      { de: "sich Sorgen machen um", en: "to worry about" },
      { de: "die Radspur", en: "bike lane" },
      { de: "das Verkehrsmittel", en: "mode of transport" },
      { de: "trennen", en: "to separate" },
    ],
    exercises: [
      {
        id: "q1",
        kind: "multiple_choice",
        question: "Welche Stadt hat laut Text schon lange ein gutes Radwegenetz?",
        options: ["Berlin", "München", "Münster", "Frankfurt"],
        correctIndex: 2,
      },
      {
        id: "q2",
        kind: "multiple_choice",
        question: "Welche Gründe nennt der Text für das Radfahren?",
        options: [
          "Nur Geld sparen",
          "Geld sparen, Gesundheit und Klima",
          "Nur Sport",
          "Nur weil Autos verboten sind",
        ],
        correctIndex: 1,
      },
      {
        id: "q3",
        kind: "true_false",
        statement:
          "Manche Straßen sind heute nur noch für Räder und Busse offen.",
        isTrue: true,
      },
      {
        id: "q4",
        kind: "fill_blank",
        sentence: "Viele Städte planen neue, breitere ___ für Fahrräder.",
        answer: "Wege",
      },
    ],
    tags: ["city life", "environment"],
    sourceCredit: "Original text written for this site.",
  },
  {
    id: "b1-erste-wohnung",
    level: "B1",
    title: "Die erste eigene Wohnung",
    titleEn: "Your first own apartment",
    summary:
      "Tips for young people moving out of their parents' home for the first time.",
    text: `Mit etwa zwanzig Jahren ziehen viele junge Menschen in Deutschland zum ersten Mal von zu Hause aus. Das ist oft aufregend, aber auch anstrengend. Wer eine eigene Wohnung sucht, sollte sich gut vorbereiten.

Zuerst ist die Frage nach dem Budget wichtig. Als Faustregel gilt: die Miete sollte nicht mehr als ein Drittel des Einkommens betragen. In großen Städten ist das oft schwierig, deshalb teilen sich viele Studenten eine Wohnung in einer Wohngemeinschaft, kurz WG.

Bevor man einen Mietvertrag unterschreibt, lohnt es sich, die Wohnung mehrmals zu besichtigen und auf Details zu achten: Gibt es Schimmel an den Wänden? Funktioniert die Heizung? Ist die Nachbarschaft ruhig? Wer auf diese Fragen gute Antworten bekommt und die Kosten realistisch plant, hat die wichtigsten Schritte zur ersten eigenen Wohnung schon gemacht.`,
    translation: `At around twenty, many young people in Germany move out of their parents' home for the first time. It's often exciting but also exhausting. Anyone looking for their own apartment should be well prepared.

First, the question of budget is important. As a rule of thumb, rent should not be more than a third of your income. In big cities that's often hard, which is why many students share an apartment in a flat-share, "WG" for short.

Before signing a tenancy agreement, it's worth viewing the apartment several times and paying attention to details: is there mould on the walls? Does the heating work? Is the neighbourhood quiet? Anyone who gets good answers to these questions and plans the costs realistically has already taken the most important steps toward their first own apartment.`,
    vocabulary: [
      { de: "ausziehen", en: "to move out" },
      { de: "die Miete", en: "rent" },
      { de: "das Einkommen", en: "income" },
      { de: "die Wohngemeinschaft (WG)", en: "flat-share" },
      { de: "der Mietvertrag", en: "tenancy agreement" },
      { de: "der Schimmel", en: "mould" },
      { de: "die Heizung", en: "heating" },
    ],
    exercises: [
      {
        id: "q1",
        kind: "multiple_choice",
        question: "Wie hoch sollte die Miete laut Text höchstens sein?",
        options: [
          "Die Hälfte des Einkommens",
          "Ein Drittel des Einkommens",
          "Ein Viertel des Einkommens",
          "Das ganze Einkommen",
        ],
        correctIndex: 1,
      },
      {
        id: "q2",
        kind: "multiple_choice",
        question: "Was ist eine WG?",
        options: [
          "Ein großes Hotel",
          "Eine Studentenparty",
          "Eine Wohngemeinschaft, eine geteilte Wohnung",
          "Ein Möbelgeschäft",
        ],
        correctIndex: 2,
      },
      {
        id: "q3",
        kind: "true_false",
        statement:
          "Vor der Unterschrift sollte man die Wohnung nur einmal kurz anschauen.",
        isTrue: false,
        explanation:
          "Der Text empfiehlt, die Wohnung mehrmals zu besichtigen.",
      },
      {
        id: "q4",
        kind: "fill_blank",
        sentence:
          "Bevor man einen Mietvertrag unterschreibt, sollte man auf ___ wie Schimmel oder Heizung achten.",
        answer: "Details",
      },
    ],
    tags: ["housing", "young adults"],
    sourceCredit: "Original text written for this site.",
  },

  // ───────────────────────────── B2 ─────────────────────────────
  {
    id: "b2-homeoffice",
    level: "B2",
    title: "Arbeiten von zu Hause: Chance oder Belastung?",
    titleEn: "Working from home: opportunity or burden?",
    summary:
      "Since the pandemic, home office has become normal in many German companies. But not everyone benefits equally.",
    text: `Seit der Pandemie ist das Arbeiten von zu Hause in vielen deutschen Unternehmen zur Selbstverständlichkeit geworden. Was vorher als Ausnahme galt, ist heute oft fester Bestandteil des Arbeitsalltags. Befürworter loben die gewonnene Flexibilität: Wer nicht jeden Tag pendeln muss, gewinnt Zeit, kann Arbeit und Familie besser vereinbaren und ist häufig konzentrierter.

Doch das Modell hat auch Schattenseiten. Studien zeigen, dass die Grenze zwischen Beruf und Privatleben immer mehr verschwimmt. Viele Beschäftigte berichten, dass sie länger arbeiten als im Büro und schlechter abschalten können. Hinzu kommt das Gefühl, von Kolleginnen und Kollegen isoliert zu sein, was sich auf Motivation und Karrierechancen auswirken kann.

Personalverantwortliche stehen vor der Aufgabe, die richtige Balance zu finden. Reine Präsenzmodelle wirken heute überholt, während rein virtuelle Teams gerade jüngere Mitarbeiter überfordern können. Viele Unternehmen setzen deshalb auf hybride Modelle mit klaren Regeln: feste Bürotage, geschützte Pausenzeiten und gemeinsame Treffen, die nicht nur dem Arbeitsfortschritt, sondern auch dem Zusammenhalt dienen.`,
    translation: `Since the pandemic, working from home has become a matter of course in many German companies. What was once the exception is now often a fixed part of working life. Supporters praise the flexibility gained: not commuting every day saves time, makes it easier to combine work and family, and often improves concentration.

But the model has its downsides too. Studies show that the boundary between work and private life is increasingly blurred. Many employees report working longer than they would in the office and struggling to switch off. Add to that the feeling of being isolated from colleagues, which can affect motivation and career prospects.

HR managers face the task of finding the right balance. Pure in-office models seem outdated today, while fully virtual teams can overwhelm younger employees in particular. Many companies therefore opt for hybrid models with clear rules: fixed office days, protected break times and shared meetings that serve not only progress at work but also team cohesion.`,
    vocabulary: [
      { de: "die Selbstverständlichkeit", en: "matter of course" },
      { de: "der Befürworter", en: "supporter" },
      { de: "die Schattenseite", en: "downside" },
      { de: "verschwimmen", en: "to blur" },
      { de: "abschalten", en: "to switch off (mentally)" },
      { de: "das Präsenzmodell", en: "in-office model" },
      { de: "der Zusammenhalt", en: "cohesion / team spirit" },
    ],
    exercises: [
      {
        id: "q1",
        kind: "multiple_choice",
        question: "Welchen Vorteil von Homeoffice nennt der Text?",
        options: [
          "Mehr Geld",
          "Höhere Karrierechancen",
          "Bessere Vereinbarkeit von Arbeit und Familie",
          "Mehr Pausen",
        ],
        correctIndex: 2,
      },
      {
        id: "q2",
        kind: "multiple_choice",
        question: "Was beschreibt der Text als typisches Problem von Homeoffice?",
        options: [
          "Zu wenige technische Geräte",
          "Schlechte Internetverbindung",
          "Die Grenze zwischen Beruf und Privatleben verschwimmt",
          "Zu hohe Stromkosten",
        ],
        correctIndex: 2,
      },
      {
        id: "q3",
        kind: "true_false",
        statement: "Laut Text wirken reine Präsenzmodelle heute modern.",
        isTrue: false,
        explanation:
          "Im Text steht das Gegenteil: reine Präsenzmodelle wirken heute überholt.",
      },
      {
        id: "q4",
        kind: "fill_blank",
        sentence:
          "Viele Unternehmen setzen heute auf ___ Modelle mit klaren Regeln.",
        answer: "hybride",
      },
    ],
    tags: ["work", "society"],
    sourceCredit: "Original text written for this site.",
  },
  {
    id: "b2-digitale-bildung",
    level: "B2",
    title: "Digitale Bildung in deutschen Schulen",
    titleEn: "Digital education in German schools",
    summary:
      "Tablets, learning apps, and AI tools are changing the classroom — but not at the same pace everywhere.",
    text: `Die Digitalisierung verändert auch den Schulalltag in Deutschland, allerdings deutlich langsamer als in vielen Nachbarländern. Während in skandinavischen Schulen schon seit Jahren digitale Lernplattformen zum Standard gehören, kämpfen viele deutsche Schulen noch mit instabilen WLAN-Netzen und veralteten Geräten.

Die Pandemie hat die Lage zwar beschleunigt: Tablets wurden angeschafft, Lehrkräfte mussten in kurzer Zeit lernen, Videounterricht zu geben. Doch sobald die Klassen wieder voll waren, zeigte sich, dass Technik allein nicht ausreicht. Ohne überzeugende didaktische Konzepte bleibt das Tablet nur ein teures Notizbuch.

Eine besonders kontroverse Diskussion gibt es derzeit um den Einsatz von KI-Werkzeugen wie Chatbots. Manche Lehrkräfte sehen darin eine Chance, individuelle Förderung endlich praktisch umzusetzen. Kritiker warnen jedoch vor Datenschutzproblemen und befürchten, dass Schüler weniger selbst denken, wenn ihnen die Maschine ständig Antworten liefert. Klar scheint: Wenn digitale Bildung gelingen soll, braucht es nicht nur Geld für Geräte, sondern vor allem gut ausgebildete Lehrkräfte und einen verbindlichen pädagogischen Rahmen.`,
    translation: `Digitisation is also changing day-to-day school life in Germany, though significantly more slowly than in many neighbouring countries. While digital learning platforms have been standard in Scandinavian schools for years, many German schools are still struggling with unstable Wi-Fi and outdated equipment.

The pandemic has at least accelerated things: tablets were procured, teachers had to learn to give video lessons in a short time. But as soon as classes were full again, it became clear that technology alone isn't enough. Without convincing pedagogical concepts, a tablet is just an expensive notebook.

A particularly controversial discussion is currently going on about the use of AI tools such as chatbots. Some teachers see it as a chance to finally put individual support into practice. Critics, however, warn of data-protection problems and fear that students will think less for themselves if a machine constantly provides answers. One thing seems clear: if digital education is to succeed, it needs not only money for devices but above all well-trained teachers and a binding pedagogical framework.`,
    vocabulary: [
      { de: "die Digitalisierung", en: "digitisation" },
      { de: "die Lernplattform", en: "learning platform" },
      { de: "veraltet", en: "outdated" },
      { de: "anschaffen", en: "to acquire / buy" },
      { de: "didaktisch", en: "pedagogical / didactic" },
      { de: "der Datenschutz", en: "data protection" },
      { de: "verbindlich", en: "binding, mandatory" },
    ],
    exercises: [
      {
        id: "q1",
        kind: "multiple_choice",
        question:
          "Wie steht Deutschland laut Text im Vergleich zu Skandinavien bei digitaler Bildung?",
        options: [
          "Weiter fortgeschritten",
          "Auf demselben Stand",
          "Deutlich langsamer",
          "Komplett digital",
        ],
        correctIndex: 2,
      },
      {
        id: "q2",
        kind: "multiple_choice",
        question:
          "Welches Argument nennen Kritiker beim Einsatz von KI-Werkzeugen?",
        options: [
          "KI ist zu teuer",
          "Sie ist zu langsam",
          "Datenschutz und weniger eigenes Denken der Schüler",
          "Lehrer sind eifersüchtig",
        ],
        correctIndex: 2,
      },
      {
        id: "q3",
        kind: "true_false",
        statement: "Laut Text reicht Technik in der Schule allein schon aus.",
        isTrue: false,
        explanation:
          "Der Text betont, dass Technik allein nicht ausreicht und ein didaktisches Konzept nötig ist.",
      },
      {
        id: "q4",
        kind: "fill_blank",
        sentence:
          "Ohne überzeugende didaktische Konzepte bleibt das Tablet nur ein teures ___.",
        answer: "Notizbuch",
      },
    ],
    tags: ["education", "technology"],
    sourceCredit: "Original text written for this site.",
  },

  // ─────────────────── A1 · Deutsch-Meister Core lesson ───────────────────
  // Generated under the "Deutsch-Meister Core" content schema: full vocabulary
  // entries with article + plural + example, a roleplay scenario with
  // evaluation targets, and a compound-noun breakdown.
  {
    id: "a1-greetings",
    level: "A1",
    title: "Hallo, ich heiße Mia",
    titleEn: "Hello, my name is Mia",
    summary:
      "Greetings and basic introductions. Grammar focus: present tense of sein and heißen.",
    text: `Hallo! Ich heiße Mia. Ich bin zwanzig Jahre alt. Ich komme aus Berlin. Berlin ist eine Stadt in Deutschland. Ich wohne jetzt in München. Das ist auch eine Stadt in Deutschland. Mein Freund heißt Tom. Tom ist auch zwanzig. Er kommt aus Hamburg. Er wohnt jetzt in München. Wir lernen zusammen Deutsch. Wir sind Studenten. Heute ist Montag. Heute ist mein erster Tag in der Schule. Die Schule heißt Sprachschule Berlin. Meine Lehrerin heißt Frau Müller. Sie ist sehr nett. Ich sage: "Guten Tag, Frau Müller!" Frau Müller sagt: "Hallo Mia! Willkommen!" Das ist schön. Ich freue mich sehr darauf.`,
    translation: `Hello! My name is Mia. I am twenty years old. I come from Berlin. Berlin is a city in Germany. I live in Munich now. That is also a city in Germany. My friend is called Tom. Tom is also twenty. He comes from Hamburg. He lives in Munich now. We learn German together. We are students. Today is Monday. Today is my first day at school. The school is called Sprachschule Berlin. My teacher's name is Frau Müller. She is very nice. I say: "Good day, Frau Müller!" Frau Müller says: "Hello Mia! Welcome!" That is nice. I'm really looking forward to it.`,
    grammarFocus: ["sein (present)", "heißen (present)"],
    vocabulary: [
      { de: "der Name", en: "name", article: "der", plural: "Namen", example: "Mein Name ist Mia." },
      { de: "der Vorname", en: "first name", article: "der", plural: "Vornamen", example: "Mein Vorname ist Anna." },
      { de: "die Familie", en: "family", article: "die", plural: "Familien", example: "Meine Familie ist groß." },
      { de: "der Tag", en: "day", article: "der", plural: "Tage", example: "Guten Tag!" },
      { de: "das Land", en: "country", article: "das", plural: "Länder", example: "Aus welchem Land kommst du?" },
      { de: "die Stadt", en: "city", article: "die", plural: "Städte", example: "Ich wohne in einer Stadt." },
      { de: "der Freund", en: "friend (m)", article: "der", plural: "Freunde", example: "Das ist mein Freund." },
      { de: "die Frau", en: "woman", article: "die", plural: "Frauen", example: "Die Frau heißt Anna." },
      { de: "der Mann", en: "man", article: "der", plural: "Männer", example: "Der Mann heißt Peter." },
      { de: "das Kind", en: "child", article: "das", plural: "Kinder", example: "Das Kind ist drei Jahre alt." },
      { de: "heißen", en: "to be called", example: "Ich heiße Mia." },
      { de: "sein", en: "to be", example: "Ich bin zwanzig Jahre alt." },
      { de: "kommen", en: "to come", example: "Ich komme aus Berlin." },
      { de: "wohnen", en: "to live", example: "Ich wohne in München." },
      { de: "hallo", en: "hello", example: "Hallo, ich heiße Mia." },
    ],
    exercises: [
      {
        id: "q1",
        kind: "multiple_choice",
        question: "Wie heißt die junge Frau in dem Text?",
        options: ["Anna", "Mia", "Frau Müller", "Tom"],
        correctIndex: 1,
      },
      {
        id: "q2",
        kind: "multiple_choice",
        question: "Woher kommt Tom?",
        options: ["Aus Berlin", "Aus München", "Aus Hamburg", "Aus Köln"],
        correctIndex: 2,
      },
      {
        id: "q3",
        kind: "multiple_choice",
        question: "Wer ist Frau Müller?",
        options: ["Mias Mutter", "Mias Freundin", "Die Lehrerin", "Die Verkäuferin"],
        correctIndex: 2,
        explanation: "Frau Müller ist die Lehrerin an der Sprachschule.",
      },
      {
        id: "q4",
        kind: "fill_blank",
        sentence: "Ich ___ aus Berlin.",
        answer: "komme",
        hint: "Verb \"kommen\", erste Person Singular.",
      },
    ],
    roleplays: [
      {
        id: "rp1",
        title: "Im Café kennenlernen",
        context: "Du sitzt im Café in München. Jemand setzt sich neben dich und beginnt ein Gespräch.",
        userRole: "Eine neue Studentin in München",
        aiRole: "Eine freundliche Fremde im Café",
        script: [
          { speaker: "Stranger", germanText: "Hallo! Ich heiße Anna. Wie heißt du?", englishTranslation: "Hello! My name is Anna. What's your name?" },
          { speaker: "User", germanText: "Hallo Anna, ich heiße [Name].", englishTranslation: "Hello Anna, my name is [Name]." },
          { speaker: "Stranger", germanText: "Freut mich. Woher kommst du?", englishTranslation: "Nice to meet you. Where are you from?" },
          { speaker: "User", germanText: "Ich komme aus [Land].", englishTranslation: "I'm from [country]." },
          { speaker: "Stranger", germanText: "Und wo wohnst du jetzt?", englishTranslation: "And where do you live now?" },
          { speaker: "User", germanText: "Ich wohne in München.", englishTranslation: "I live in Munich." },
          { speaker: "Stranger", germanText: "Schön, ich auch! Bist du Studentin?", englishTranslation: "Nice, me too! Are you a student?" },
          { speaker: "User", germanText: "Ja, ich bin Studentin. Und du?", englishTranslation: "Yes, I'm a student. And you?" },
          { speaker: "Stranger", germanText: "Ich bin auch Studentin. Bis bald, [Name]!", englishTranslation: "I'm also a student. See you soon, [Name]!" },
        ],
        evaluationTargets: [
          "Greet correctly (\"Hallo\" / \"Guten Tag\")",
          "Say your name with heißen or sein",
          "Use kommen + aus + country",
          "Use wohnen + in + city",
        ],
      },
    ],
    compoundNouns: [
      {
        compoundWord: "das Wörterbuch",
        part1: "Wörter",
        part1Meaning: "words (plural of \"Wort\")",
        part2: "Buch",
        part2Meaning: "book",
        combinedLogic:
          "A \"book of words\" — a book that lists words and their meanings, i.e., a dictionary. In a German compound noun the gender always comes from the LAST element: das Buch is neuter, therefore the whole compound is das Wörterbuch.",
      },
    ],
    tags: ["greetings", "introductions", "sein", "heißen"],
    sourceCredit:
      "Generated under the Deutsch-Meister Core schema — strictly A1 vocabulary and grammar.",
  },
];
