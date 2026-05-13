package com.germangrammar.app.ui.screens.detail

import androidx.lifecycle.ViewModel
import androidx.lifecycle.ViewModelProvider
import androidx.lifecycle.viewModelScope
import com.germangrammar.app.data.local.entity.UserProgressEntity
import com.germangrammar.app.data.model.GrammarRule
import com.germangrammar.app.data.repository.GrammarRepository
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.launch

data class DetailUiState(
    val rule: GrammarRule? = null,
    val progress: UserProgressEntity? = null,
    val isAudioPlaying: Boolean = false,
    val audioSpeed: Float = 1f,
    val audioProgress: Float = 0f,
    val selectedTab: Int = 0, // 0 = Explanation, 1 = Exercises
    val isLoading: Boolean = true
)

class DetailViewModel(
    private val repository: GrammarRepository,
    private val ruleId: String
) : ViewModel() {

    private val _uiState = MutableStateFlow(DetailUiState())
    val uiState: StateFlow<DetailUiState> = _uiState.asStateFlow()

    init {
        loadRule()
    }

    private fun loadRule() {
        val rule = repository.getRuleById(ruleId)
        _uiState.value = _uiState.value.copy(rule = rule, isLoading = false)

        if (rule != null) {
            viewModelScope.launch {
                repository.getProgressFlow(ruleId).collect { progress ->
                    _uiState.value = _uiState.value.copy(progress = progress)
                }
            }
        }
    }

    fun selectTab(index: Int) {
        _uiState.value = _uiState.value.copy(selectedTab = index)
    }

    fun toggleAudioPlayback() {
        _uiState.value = _uiState.value.copy(isAudioPlaying = !_uiState.value.isAudioPlaying)
    }

    fun setAudioSpeed(speed: Float) {
        _uiState.value = _uiState.value.copy(audioSpeed = speed)
    }

    fun seekAudio(position: Float) {
        _uiState.value = _uiState.value.copy(audioProgress = position)
    }

    fun markExplanationRead() {
        val rule = _uiState.value.rule ?: return
        viewModelScope.launch {
            repository.markExplanationRead(ruleId, rule.level)
        }
    }

    fun toggleBookmark() {
        val rule = _uiState.value.rule ?: return
        viewModelScope.launch {
            repository.toggleBookmark(ruleId, rule.level)
        }
    }

    class Factory(
        private val repository: GrammarRepository,
        private val ruleId: String
    ) : ViewModelProvider.Factory {
        @Suppress("UNCHECKED_CAST")
        override fun <T : ViewModel> create(modelClass: Class<T>): T {
            return DetailViewModel(repository, ruleId) as T
        }
    }
}
