package com.germangrammar.app.ui.screens.level

import androidx.lifecycle.ViewModel
import androidx.lifecycle.ViewModelProvider
import androidx.lifecycle.viewModelScope
import com.germangrammar.app.data.local.entity.UserProgressEntity
import com.germangrammar.app.data.model.CefrLevel
import com.germangrammar.app.data.model.GrammarCategory
import com.germangrammar.app.data.model.GrammarRule
import com.germangrammar.app.data.repository.GrammarRepository
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.launch

data class LevelUiState(
    val level: CefrLevel = CefrLevel.A1,
    val allRules: List<GrammarRule> = emptyList(),
    val filteredRules: List<GrammarRule> = emptyList(),
    val categories: List<GrammarCategory> = emptyList(),
    val selectedCategory: GrammarCategory? = null,
    val searchQuery: String = "",
    val progressMap: Map<String, UserProgressEntity> = emptyMap(),
    val isLoading: Boolean = true
)

class LevelViewModel(
    private val repository: GrammarRepository,
    private val levelId: String
) : ViewModel() {

    private val _uiState = MutableStateFlow(LevelUiState())
    val uiState: StateFlow<LevelUiState> = _uiState.asStateFlow()

    init {
        loadLevel()
    }

    private fun loadLevel() {
        val level = CefrLevel.entries.find { it.name == levelId } ?: CefrLevel.A1
        val rules = repository.getRulesByLevel(level).sortedBy { it.orderIndex }
        val categories = rules.map { it.category }.distinct()

        _uiState.value = LevelUiState(
            level = level,
            allRules = rules,
            filteredRules = rules,
            categories = categories,
            isLoading = false
        )

        viewModelScope.launch {
            repository.getProgressByLevel(level).collect { progressList ->
                val map = progressList.associateBy { it.ruleId }
                _uiState.value = _uiState.value.copy(progressMap = map)
            }
        }
    }

    fun onSearchQueryChanged(query: String) {
        _uiState.value = _uiState.value.copy(searchQuery = query)
        applyFilters()
    }

    fun onCategorySelected(category: GrammarCategory?) {
        _uiState.value = _uiState.value.copy(
            selectedCategory = if (_uiState.value.selectedCategory == category) null else category
        )
        applyFilters()
    }

    fun toggleBookmark(ruleId: String) {
        viewModelScope.launch {
            repository.toggleBookmark(ruleId, _uiState.value.level)
        }
    }

    private fun applyFilters() {
        val state = _uiState.value
        var rules = state.allRules

        if (state.searchQuery.isNotBlank()) {
            rules = rules.filter {
                it.title.contains(state.searchQuery, ignoreCase = true) ||
                it.titleDe.contains(state.searchQuery, ignoreCase = true) ||
                it.shortSummary.contains(state.searchQuery, ignoreCase = true)
            }
        }

        if (state.selectedCategory != null) {
            rules = rules.filter { it.category == state.selectedCategory }
        }

        _uiState.value = state.copy(filteredRules = rules)
    }

    class Factory(
        private val repository: GrammarRepository,
        private val levelId: String
    ) : ViewModelProvider.Factory {
        @Suppress("UNCHECKED_CAST")
        override fun <T : ViewModel> create(modelClass: Class<T>): T {
            return LevelViewModel(repository, levelId) as T
        }
    }
}
