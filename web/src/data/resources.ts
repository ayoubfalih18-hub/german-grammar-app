import type { ResourceLink } from "../types";

// Curated catalog of high-quality, free (or freemium) German-learning resources
// across the web. The reading lessons on this site are original; this catalog is
// the "multi-source" aspect, pointing learners to a variety of trusted sites for
// further practice.
export const RESOURCES: ResourceLink[] = [
  {
    id: "dw-nicos-weg",
    name: "DW – Nicos Weg",
    url: "https://learngerman.dw.com/en/beginners/c-36519789",
    description:
      "Free German course from Deutsche Welle following Nico through everyday situations. Levels A1, A2 and B1 with videos, dialogues and exercises.",
    levels: ["A1", "A2", "B1"],
    formats: ["video", "reading", "exercises"],
    free: true,
    language: "mixed",
  },
  {
    id: "dw-top-thema",
    name: "DW – Top-Thema mit Vokabeln",
    url: "https://learngerman.dw.com/en/top-thema/s-55695830",
    description:
      "Twice-weekly intermediate articles from Deutsche Welle with slow-read audio, vocabulary lists and comprehension exercises.",
    levels: ["B1", "B2"],
    formats: ["reading", "audio", "exercises", "news"],
    free: true,
    language: "de",
  },
  {
    id: "dw-langsam-gesprochene",
    name: "DW – Langsam gesprochene Nachrichten",
    url: "https://learngerman.dw.com/en/langsam-gesprochene-nachrichten/s-55692259",
    description:
      "Daily news read at slow speed by Deutsche Welle. Each episode has a full transcript so you can read along.",
    levels: ["B1", "B2"],
    formats: ["audio", "reading", "news"],
    free: true,
    language: "de",
  },
  {
    id: "nachrichtenleicht",
    name: "Nachrichtenleicht (Deutschlandfunk)",
    url: "https://www.nachrichtenleicht.de/",
    description:
      "Weekly news in plain, simplified German from public broadcaster Deutschlandfunk. Texts plus an audio version of each story.",
    levels: ["A2", "B1"],
    formats: ["reading", "audio", "news"],
    free: true,
    language: "de",
  },
  {
    id: "lingua",
    name: "Lingua.com – German texts",
    url: "https://lingua.com/german/reading/",
    description:
      "Short reading texts at A1–B2 prepared by German teachers, each paired with a multiple-choice comprehension test. A great companion to this site.",
    levels: ["A1", "A2", "B1", "B2"],
    formats: ["reading", "exercises"],
    free: true,
    language: "mixed",
  },
  {
    id: "goethe-uebungen",
    name: "Goethe-Institut – Deutsch üben",
    url: "https://www.goethe.de/de/spr/ueb.html",
    description:
      "Official self-study exercises from the Goethe-Institut covering grammar, vocabulary, listening and reading at every CEFR level.",
    levels: ["A1", "A2", "B1", "B2"],
    formats: ["exercises", "reading", "audio"],
    free: true,
    language: "de",
  },
  {
    id: "slow-german",
    name: "Slow German Podcast",
    url: "https://slowgerman.com/",
    description:
      "Long-running podcast where Annik Rubens explains everyday German culture in slow, clear German. Transcripts available on the website.",
    levels: ["A2", "B1", "B2"],
    formats: ["podcast", "audio", "reading"],
    free: true,
    language: "de",
  },
  {
    id: "easy-german",
    name: "Easy German",
    url: "https://www.easygerman.org/",
    description:
      "Street-interview videos with bilingual subtitles plus a weekly podcast aimed at intermediate learners. A great way to hear authentic spoken German.",
    levels: ["A2", "B1", "B2"],
    formats: ["video", "podcast", "audio"],
    free: true,
    language: "mixed",
  },
  {
    id: "coffee-break-german",
    name: "Coffee Break German",
    url: "https://coffeebreaklanguages.com/coffeebreakgerman/",
    description:
      "Beginner-friendly podcast that builds up German conversation skills in short, structured lessons.",
    levels: ["A1", "A2", "B1"],
    formats: ["podcast", "audio"],
    free: true,
    language: "mixed",
  },
  {
    id: "deutsch-perfekt",
    name: "Deutsch perfekt",
    url: "https://www.deutsch-perfekt.com/",
    description:
      "Magazine for German learners with leveled articles, audio versions and grammar tips. Many articles are free to read online.",
    levels: ["A2", "B1", "B2"],
    formats: ["reading", "audio", "news"],
    free: true,
    language: "de",
  },
  {
    id: "wikibooks-deutsch",
    name: "Wikibooks – German",
    url: "https://en.wikibooks.org/wiki/German",
    description:
      "Open-licensed (CC-BY-SA) community-written German textbook covering grammar, vocabulary and example dialogues.",
    levels: ["A1", "A2", "B1"],
    formats: ["reading", "exercises"],
    free: true,
    language: "mixed",
  },
  {
    id: "tatoeba",
    name: "Tatoeba – German sentences",
    url: "https://tatoeba.org/en/sentences/show_all_in/deu/none/none/indifferent",
    description:
      "Huge open-licensed (CC-BY) collection of German example sentences with translations into dozens of languages. Great for vocabulary mining.",
    levels: ["A1", "A2", "B1", "B2"],
    formats: ["reading"],
    free: true,
    language: "mixed",
  },
  {
    id: "deutsche-welle-nachrichten",
    name: "DW Nachrichten",
    url: "https://www.dw.com/de/themen/s-9077",
    description:
      "Authentic German-language news from Deutsche Welle. Use it as a stretch goal alongside the slower learner-focused versions.",
    levels: ["B2"],
    formats: ["reading", "news"],
    free: true,
    language: "de",
  },
];
