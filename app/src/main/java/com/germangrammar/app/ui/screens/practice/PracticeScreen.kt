package com.germangrammar.app.ui.screens.practice

import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.core.tween
import androidx.compose.animation.fadeIn
import androidx.compose.animation.slideInVertically
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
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
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Bookmark
import androidx.compose.material.icons.filled.History
import androidx.compose.material.icons.filled.PlayArrow
import androidx.compose.material.icons.filled.Refresh
import androidx.compose.material.icons.filled.Shuffle
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import com.germangrammar.app.data.model.CefrLevel
import com.germangrammar.app.data.repository.GrammarContentProvider
import com.germangrammar.app.data.repository.GrammarRepository
import com.germangrammar.app.ui.components.EmptyStateView
import com.germangrammar.app.ui.components.GrammarTopicCard
import kotlinx.coroutines.delay
import kotlinx.coroutines.flow.firstOrNull

@Composable
fun PracticeScreen(
    repository: GrammarRepository,
    onNavigateToExercises: (String) -> Unit,
    onNavigateToRule: (String) -> Unit
) {
    var dueReviews by remember { mutableStateOf<List<String>>(emptyList()) }
    var bookmarkedRules by remember { mutableStateOf<List<String>>(emptyList()) }
    var animationTriggered by remember { mutableStateOf(false) }

    LaunchedEffect(Unit) {
        dueReviews = repository.getDueReviews().firstOrNull()?.map { it.ruleId } ?: emptyList()
        bookmarkedRules = repository.getBookmarkedRules().firstOrNull()?.map { it.ruleId } ?: emptyList()
        delay(100)
        animationTriggered = true
    }

    LazyColumn(
        modifier = Modifier.fillMaxSize(),
        contentPadding = PaddingValues(20.dp),
        verticalArrangement = Arrangement.spacedBy(16.dp)
    ) {
        item {
            AnimatedVisibility(
                visible = animationTriggered,
                enter = fadeIn(tween(500)) + slideInVertically(initialOffsetY = { -30 })
            ) {
                Column {
                    Text(
                        text = "Practice",
                        style = MaterialTheme.typography.displaySmall,
                        fontWeight = FontWeight.Bold
                    )
                    Spacer(modifier = Modifier.height(4.dp))
                    Text(
                        text = "Keep your skills sharp",
                        style = MaterialTheme.typography.bodyLarge,
                        color = MaterialTheme.colorScheme.onSurfaceVariant
                    )
                }
            }
        }

        // Quick practice buttons
        item {
            AnimatedVisibility(
                visible = animationTriggered,
                enter = fadeIn(tween(600, delayMillis = 100))
            ) {
                Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                    PracticeOptionCard(
                        title = "Random Practice",
                        subtitle = "Practice random exercises from all levels",
                        icon = Icons.Filled.Shuffle,
                        color = MaterialTheme.colorScheme.primary,
                        onClick = {
                            val randomRule = GrammarContentProvider.getAllRules().random()
                            onNavigateToExercises(randomRule.id)
                        }
                    )
                    PracticeOptionCard(
                        title = "Spaced Repetition Review",
                        subtitle = "${dueReviews.size} rules due for review",
                        icon = Icons.Filled.Refresh,
                        color = Color(0xFFFF9800),
                        onClick = {
                            if (dueReviews.isNotEmpty()) {
                                onNavigateToExercises(dueReviews.first())
                            }
                        }
                    )
                    PracticeOptionCard(
                        title = "Bookmarked Rules",
                        subtitle = "${bookmarkedRules.size} bookmarked",
                        icon = Icons.Filled.Bookmark,
                        color = Color(0xFFE91E63),
                        onClick = {
                            if (bookmarkedRules.isNotEmpty()) {
                                onNavigateToRule(bookmarkedRules.first())
                            }
                        }
                    )
                }
            }
        }

        // Practice by level
        item {
            Text(
                text = "Practice by Level",
                style = MaterialTheme.typography.titleMedium,
                fontWeight = FontWeight.Bold
            )
        }

        items(CefrLevel.entries) { level ->
            val levelColor = Color(level.color)
            Card(
                modifier = Modifier
                    .fillMaxWidth()
                    .clickable {
                        val rules = GrammarContentProvider.getRulesByLevel(level)
                        if (rules.isNotEmpty()) {
                            onNavigateToExercises(rules.random().id)
                        }
                    },
                shape = RoundedCornerShape(14.dp),
                colors = CardDefaults.cardColors(
                    containerColor = levelColor.copy(alpha = 0.08f)
                )
            ) {
                Row(
                    modifier = Modifier.padding(16.dp),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Box(
                        modifier = Modifier
                            .size(48.dp)
                            .background(levelColor, RoundedCornerShape(12.dp)),
                        contentAlignment = Alignment.Center
                    ) {
                        Text(
                            text = level.displayName,
                            style = MaterialTheme.typography.titleMedium,
                            color = Color.White,
                            fontWeight = FontWeight.Bold
                        )
                    }
                    Spacer(modifier = Modifier.width(12.dp))
                    Column(modifier = Modifier.weight(1f)) {
                        Text(
                            text = level.description,
                            style = MaterialTheme.typography.titleSmall,
                            fontWeight = FontWeight.SemiBold
                        )
                        Text(
                            text = "${GrammarContentProvider.getRulesByLevel(level).size} topics",
                            style = MaterialTheme.typography.bodySmall,
                            color = MaterialTheme.colorScheme.onSurfaceVariant
                        )
                    }
                    Icon(
                        Icons.Filled.PlayArrow,
                        contentDescription = "Start",
                        tint = levelColor
                    )
                }
            }
        }

        item { Spacer(modifier = Modifier.height(80.dp)) }
    }
}

@Composable
fun PracticeOptionCard(
    title: String,
    subtitle: String,
    icon: ImageVector,
    color: Color,
    onClick: () -> Unit
) {
    Card(
        modifier = Modifier
            .fillMaxWidth()
            .clickable(onClick = onClick),
        shape = RoundedCornerShape(16.dp),
        colors = CardDefaults.cardColors(
            containerColor = color.copy(alpha = 0.08f)
        )
    ) {
        Row(
            modifier = Modifier.padding(16.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            Icon(
                imageVector = icon,
                contentDescription = null,
                tint = color,
                modifier = Modifier.size(32.dp)
            )
            Spacer(modifier = Modifier.width(12.dp))
            Column(modifier = Modifier.weight(1f)) {
                Text(
                    text = title,
                    style = MaterialTheme.typography.titleSmall,
                    fontWeight = FontWeight.SemiBold
                )
                Text(
                    text = subtitle,
                    style = MaterialTheme.typography.bodySmall,
                    color = MaterialTheme.colorScheme.onSurfaceVariant
                )
            }
            Icon(
                Icons.Filled.PlayArrow,
                contentDescription = "Start",
                tint = color,
                modifier = Modifier.size(24.dp)
            )
        }
    }
}
