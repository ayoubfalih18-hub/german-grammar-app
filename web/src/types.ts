export type CefrLevel = "A1" | "A2" | "B1" | "B2" | "C1";

export interface VocabularyItem {
  de: string;
  en: string;
  note?: string;
  /** "der" | "die" | "das" | undefined for verbs / adverbs / function words. */
  article?: "der" | "die" | "das";
  /** Plural form for nouns. */
  plural?: string;
  /** A short illustrative sentence in German. */
  example?: string;
}

export interface MultipleChoiceExercise {
  id: string;
  kind: "multiple_choice";
  question: string;
  options: string[];
  correctIndex: number;
  explanation?: string;
}

export interface FillBlankExercise {
  id: string;
  kind: "fill_blank";
  sentence: string; // contains "___" placeholder
  answer: string;
  hint?: string;
  explanation?: string;
}

export interface TrueFalseExercise {
  id: string;
  kind: "true_false";
  statement: string;
  isTrue: boolean;
  explanation?: string;
}

export type Exercise =
  | MultipleChoiceExercise
  | FillBlankExercise
  | TrueFalseExercise;

export interface RoleplayLine {
  speaker: "Stranger" | "User";
  germanText: string;
  englishTranslation: string;
}

export interface RoleplayScenario {
  id: string;
  title: string;
  context: string;
  userRole: string;
  aiRole: string;
  script: RoleplayLine[];
  evaluationTargets: string[];
}

export interface CompoundNounBreakdown {
  compoundWord: string;
  part1: string;
  part1Meaning: string;
  part2: string;
  part2Meaning: string;
  combinedLogic: string;
}

export interface Lesson {
  id: string;
  level: CefrLevel;
  title: string;
  titleEn: string;
  summary: string;
  text: string;
  translation?: string;
  vocabulary: VocabularyItem[];
  exercises: Exercise[];
  tags: string[];
  /** Grammar topics covered in this lesson (e.g. ["sein", "heißen"]). */
  grammarFocus?: string[];
  /** Optional roleplay scenarios that pair with the reading. */
  roleplays?: RoleplayScenario[];
  /** Compound-noun breakdowns shown in their own section. */
  compoundNouns?: CompoundNounBreakdown[];
  sourceCredit?: string;
}

export interface ResourceLink {
  id: string;
  name: string;
  url: string;
  description: string;
  levels: CefrLevel[];
  formats: Array<"reading" | "audio" | "video" | "exercises" | "podcast" | "news">;
  free: boolean;
  language: "de" | "en" | "mixed";
}

export interface CurriculumLevel {
  level: CefrLevel;
  name: string;
  focus: string;
  examples: string[];
}
