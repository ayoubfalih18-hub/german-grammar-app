package com.germangrammar.app.ui.screens.exercises

import androidx.lifecycle.ViewModel
import androidx.lifecycle.ViewModelProvider
import androidx.lifecycle.viewModelScope
import com.germangrammar.app.data.model.Exercise
import com.germangrammar.app.data.model.ExerciseResult
import com.germangrammar.app.data.model.GrammarRule
import com.germangrammar.app.data.repository.GrammarRepository
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.launch

data class ExercisesUiState(
    val rule: GrammarRule? = null,
    val exercises: List<Exercise> = emptyList(),
    val currentIndex: Int = 0,
    val userAnswer: String = "",
    val isAnswered: Boolean = false,
    val isCorrect: Boolean = false,
    val correctCount: Int = 0,
    val wrongCount: Int = 0,
    val streak: Int = 0,
    val bestStreak: Int = 0,
    val showResult: Boolean = false,
    val result: ExerciseResult? = null,
    val showConfetti: Boolean = false,
    val dragItems: List<String> = emptyList(),
    val selectedDragItems: List<String> = emptyList(),
    val matchedPairs: Set<Int> = emptySet(),
    val selectedLeftIndex: Int = -1,
    val selectedRightIndex: Int = -1,
    val startTime: Long = System.currentTimeMillis(),
    val isLoading: Boolean = true
)

