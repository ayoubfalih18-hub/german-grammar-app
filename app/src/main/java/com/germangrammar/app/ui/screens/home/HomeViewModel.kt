package com.germangrammar.app.ui.screens.home

import androidx.lifecycle.ViewModel
import androidx.lifecycle.ViewModelProvider
import androidx.lifecycle.viewModelScope
import com.germangrammar.app.data.local.entity.DailyGoalEntity
import com.germangrammar.app.data.model.CefrLevel
import com.germangrammar.app.data.model.LevelProgress
import com.germangrammar.app.data.repository.GrammarRepository
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.launch

data class HomeUiState(
    val levelProgress: Map<CefrLevel, LevelProgress> = emptyMap(),
    val dailyGoal: DailyGoalEntity? = null,
    val streakDays: Int = 0,
    val recommendedRuleIds: List<String> = emptyList(),
    val recentRuleIds: List<String> = emptyList(),
    val isLoading: Boolean = true
)

class HomeViewModel(private val repository: GrammarRepository) : ViewModel() {
    private val _uiState = MutableStateFlow(HomeUiState())
    val uiState: StateFlow<HomeUiState> = _uiState.asStateFlow()

    init {
        loadData()
    }

    private fun loadData() {
        viewModelScope.launch {
            // Load level progress
            val progressMap = mutableMapOf<CefrLevel, LevelProgress>()
            CefrLevel.entries.forEach { level ->
                progressMap[level] = repository.getLevelProgress(level)
            }

            val dailyGoal = repository.getDailyGoal()
            val streak = repository.getStreakDays()

            _uiState.value = _uiState.value.copy(
                levelProgress = progressMap,
                dailyGoal = dailyGoal,
                streakDays = streak,
                isLoading = false
            )
        }

        viewModelScope.launch {
            repository.getRecommendedRules().collect { recommended ->
                _uiState.value = _uiState.value.copy(recommendedRuleIds = recommended)
            }
        }

        viewModelScope.launch {
            repository.getAllProgress().collect { progressList ->
                val recent = progressList
                    .filter { it.lastPracticed > 0 }
                    .sortedByDescending { it.lastPracticed }
                    .take(3)
                    .map { it.ruleId }
                _uiState.value = _uiState.value.copy(recentRuleIds = recent)
            }
        }
    }

    fun refresh() {
        _uiState.value = _uiState.value.copy(isLoading = true)
        loadData()
    }

    class Factory(private val repository: GrammarRepository) : ViewModelProvider.Factory {
        @Suppress("UNCHECKED_CAST")
        override fun <T : ViewModel> create(modelClass: Class<T>): T {
            return HomeViewModel(repository) as T
        }
    }
}
