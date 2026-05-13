package com.germangrammar.app.data.repository

import com.germangrammar.app.data.local.dao.ProgressDao
import com.germangrammar.app.data.local.entity.DailyGoalEntity
import com.germangrammar.app.data.local.entity.ExerciseHistoryEntity
import com.germangrammar.app.data.local.entity.UserProgressEntity
import com.germangrammar.app.data.model.CefrLevel
import com.germangrammar.app.data.model.GrammarRule
import com.germangrammar.app.data.model.LevelProgress
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.map
import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale

class GrammarRepository(private val progressDao: ProgressDao) {

    fun getAllRules(): List<GrammarRule> = GrammarContentProvider.getAllRules()

    fun getRulesByLevel(level: CefrLevel): List<GrammarRule> =
        GrammarContentProvider.getRulesByLevel(level)

    fun getRuleById(id: String): GrammarRule? = GrammarContentProvider.getRuleById(id)

    fun getRulesByCategory(level: CefrLevel, category: String): List<GrammarRule> =
        getRulesByLevel(level).filter { it.category.displayName.equals(category, ignoreCase = true) }

    fun searchRules(query: String): List<GrammarRule> =
        getAllRules().filter {
            it.title.contains(query, ignoreCase = true) ||
            it.titleDe.contains(query, ignoreCase = true) ||
            it.shortSummary.contains(query, ignoreCase = true) ||
            it.category.displayName.contains(query, ignoreCase = true)
        }

    // Progress
    fun getProgressFlow(ruleId: String): Flow<UserProgressEntity?> =
        progressDao.getProgressFlow(ruleId)

    fun getProgressByLevel(level: CefrLevel): Flow<List<UserProgressEntity>> =
        progressDao.getProgressByLevel(level.name)

    fun getAllProgress(): Flow<List<UserProgressEntity>> = progressDao.getAllProgress()

    fun getBookmarkedRules(): Flow<List<UserProgressEntity>> = progressDao.getBookmarkedRules()

    fun getDueReviews(): Flow<List<UserProgressEntity>> =
        progressDao.getDueReviews(System.currentTimeMillis())

    suspend fun getProgress(ruleId: String): UserProgressEntity? =
        progressDao.getProgress(ruleId)

    suspend fun updateProgress(progress: UserProgressEntity) {
        progressDao.upsertProgress(progress)
    }

    suspend fun markExplanationRead(ruleId: String, level: CefrLevel) {
        val existing = progressDao.getProgress(ruleId)
        val updated = existing?.copy(explanationRead = true, lastPracticed = System.currentTimeMillis())
            ?: UserProgressEntity(
                ruleId = ruleId,
                level = level.name,
                explanationRead = true,
                lastPracticed = System.currentTimeMillis()
            )
        progressDao.upsertProgress(updated)
    }

    suspend fun toggleBookmark(ruleId: String, level: CefrLevel) {
        val existing = progressDao.getProgress(ruleId)
        val updated = existing?.copy(isBookmarked = !existing.isBookmarked)
            ?: UserProgressEntity(ruleId = ruleId, level = level.name, isBookmarked = true)
        progressDao.upsertProgress(updated)
    }

