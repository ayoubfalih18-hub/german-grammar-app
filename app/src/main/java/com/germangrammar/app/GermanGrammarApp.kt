package com.germangrammar.app

import android.app.Application
import com.germangrammar.app.data.local.AppDatabase
import com.germangrammar.app.data.repository.GrammarRepository

class GermanGrammarApp : Application() {
    val database by lazy { AppDatabase.getInstance(this) }
    val repository by lazy { GrammarRepository(database.progressDao()) }
}
