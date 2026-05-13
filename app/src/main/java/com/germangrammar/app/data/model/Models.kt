package com.germangrammar.app.data.model

enum class CefrLevel(val displayName: String, val description: String, val color: Long) {
    A1("A1", "Beginner", 0xFF4CAF50),
    A2("A2", "Elementary", 0xFF2196F3),
    B1("B1", "Intermediate", 0xFFFF9800),
    B2("B2", "Upper Intermediate", 0xFF9C27B0),
    C1("C1", "Advanced", 0xFFE91E63)
}

enum class GrammarCategory(val displayName: String, val icon: String) {
    ARTICLES("Articles", "article"),
    CASES("Cases", "gavel"),
    VERBS("Verbs", "directions_run"),
    TENSES("Tenses", "schedule"),
    SENTENCE_STRUCTURE("Sentence Structure", "reorder"),
    ADJECTIVE_ENDINGS("Adjective Endings", "text_fields"),
    PREPOSITIONS("Prepositions", "place"),
    PRONOUNS("Pronouns", "person"),
    PASSIVE_VOICE("Passive Voice", "swap_horiz"),
    KONJUNKTIV("Konjunktiv", "psychology"),
    RELATIVE_CLAUSES("Relative Clauses", "link"),
    WORD_ORDER("Word Order", "sort"),
    NOUNS("Nouns", "category"),
    NEGATION("Negation", "block"),
    CONJUNCTIONS("Conjunctions", "merge_type"),
    MODAL_VERBS("Modal Verbs", "settings"),
    REFLEXIVE_VERBS("Reflexive Verbs", "replay"),
    COMPARISONS("Comparisons", "compare_arrows"),
    ADVANCED("Advanced Grammar", "school")
}

enum class ExerciseType(val displayName: String) {
    MULTIPLE_CHOICE("Multiple Choice"),
    FILL_IN_BLANK("Fill in the Blank"),
    DRAG_AND_DROP("Drag and Drop"),
    MATCH_TRANSLATION("Match Translation"),
    CORRECT_MISTAKE("Correct the Mistake"),
    TYPE_ANSWER("Type the Answer"),
    LISTENING("Listening Comprehension"),
    SENTENCE_BUILDING("Build the Sentence")
}

data class GrammarRule(
    val id: String,
    val level: CefrLevel,
    val category: GrammarCategory,
    val title: String,
    val titleDe: String,
    val shortSummary: String,
    val explanation: List<ExplanationBlock>,
    val examples: List<GrammarExample>,
    val commonMistakes: List<CommonMistake>,
    val tips: List<String>,
    val audioNarrationText: String,
    val exercises: List<Exercise>,
    val difficulty: Int = 1,
    val orderIndex: Int = 0
)

sealed class ExplanationBlock {
    data class Text(val content: String) : ExplanationBlock()
    data class Table(
        val title: String,
        val headers: List<String>,
        val rows: List<List<String>>,
        val highlightColumns: List<Int> = emptyList()
    ) : ExplanationBlock()
    data class ColorCodedExample(
        val sentence: String,
        val parts: List<WordPart>,
        val translation: String
    ) : ExplanationBlock()
    data class ExpandableNote(val title: String, val content: String) : ExplanationBlock()
    data class WordOrderDiagram(
        val title: String,
        val positions: List<WordPosition>
    ) : ExplanationBlock()
    data class InteractiveExample(
        val sentence: String,
        val words: List<InteractiveWord>,
        val translation: String
    ) : ExplanationBlock()
}

data class WordPart(
    val text: String,
    val color: Long,
    val label: String
)

data class WordPosition(
    val position: String,
    val word: String,
    val description: String
)

data class InteractiveWord(
    val text: String,
    val explanation: String,
    val isHighlighted: Boolean = false
)

data class GrammarExample(
    val german: String,
    val english: String,
    val highlightedWords: List<String> = emptyList(),
    val note: String? = null
)

data class CommonMistake(
    val wrong: String,
    val correct: String,
    val explanation: String
)

data class Exercise(
    val id: String,
    val type: ExerciseType,
    val question: String,
    val questionDe: String? = null,
    val options: List<String>? = null,
    val correctAnswer: String,
    val explanation: String,
    val difficulty: Int = 1,
    val audioText: String? = null,
    val dragItems: List<String>? = null,
    val matchPairs: List<Pair<String, String>>? = null
)

data class UserProgress(
    val visibleId: String = "",
    val ruleId: String,
    val level: CefrLevel,
    val isCompleted: Boolean = false,
    val explanationRead: Boolean = false,
    val exercisesCompleted: Int = 0,
    val exercisesTotal: Int = 0,
    val correctAnswers: Int = 0,
    val lastPracticed: Long = 0,
    val nextReviewDate: Long = 0,
    val streak: Int = 0,
    val isBookmarked: Boolean = false,
    val audioListened: Boolean = false,
    val weakAreas: List<String> = emptyList()
)

data class DailyGoal(
    val lessonsTarget: Int = 3,
    val lessonsCompleted: Int = 0,
    val exercisesTarget: Int = 15,
    val exercisesCompleted: Int = 0,
    val minutesTarget: Int = 15,
    val minutesSpent: Int = 0,
    val date: String = ""
)

data class ExerciseResult(
    val ruleId: String,
    val totalQuestions: Int,
    val correctAnswers: Int,
    val wrongAnswers: Int,
    val accuracy: Float,
    val timeSpent: Long,
    val strengths: List<String>,
    val weaknesses: List<String>,
    val recommendedReview: List<String>
)

data class LevelProgress(
    val level: CefrLevel,
    val totalRules: Int,
    val completedRules: Int,
    val averageScore: Float,
    val totalExercises: Int,
    val completedExercises: Int
)
