package com.germangrammar.app.ui.screens.level

import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.core.Spring
import androidx.compose.animation.core.spring
import androidx.compose.animation.core.tween
import androidx.compose.animation.fadeIn
import androidx.compose.animation.slideInVertically
import androidx.compose.foundation.background
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.itemsIndexed
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.ArrowBack
import androidx.compose.material.icons.filled.Close
import androidx.compose.material.icons.filled.Search
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.FilterChip
import androidx.compose.material3.FilterChipDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.material3.TextField
import androidx.compose.material3.TextFieldDefaults
import androidx.compose.material3.TopAppBar
import androidx.compose.material3.TopAppBarDefaults
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import com.germangrammar.app.ui.components.EmptyStateView
import com.germangrammar.app.ui.components.GrammarTopicCard
import kotlinx.coroutines.delay

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun LevelScreen(
    viewModel: LevelViewModel,
    onNavigateBack: () -> Unit,
    onNavigateToRule: (String) -> Unit
) {
    val uiState by viewModel.uiState.collectAsState()
    val levelColor = Color(uiState.level.color)
    var animationTriggered by remember { mutableStateOf(false) }

    LaunchedEffect(Unit) {
        delay(100)
        animationTriggered = true
    }

    Column(modifier = Modifier.fillMaxSize()) {
        TopAppBar(
            title = {
                Column {
                    Text(
                        text = "${uiState.level.displayName} – ${uiState.level.description}",
                        style = MaterialTheme.typography.titleLarge,
                        fontWeight = FontWeight.Bold
                    )
                    Text(
                        text = "${uiState.allRules.size} grammar topics",
                        style = MaterialTheme.typography.bodySmall,
                        color = MaterialTheme.colorScheme.onSurfaceVariant
                    )
                }
            },
            navigationIcon = {
                IconButton(onClick = onNavigateBack) {
                    Icon(Icons.AutoMirrored.Filled.ArrowBack, contentDescription = "Back")
                }
            },
            colors = TopAppBarDefaults.topAppBarColors(
                containerColor = levelColor.copy(alpha = 0.05f)
            )
        )

        // Search bar
        TextField(
            value = uiState.searchQuery,
            onValueChange = { viewModel.onSearchQueryChanged(it) },
            modifier = Modifier
                .fillMaxWidth()
                .padding(horizontal = 16.dp, vertical = 8.dp),
            placeholder = { Text("Search grammar topics...") },
            leadingIcon = { Icon(Icons.Filled.Search, contentDescription = "Search") },
            trailingIcon = {
                if (uiState.searchQuery.isNotEmpty()) {
                    IconButton(onClick = { viewModel.onSearchQueryChanged("") }) {
                        Icon(Icons.Filled.Close, contentDescription = "Clear")
                    }
                }
            },
            shape = RoundedCornerShape(16.dp),
            colors = TextFieldDefaults.colors(
                focusedIndicatorColor = Color.Transparent,
                unfocusedIndicatorColor = Color.Transparent,
                focusedContainerColor = MaterialTheme.colorScheme.surfaceVariant.copy(alpha = 0.5f),
                unfocusedContainerColor = MaterialTheme.colorScheme.surfaceVariant.copy(alpha = 0.5f)
            ),
            singleLine = true
        )

        // Category filter chips
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .horizontalScroll(rememberScrollState())
                .padding(horizontal = 16.dp, vertical = 4.dp),
            horizontalArrangement = Arrangement.spacedBy(8.dp)
        ) {
            uiState.categories.forEach { category ->
                FilterChip(
                    selected = uiState.selectedCategory == category,
                    onClick = { viewModel.onCategorySelected(category) },
                    label = { Text(category.displayName, style = MaterialTheme.typography.labelMedium) },
                    colors = FilterChipDefaults.filterChipColors(
                        selectedContainerColor = levelColor.copy(alpha = 0.2f),
                        selectedLabelColor = levelColor
                    )
                )
            }
        }

        Spacer(modifier = Modifier.height(4.dp))

        if (uiState.filteredRules.isEmpty()) {
            EmptyStateView(
                title = "No topics found",
                subtitle = "Try adjusting your search or filters"
            )
        } else {
            // Grammar topic list grouped by category
            LazyColumn(
                contentPadding = PaddingValues(horizontal = 16.dp, vertical = 8.dp),
                verticalArrangement = Arrangement.spacedBy(8.dp),
                modifier = Modifier.fillMaxSize()
            ) {
                val groupedRules = uiState.filteredRules.groupBy { it.category }
                var globalIndex = 0

                groupedRules.forEach { (category, rules) ->
                    item {
                        AnimatedVisibility(
                            visible = animationTriggered,
                            enter = fadeIn(tween(300, delayMillis = globalIndex * 50))
                        ) {
                            Row(
                                modifier = Modifier.padding(top = 12.dp, bottom = 4.dp),
                                verticalAlignment = androidx.compose.ui.Alignment.CenterVertically
                            ) {
                                Box(
                                    modifier = Modifier
                                        .width(4.dp)
                                        .height(20.dp)
                                        .background(levelColor, RoundedCornerShape(2.dp))
                                )
                                Spacer(modifier = Modifier.width(8.dp))
                                Text(
                                    text = category.displayName,
                                    style = MaterialTheme.typography.titleSmall,
                                    fontWeight = FontWeight.Bold,
                                    color = levelColor
                                )
                            }
                        }
                    }

                    itemsIndexed(rules) { index, rule ->
                        val currentGlobalIndex = globalIndex + index
                        AnimatedVisibility(
                            visible = animationTriggered,
                            enter = fadeIn(tween(400, delayMillis = currentGlobalIndex * 60)) +
                                slideInVertically(
                                    initialOffsetY = { 40 },
                                    animationSpec = spring(stiffness = Spring.StiffnessLow)
                                )
                        ) {
                            val progress = uiState.progressMap[rule.id]
                            GrammarTopicCard(
                                rule = rule,
                                isCompleted = progress?.isCompleted == true,
                                isBookmarked = progress?.isBookmarked == true,
                                completionPercent = if (progress != null && progress.exercisesTotal > 0)
                                    progress.exercisesCompleted.toFloat() / progress.exercisesTotal
                                else 0f,
                                onBookmarkToggle = { viewModel.toggleBookmark(rule.id) },
                                onClick = { onNavigateToRule(rule.id) }
                            )
                        }
                    }
                    globalIndex += rules.size
                }

                item { Spacer(modifier = Modifier.height(80.dp)) }
            }
        }
    }
}
