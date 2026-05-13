package com.germangrammar.app.data.local

import android.content.Context
import androidx.room.Database
import androidx.room.Room
import androidx.room.RoomDatabase
import com.germangrammar.app.data.local.dao.ProgressDao
import com.germangrammar.app.data.local.entity.AudioCacheEntity
import com.germangrammar.app.data.local.entity.DailyGoalEntity
import com.germangrammar.app.data.local.entity.ExerciseHistoryEntity
import com.germangrammar.app.data.local.entity.UserProgressEntity

@Database(
    entities = [
        UserProgressEntity::class,
        DailyGoalEntity::class,
        ExerciseHistoryEntity::class,
        AudioCacheEntity::class
    ],
    version = 1,
    exportSchema = false
)
abstract class AppDatabase : RoomDatabase() {
    abstract fun progressDao(): ProgressDao

    companion object {
        @Volatile
        private var INSTANCE: AppDatabase? = null

        fun getInstance(context: Context): AppDatabase {
            return INSTANCE ?: synchronized(this) {
                val instance = Room.databaseBuilder(
                    context.applicationContext,
                    AppDatabase::class.java,
                    "german_grammar_db"
                )
                    .fallbackToDestructiveMigration()
                    .build()
                INSTANCE = instance
                instance
            }
        }
    }
}
