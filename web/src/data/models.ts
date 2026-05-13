export enum CefrLevel {
  A1 = 'A1', A2 = 'A2', B1 = 'B1', B2 = 'B2', C1 = 'C1'
}

export const LevelInfo: Record<CefrLevel, { name: string; description: string; color: string; stars: number }> = {
  [CefrLevel.A1]: { name: 'A1', description: 'Beginner', color: '#4CAF50', stars: 1 },
  [CefrLevel.A2]: { name: 'A2', description: 'Elementary', color: '#2196F3', stars: 2 },
  [CefrLevel.B1]: { name: 'B1', description: 'Intermediate', color: '#FF9800', stars: 3 },
  [CefrLevel.B2]: { name: 'B2', description: 'Upper Intermediate', color: '#9C27B0', stars: 4 },
  [CefrLevel.C1]: { name: 'C1', description: 'Advanced', color: '#E91E63', stars: 5 },
}

export enum GrammarCategory {
  ARTICLES = 'Articles', CASES = 'Cases', VERBS = 'Verbs', TENSES = 'Tenses',
  SENTENCE_STRUCTURE = 'Sentence Structure', ADJECTIVE_ENDINGS = 'Adjective Endings',
  PREPOSITIONS = 'Prepositions', PRONOUNS = 'Pronouns', PASSIVE_VOICE = 'Passive Voice',
  KONJUNKTIV = 'Konjunktiv', RELATIVE_CLAUSES = 'Relative Clauses', WORD_ORDER = 'Word Order',
  NOUNS = 'Nouns', NEGATION = 'Negation', CONJUNCTIONS = 'Conjunctions',
  MODAL_VERBS = 'Modal Verbs', REFLEXIVE_VERBS = 'Reflexive Verbs',
  COMPARISONS = 'Comparisons', ADVANCED = 'Advanced Grammar'
}

export enum ExerciseType {
  MULTIPLE_CHOICE = 'Multiple Choice', FILL_IN_BLANK = 'Fill in the Blank',
  DRAG_AND_DROP = 'Drag and Drop', MATCH_TRANSLATION = 'Match Translation',
  CORRECT_MISTAKE = 'Correct the Mistake', TYPE_ANSWER = 'Type the Answer',
  LISTENING = 'Listening Comprehension', SENTENCE_BUILDING = 'Build the Sentence'
}

export type ExplanationBlock =
  | { type: 'text'; content: string }
  | { type: 'table'; title: string; headers: string[]; rows: string[][]; highlightColumns?: number[] }
  | { type: 'colorCoded'; sentence: string; parts: { text: string; color: string; label: string }[]; translation: string }
  | { type: 'expandableNote'; title: string; content: string }
  | { type: 'wordOrder'; title: string; positions: { position: string; word: string; description: string }[] }
  | { type: 'interactive'; sentence: string; words: { text: string; explanation: string; isHighlighted: boolean }[]; translation: string }

export interface GrammarExample {
  german: string; english: string; highlightedWords?: string[]; note?: string
}

export interface CommonMistake {
  wrong: string; correct: string; explanation: string
}

export interface Exercise {
  id: string; type: ExerciseType; question: string; questionDe?: string
  options?: string[]; correctAnswer: string; explanation: string
  difficulty?: number; audioText?: string; dragItems?: string[]
  matchPairs?: [string, string][]
}

export interface GrammarRule {
  id: string; level: CefrLevel; category: GrammarCategory; title: string; titleDe: string
  shortSummary: string; explanation: ExplanationBlock[]; examples: GrammarExample[]
  commonMistakes: CommonMistake[]; tips: string[]; audioNarrationText: string
  exercises: Exercise[]; difficulty: number; orderIndex: number
}

export interface UserProgress {
  ruleId: string; level: CefrLevel; isCompleted: boolean; exercisesCompleted: number
  exercisesTotal: number; correctAnswers: number; lastPracticed: number
  isBookmarked: boolean; bestStreak: number
}
