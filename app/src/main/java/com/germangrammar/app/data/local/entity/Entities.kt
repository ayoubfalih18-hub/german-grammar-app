package com.germangrammar.app.data.local.entity

import androidx.room.Entity
import androidx.room.PrimaryKey

@Entity(tableName = "user_progress")
data class UserProgressEntity(
    @PrimaryKey
    val ruleId: String,
    val level: String,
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
    val weakAreas: String = ""
)

@Entity(tableName = "daily_goals")
data class DailyGoalEntity(
    @PrimaryKey
    val date: String,
    val lessonsTarget: Int = 3,
    val lessonsCompleted: Int = 0,
    val exercisesTarget: Int = 15,
    val exercisesCompleted: Int = 0,
    val minutesTarget: Int = 15,
    val minutesSpent: Int = 0
)

@Entity(tableName = "exercise_history")
data class ExerciseHistoryEntity(
    @PrimaryKey(autoGenerate = true)
    val id: Long = 0,
    val ruleId: String,
    val exerciseId: String,
    val isCorrect: Boolean,
    val userAnswer: String,
    val timestamp: Long
)

@Entity(tableName = "audio_cache")
data class AudioCacheEntity(
    @PrimaryKey
    val textHash: String,
    val filePath: String,
    val voiceStyle: String,
    val speed: Float,
    val createdAt: Long
)
