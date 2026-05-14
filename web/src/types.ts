export type CefrLevel = "A1" | "A2" | "B1" | "B2";

export interface VocabularyItem {
  de: string;
  en: string;
  note?: string;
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