class ExercisesViewModel(
    private val repository: GrammarRepository,
    private val ruleId: String
) : ViewModel() {

    private val _uiState = MutableStateFlow(ExercisesUiState())
    val uiState: StateFlow<ExercisesUiState> = _uiState.asStateFlow()

    init {
        loadExercises()
    }

    private fun loadExercises() {
        val rule = repository.getRuleById(ruleId)
        if (rule != null) {
            val shuffledExercises = rule.exercises.shuffled()
            _uiState.value = _uiState.value.copy(
                rule = rule,
                exercises = shuffledExercises,
                isLoading = false,
                startTime = System.currentTimeMillis(),
                dragItems = shuffledExercises.firstOrNull()?.dragItems?.shuffled() ?: emptyList()
            )
        }
    }

    fun setAnswer(answer: String) {
        _uiState.value = _uiState.value.copy(userAnswer = answer)
    }

    fun submitAnswer() {
        val state = _uiState.value
        val exercise = state.exercises.getOrNull(state.currentIndex) ?: return
        if (state.isAnswered) return

        val userAnswerTrimmed = state.userAnswer.trim()
        val isCorrect = checkAnswer(exercise, userAnswerTrimmed)

        val newStreak = if (isCorrect) state.streak + 1 else 0
        val newBestStreak = maxOf(state.bestStreak, newStreak)

        _uiState.value = state.copy(
            isAnswered = true,
            isCorrect = isCorrect,
            correctCount = state.correctCount + if (isCorrect) 1 else 0,
            wrongCount = state.wrongCount + if (!isCorrect) 1 else 0,
            streak = newStreak,
            bestStreak = newBestStreak,
            showConfetti = isCorrect && newStreak >= 3
        )

        viewModelScope.launch {
            val rule = state.rule ?: return@launch
            repository.recordExerciseResult(
                ruleId = ruleId,
                level = rule.level,
                exerciseId = exercise.id,
                isCorrect = isCorrect,
                userAnswer = userAnswerTrimmed,
                totalExercises = state.exercises.size
            )
        }
    }

    private fun checkAnswer(exercise: Exercise, answer: String): Boolean {
        return when (exercise.type) {
            com.germangrammar.app.data.model.ExerciseType.SENTENCE_BUILDING -> {
                val selectedItems = _uiState.value.selectedDragItems
                selectedItems.joinToString(" ") == exercise.correctAnswer
            }
            com.germangrammar.app.data.model.ExerciseType.MATCH_TRANSLATION -> {
                _uiState.value.matchedPairs.size == (exercise.matchPairs?.size ?: 0)
            }
            else -> {
                answer.equals(exercise.correctAnswer, ignoreCase = true) ||
                answer.equals(exercise.correctAnswer.replace("...", " "), ignoreCase = true)
            }
        }
    }

    fun nextExercise() {
        val state = _uiState.value
        val nextIndex = state.currentIndex + 1

        if (nextIndex >= state.exercises.size) {
            showResults()
            return
        }

        val nextExercise = state.exercises[nextIndex]
        _uiState.value = state.copy(
            currentIndex = nextIndex,
            userAnswer = "",
            isAnswered = false,
            isCorrect = false,
            showConfetti = false,
            dragItems = nextExercise.dragItems?.shuffled() ?: emptyList(),
            selectedDragItems = emptyList(),
            matchedPairs = emptySet(),
            selectedLeftIndex = -1,
            selectedRightIndex = -1
        )
    }

    // Drag and drop
    fun addDragItem(item: String) {
        val state = _uiState.value
        _uiState.value = state.copy(
            selectedDragItems = state.selectedDragItems + item,
            dragItems = state.dragItems - item
        )
    }

    fun removeDragItem(index: Int) {
        val state = _uiState.value
        if (index < state.selectedDragItems.size) {
            val item = state.selectedDragItems[index]
            _uiState.value = state.copy(
                selectedDragItems = state.selectedDragItems.toMutableList().also { it.removeAt(index) },
                dragItems = state.dragItems + item
            )
        }
    }

    // Match translation
    fun selectLeftItem(index: Int) {
        if (index in _uiState.value.matchedPairs) return
        val state = _uiState.value
        _uiState.value = state.copy(selectedLeftIndex = index)
        tryMatchPair()
    }

    fun selectRightItem(index: Int) {
        if (index in _uiState.value.matchedPairs) return
        val state = _uiState.value
        _uiState.value = state.copy(selectedRightIndex = index)
        tryMatchPair()
    }

    private fun tryMatchPair() {
        val state = _uiState.value
        val left = state.selectedLeftIndex
        val right = state.selectedRightIndex
        if (left >= 0 && right >= 0) {
            // Correct match only when left index == right index (same pair)
            if (left == right) {
                _uiState.value = state.copy(
                    matchedPairs = state.matchedPairs + left,
                    selectedLeftIndex = -1,
                    selectedRightIndex = -1
                )
            } else {
                // Wrong match - reset selections
                _uiState.value = state.copy(
                    selectedLeftIndex = -1,
                    selectedRightIndex = -1
                )
            }
        }
    }

    private fun showResults() {
        val state = _uiState.value
        val total = state.exercises.size
        val correct = state.correctCount
        val accuracy = if (total > 0) correct.toFloat() / total else 0f
        val timeSpent = System.currentTimeMillis() - state.startTime

        val result = ExerciseResult(
            ruleId = ruleId,
            totalQuestions = total,
            correctAnswers = correct,
            wrongAnswers = state.wrongCount,
            accuracy = accuracy,
            timeSpent = timeSpent,
            strengths = if (accuracy >= 0.8f) listOf("Good understanding of ${state.rule?.title}") else emptyList(),
            weaknesses = if (accuracy < 0.6f) listOf("Need more practice with ${state.rule?.title}") else emptyList(),
            recommendedReview = if (accuracy < 0.7f) listOf(ruleId) else emptyList()
        )

        _uiState.value = state.copy(
            showResult = true,
            result = result,
            showConfetti = accuracy >= 0.8f
        )
    }

    fun restartExercises() {
        _uiState.value = ExercisesUiState()
        loadExercises()
    }

    class Factory(
        private val repository: GrammarRepository,
        private val ruleId: String
    ) : ViewModelProvider.Factory {
        @Suppress("UNCHECKED_CAST")
        override fun <T : ViewModel> create(modelClass: Class<T>): T {
            return ExercisesViewModel(repository, ruleId) as T
        }
    }
}
