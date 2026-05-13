package com.germangrammar.app.data.local.dao

import androidx.room.Dao
import androidx.room.Insert
import androidx.room.OnConflictStrategy
import androidx.room.Query
import androidx.room.Update
import com.germangrammar.app.data.local.entity.AudioCacheEntity
import com.germangrammar.app.data.local.entity.DailyGoalEntity
import com.germangrammar.app.data.local.entity.ExerciseHistoryEntity
import com.germangrammar.app.data.local.entity.UserProgressEntity
import kotlinx.coroutines.flow.Flow

@Dao
interface ProgressDao {

    @Query("SELECT * FROM user_progress WHERE ruleId = :ruleId")
    suspend fun getProgress(ruleId: String): UserProgressEntity?

    @Query("SELECT * FROM user_progress WHERE ruleId = :ruleId")
    fun getProgressFlow(ruleId: String): Flow<UserProgressEntity?>

    @Query("SELECT * FROM user_progress WHERE level = :level")
    fun getProgressByLevel(level: String): Flow<List<UserProgressEntity>>

    @Query("SELECT * FROM user_progress")
    fun getAllProgress(): Flow<List<UserProgressEntity>>

    @Query("SELECT * FROM user_progress WHERE isBookmarked = 1")
    fun getBookmarkedRules(): Flow<List<UserProgressEntity>>

    @Query("SELECT * FROM user_progress WHERE nextReviewDate <= :now AND nextReviewDate > 0 ORDER BY nextReviewDate ASC")
    fun getDueReviews(now: Long): Flow<List<UserProgressEntity>>

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun upsertProgress(progress: UserProgressEntity)

    @Update
    suspend fun updateProgress(progress: UserProgressEntity)

    @Query("SELECT COUNT(*) FROM user_progress WHERE level = :level AND isCompleted = 1")
    suspend fun getCompletedCountByLevel(level: String): Int

    @Query("SELECT AVG(CASE WHEN exercisesTotal > 0 THEN (correctAnswers * 100.0 / exercisesTotal) ELSE 0 END) FROM user_progress WHERE level = :level")
    suspend fun getAverageScoreByLevel(level: String): Float?

    // Daily Goals
    @Query("SELECT * FROM daily_goals WHERE date = :date")
    suspend fun getDailyGoal(date: String): DailyGoalEntity?

    @Query("SELECT * FROM daily_goals WHERE date = :date")
    fun getDailyGoalFlow(date: String): Flow<DailyGoalEntity?>

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun upsertDailyGoal(goal: DailyGoalEntity)

    @Query("SELECT COUNT(*) FROM daily_goals WHERE lessonsCompleted >= lessonsTarget AND date >= :since ORDER BY date DESC")
    suspend fun getStreakDays(since: String): Int

    // Exercise History
    @Insert
    suspend fun insertExerciseHistory(history: ExerciseHistoryEntity)

    @Query("SELECT * FROM exercise_history WHERE ruleId = :ruleId ORDER BY timestamp DESC LIMIT :limit")
    suspend fun getExerciseHistory(ruleId: String, limit: Int = 50): List<ExerciseHistoryEntity>

    @Query("SELECT COUNT(*) FROM exercise_history WHERE isCorrect = 1 AND ruleId = :ruleId")
    suspend fun getCorrectCount(ruleId: String): Int

    @Query("SELECT COUNT(*) FROM exercise_history WHERE ruleId = :ruleId")
    suspend fun getTotalAttempts(ruleId: String): Int

    // Audio Cache
    @Query("SELECT * FROM audio_cache WHERE textHash = :hash")
    suspend fun getAudioCache(hash: String): AudioCacheEntity?

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun upsertAudioCache(cache: AudioCacheEntity)
}
