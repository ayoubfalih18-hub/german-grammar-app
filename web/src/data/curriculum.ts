import type { CurriculumLevel } from "../types";

/**
 * High-level A1–C1 roadmap for the Deutsch-Meister Core curriculum.
 * Each entry is two sentences (Focus + Examples) consumed by the
 * `/curriculum` page and by the lesson registry for level metadata.
 */
export const CURRICULUM: CurriculumLevel[] = [
  {
    level: "A1",
    name: "Breakthrough",
    focus:
      "Survival vocabulary, personal pronouns, present tense of sein and regular verbs, and the article system (der / die / das). Forming simple statements and yes/no questions about family, food and daily routine.",
    examples: [
      "Present tense of sein and regular verbs",
      "Personal pronouns",
      "Definite articles der / die / das",
      "Numbers, time, days of the week",
    ],
  },
  {
    level: "A2",
    name: "Waystage",
    focus:
      "Modal verbs, accusative and dative cases with stable prepositions, Perfekt with haben / sein, and separable verbs. Narrating past events and expressing opinions on familiar topics.",
    examples: [
      "Modal verbs (können, müssen, wollen, …)",
      "Accusative + dative with stable prepositions",
      "Perfekt with haben / sein",
      "Separable verbs (aufstehen, einkaufen, …)",
    ],
  },
  {
    level: "B1",
    name: "Threshold",
    focus:
      "Präteritum of common verbs, two-way prepositions (Wechselpräpositionen), subordinate clauses with weil / dass / wenn, relative pronouns and reflexive verbs. Conversations on travel, work and current events.",
    examples: [
      "Präteritum of common verbs",
      "Wechselpräpositionen",
      "weil / dass / wenn",
      "Relative pronouns; reflexive verbs",
    ],
  },
  {
    level: "B2",
    name: "Vantage",
    focus:
      "Passive voice (werden- and sein-Passiv), Konjunktiv II for hypotheticals and politeness, complex connectors (obwohl, trotzdem, sodass), and nominalization. Structured argumentation on abstract issues.",
    examples: [
      "werden-Passiv and sein-Passiv",
      "Konjunktiv II",
      "Connectors: obwohl, trotzdem, sodass",
      "Nominalization (das Lesen, die Entscheidung, …)",
    ],
  },
  {
    level: "C1",
    name: "Effective Operational Proficiency",
    focus:
      "Konjunktiv I in reported speech, advanced participial constructions (Partizipialkonstruktionen), nuanced Nomen-Verb-Verbindungen, and idiomatic / academic register. Near-native discourse on specialized topics.",
    examples: [
      "Konjunktiv I in indirect speech",
      "Partizipialkonstruktionen",
      "Nomen-Verb-Verbindungen (in Frage stellen, …)",
      "Idiomatic and academic register",
    ],
  },
];

/**
 * Skill evaluation logic shown on the /curriculum page.
 * Plain English so beginners can read it, but matches the architecture doc.
 */
export const EVALUATION_LOGIC = {
  title: "How DeutschTube decides you are ready for B1",
  body: [
    "Every spoken turn is tokenized and run through a graded rule set: (i) case-marking errors (accusative vs. dative), (ii) verb-position errors (V2 in main clauses vs. verb-final in subordinate clauses), (iii) Perfekt auxiliary errors (haben vs. sein), and (iv) modal-verb-final-position errors.",
    "Each turn updates a rolling 30-turn error-rate per rule. Advancement to B1 fires when, simultaneously, case-marking error-rate is below 12 %, verb-position error-rate is below 10 %, the learner has produced ≥ 50 distinct A2-level verbs across turns, and ≥ 8 of the last 10 roleplay scenarios scored ≥ 80 % on their evaluation targets.",
    "Failing any one criterion keeps the user at A2 and queues targeted micro-drills on the weakest rule cluster.",
  ],
};