    suspend fun recordExerciseResult(
        ruleId: String,
        level: CefrLevel,
        exerciseId: String,
        isCorrect: Boolean,
        userAnswer: String,
        totalExercises: Int
    ) {
        // Save exercise history
        progressDao.insertExerciseHistory(
            ExerciseHistoryEntity(
                ruleId = ruleId,
                exerciseId = exerciseId,
                isCorrect = isCorrect,
                userAnswer = userAnswer,
                timestamp = System.currentTimeMillis()
            )
        )

        // Update progress
        val existing = progressDao.getProgress(ruleId)
        val correctCount = (existing?.correctAnswers ?: 0) + if (isCorrect) 1 else 0
        val completedCount = (existing?.exercisesCompleted ?: 0) + 1
        val isComplete = completedCount >= totalExercises

        // Calculate next review date using spaced repetition
        val streak = if (isCorrect) (existing?.streak ?: 0) + 1 else 0
        val intervalDays = when {
            streak <= 1 -> 1L
            streak == 2 -> 3L
            streak == 3 -> 7L
            streak == 4 -> 14L
            streak >= 5 -> 30L
            else -> 1L
        }
        val nextReview = System.currentTimeMillis() + (intervalDays * 24 * 60 * 60 * 1000)

        val updated = existing?.copy(
            exercisesCompleted = completedCount,
            exercisesTotal = totalExercises,
            correctAnswers = correctCount,
            isCompleted = isComplete,
            lastPracticed = System.currentTimeMillis(),
            streak = streak,
            nextReviewDate = nextReview
        ) ?: UserProgressEntity(
            ruleId = ruleId,
            level = level.name,
            exercisesCompleted = 1,
            exercisesTotal = totalExercises,
            correctAnswers = if (isCorrect) 1 else 0,
            isCompleted = isComplete,
            lastPracticed = System.currentTimeMillis(),
            streak = if (isCorrect) 1 else 0,
            nextReviewDate = nextReview
        )
        progressDao.upsertProgress(updated)

        // Update daily goal
        updateDailyExerciseCount()
    }

    suspend fun getLevelProgress(level: CefrLevel): LevelProgress {
        val rules = getRulesByLevel(level)
        val completed = progressDao.getCompletedCountByLevel(level.name)
        val avgScore = progressDao.getAverageScoreByLevel(level.name) ?: 0f
        val totalExercises = rules.sumOf { it.exercises.size }

        return LevelProgress(
            level = level,
            totalRules = rules.size,
            completedRules = completed,
            averageScore = avgScore,
            totalExercises = totalExercises,
            completedExercises = completed * 5 // approximate
        )
    }

    // Daily Goals
    private fun todayString(): String =
        SimpleDateFormat("yyyy-MM-dd", Locale.US).format(Date())

    fun getDailyGoalFlow(): Flow<DailyGoalEntity?> =
        progressDao.getDailyGoalFlow(todayString())

    suspend fun getDailyGoal(): DailyGoalEntity {
        return progressDao.getDailyGoal(todayString())
            ?: DailyGoalEntity(date = todayString()).also {
                progressDao.upsertDailyGoal(it)
            }
    }

    suspend fun updateDailyLessonCount() {
        val goal = getDailyGoal()
        progressDao.upsertDailyGoal(goal.copy(lessonsCompleted = goal.lessonsCompleted + 1))
    }

    private suspend fun updateDailyExerciseCount() {
        val goal = getDailyGoal()
        progressDao.upsertDailyGoal(goal.copy(exercisesCompleted = goal.exercisesCompleted + 1))
    }

    suspend fun getStreakDays(): Int {
        val completedDays = progressDao.getCompletedGoalDays()
        if (completedDays.isEmpty()) return 0
        val dateFormat = SimpleDateFormat("yyyy-MM-dd", Locale.US)
        val completedDates = completedDays.mapNotNull { runCatching { dateFormat.parse(it.date) }.getOrNull() }.toSet()
        var streak = 0
        val calendar = java.util.Calendar.getInstance()
        // Start from today and go backwards
        while (true) {
            val dayStr = dateFormat.format(calendar.time)
            val found = completedDates.any { dateFormat.format(it) == dayStr }
            if (found) {
                streak++
                calendar.add(java.util.Calendar.DAY_OF_YEAR, -1)
            } else {
                break
            }
        }
        return streak
    }

    // Recommendations
    fun getRecommendedRules(): Flow<List<String>> = getAllProgress().map { progressList ->
        val weakRules = progressList
            .filter { it.exercisesTotal > 0 && (it.correctAnswers.toFloat() / it.exercisesTotal) < 0.7f }
            .sortedBy { it.correctAnswers.toFloat() / it.exercisesTotal }
            .take(5)
            .map { it.ruleId }

        val dueForReview = progressList
            .filter { it.nextReviewDate > 0 && it.nextReviewDate <= System.currentTimeMillis() }
            .map { it.ruleId }

        (weakRules + dueForReview).distinct()
    }
}
