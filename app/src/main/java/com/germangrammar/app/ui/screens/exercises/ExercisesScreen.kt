package com.germangrammar.app.ui.screens.exercises

import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.animateColorAsState
import androidx.compose.animation.animateContentSize
import androidx.compose.animation.core.Spring
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.spring
import androidx.compose.animation.core.tween
import androidx.compose.animation.fadeIn
import androidx.compose.animation.scaleIn
import androidx.compose.animation.slideInVertically
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ExperimentalLayoutApi
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.ArrowBack
import androidx.compose.material.icons.filled.CheckCircle
import androidx.compose.material.icons.filled.Close
import androidx.compose.material.icons.filled.EmojiEvents
import androidx.compose.material.icons.filled.LocalFireDepartment
import androidx.compose.material.icons.filled.Refresh
import androidx.compose.material.icons.filled.Star
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.LinearProgressIndicator
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Text
import androidx.compose.material3.TopAppBar
import androidx.compose.material3.TopAppBarDefaults
import androidx.compose.runtime.Composable
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.germangrammar.app.data.model.Exercise
import com.germangrammar.app.data.model.ExerciseType
import com.germangrammar.app.ui.theme.CorrectGreen
import com.germangrammar.app.ui.theme.CorrectGreenLight
import com.germangrammar.app.ui.theme.WrongRed
import com.germangrammar.app.ui.theme.WrongRedLight
import nl.dionsegijn.konfetti.compose.KonfettiView
import nl.dionsegijn.konfetti.core.Party
import nl.dionsegijn.konfetti.core.Position
import nl.dionsegijn.konfetti.core.emitter.Emitter
import java.util.concurrent.TimeUnit

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun ExercisesScreen(
    viewModel: ExercisesViewModel,
    onNavigateBack: () -> Unit
) {
    val uiState by viewModel.uiState.collectAsState()
    val rule = uiState.rule ?: return
    val levelColor = Color(rule.level.color)

    Box(modifier = Modifier.fillMaxSize()) {
        Column(modifier = Modifier.fillMaxSize()) {
            // Top bar with progress
            TopAppBar(
                title = {
                    Column {
                        Text(
                            text = "Exercises",
                            style = MaterialTheme.typography.titleMedium,
                            fontWeight = FontWeight.Bold
                        )
                        Text(
                            text = rule.title,
                            style = MaterialTheme.typography.labelSmall,
                            color = MaterialTheme.colorScheme.onSurfaceVariant
                        )
                    }
                },
                navigationIcon = {
                    IconButton(onClick = onNavigateBack) {
                        Icon(Icons.AutoMirrored.Filled.ArrowBack, contentDescription = "Back")
                    }
                },
                actions = {
                    // Streak indicator
                    if (uiState.streak > 0) {
                        Row(
                            verticalAlignment = Alignment.CenterVertically,
                            modifier = Modifier.padding(end = 8.dp)
                        ) {
                            Icon(
                                Icons.Filled.LocalFireDepartment,
                                contentDescription = "Streak",
                                tint = Color(0xFFFF6F00),
                                modifier = Modifier.size(20.dp)
                            )
                            Text(
                                text = "${uiState.streak}",
                                style = MaterialTheme.typography.labelLarge,
                                fontWeight = FontWeight.Bold,
                                color = Color(0xFFFF6F00)
                            )
                        }
                    }
                },
                colors = TopAppBarDefaults.topAppBarColors(
                    containerColor = Color.Transparent
                )
            )

            if (uiState.showResult) {
                ResultScreen(
                    uiState = uiState,
                    levelColor = levelColor,
                    onRestart = { viewModel.restartExercises() },
                    onBack = onNavigateBack
                )
            } else {
                // Progress bar
                val progress = if (uiState.exercises.isNotEmpty())
                    (uiState.currentIndex + 1).toFloat() / uiState.exercises.size
                else 0f
                val animatedProgress by animateFloatAsState(
                    targetValue = progress,
                    animationSpec = tween(500),
                    label = "progress"
                )

                Column(modifier = Modifier.padding(horizontal = 16.dp)) {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween
                    ) {
                        Text(
                            text = "Question ${uiState.currentIndex + 1} of ${uiState.exercises.size}",
                            style = MaterialTheme.typography.labelMedium,
                            color = MaterialTheme.colorScheme.onSurfaceVariant
                        )
                        Text(
                            text = "Score: ${uiState.correctCount}/${uiState.currentIndex + if (uiState.isAnswered) 1 else 0}",
                            style = MaterialTheme.typography.labelMedium,
                            fontWeight = FontWeight.Bold,
                            color = levelColor
                        )
                    }
                    Spacer(modifier = Modifier.height(4.dp))
                    LinearProgressIndicator(
                        progress = animatedProgress,
                        modifier = Modifier
                            .fillMaxWidth()
                            .height(8.dp)
                            .clip(RoundedCornerShape(4.dp)),
                        color = levelColor,
                        trackColor = levelColor.copy(alpha = 0.15f),
                        strokeCap = StrokeCap.Round
                    )
                }

                Spacer(modifier = Modifier.height(16.dp))

                // Exercise content
                val currentExercise = uiState.exercises.getOrNull(uiState.currentIndex)
                if (currentExercise != null) {
                    ExerciseContent(
                        exercise = currentExercise,
                        uiState = uiState,
                        levelColor = levelColor,
                        onAnswer = { viewModel.setAnswer(it) },
                        onSubmit = { viewModel.submitAnswer() },
                        onNext = { viewModel.nextExercise() },
                        onAddDragItem = { viewModel.addDragItem(it) },
                        onRemoveDragItem = { viewModel.removeDragItem(it) },
                        onSelectLeftMatch = { viewModel.selectLeftItem(it) },
                        onSelectRightMatch = { viewModel.selectRightItem(it) }
                    )
                }
            }
        }

        // Confetti animation
        if (uiState.showConfetti) {
            KonfettiView(
                modifier = Modifier.fillMaxSize(),
                parties = listOf(
                    Party(
                        emitter = Emitter(duration = 2, TimeUnit.SECONDS).perSecond(50),
                        position = Position.Relative(0.5, 0.0)
                    )
                )
            )
        }
    }
}

@OptIn(ExperimentalLayoutApi::class)
@Composable
fun ExerciseContent(
    exercise: Exercise,
    uiState: ExercisesUiState,
    levelColor: Color,
    onAnswer: (String) -> Unit,
    onSubmit: () -> Unit,
    onNext: () -> Unit,
    onAddDragItem: (String) -> Unit,
    onRemoveDragItem: (Int) -> Unit,
    onSelectLeftMatch: (Int) -> Unit,
    onSelectRightMatch: (Int) -> Unit
) {
    LazyColumn(
        modifier = Modifier
            .fillMaxSize()
            .padding(horizontal = 16.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        // Exercise type badge
        item {
            Box(
                modifier = Modifier
                    .background(levelColor.copy(alpha = 0.1f), RoundedCornerShape(8.dp))
                    .padding(horizontal = 10.dp, vertical = 4.dp)
            ) {
                Text(
                    text = exercise.type.displayName,
                    style = MaterialTheme.typography.labelSmall,
                    color = levelColor,
                    fontWeight = FontWeight.Medium
                )
            }
        }

        // Question
        item {
            Text(
                text = exercise.question,
                style = MaterialTheme.typography.headlineSmall,
                fontWeight = FontWeight.Bold,
                lineHeight = 28.sp
            )
        }

        // Exercise type-specific UI
        item {
            when (exercise.type) {
                ExerciseType.MULTIPLE_CHOICE -> {
                    MultipleChoiceExercise(
                        options = exercise.options ?: emptyList(),
                        selectedAnswer = uiState.userAnswer,
                        correctAnswer = exercise.correctAnswer,
                        isAnswered = uiState.isAnswered,
                        levelColor = levelColor,
                        onSelect = onAnswer
                    )
                }
                ExerciseType.FILL_IN_BLANK, ExerciseType.TYPE_ANSWER -> {
                    TypeAnswerExercise(
                        answer = uiState.userAnswer,
                        correctAnswer = exercise.correctAnswer,
                        isAnswered = uiState.isAnswered,
                        isCorrect = uiState.isCorrect,
                        levelColor = levelColor,
                        onAnswerChange = onAnswer
                    )
                }
                ExerciseType.CORRECT_MISTAKE -> {
                    TypeAnswerExercise(
                        answer = uiState.userAnswer,
                        correctAnswer = exercise.correctAnswer,
                        isAnswered = uiState.isAnswered,
                        isCorrect = uiState.isCorrect,
                        levelColor = levelColor,
                        onAnswerChange = onAnswer,
                        placeholder = "Type the corrected sentence..."
                    )
                }
                ExerciseType.SENTENCE_BUILDING -> {
                    SentenceBuildingExercise(
                        availableItems = uiState.dragItems,
                        selectedItems = uiState.selectedDragItems,
                        isAnswered = uiState.isAnswered,
                        correctAnswer = exercise.correctAnswer,
                        levelColor = levelColor,
                        onAddItem = onAddDragItem,
                        onRemoveItem = onRemoveDragItem
                    )
                }
                ExerciseType.MATCH_TRANSLATION -> {
                    MatchTranslationExercise(
                        pairs = exercise.matchPairs ?: emptyList(),
                        matchedPairs = uiState.matchedPairs,
                        selectedLeftIndex = uiState.selectedLeftIndex,
                        selectedRightIndex = uiState.selectedRightIndex,
                        isAnswered = uiState.isAnswered,
                        levelColor = levelColor,
                        onSelectLeft = onSelectLeftMatch,
                        onSelectRight = onSelectRightMatch
                    )
                }
                ExerciseType.DRAG_AND_DROP -> {
                    SentenceBuildingExercise(
                        availableItems = uiState.dragItems,
                        selectedItems = uiState.selectedDragItems,
                        isAnswered = uiState.isAnswered,
                        correctAnswer = exercise.correctAnswer,
                        levelColor = levelColor,
                        onAddItem = onAddDragItem,
                        onRemoveItem = onRemoveDragItem
                    )
                }
                ExerciseType.LISTENING -> {
                    TypeAnswerExercise(
                        answer = uiState.userAnswer,
                        correctAnswer = exercise.correctAnswer,
                        isAnswered = uiState.isAnswered,
                        isCorrect = uiState.isCorrect,
                        levelColor = levelColor,
                        onAnswerChange = onAnswer,
                        placeholder = "Type what you hear..."
                    )
                }
            }
        }

        // Submit / Next button
        item {
            if (!uiState.isAnswered) {
                Button(
                    onClick = onSubmit,
                    modifier = Modifier
                        .fillMaxWidth()
                        .height(52.dp),
                    shape = RoundedCornerShape(14.dp),
                    enabled = uiState.userAnswer.isNotBlank() ||
                        exercise.type == ExerciseType.SENTENCE_BUILDING ||
                        exercise.type == ExerciseType.MATCH_TRANSLATION,
                    colors = ButtonDefaults.buttonColors(containerColor = levelColor)
                ) {
                    Text("Check Answer", fontWeight = FontWeight.Bold)
                }
            } else {
                // Feedback
                AnimatedVisibility(
                    visible = true,
                    enter = fadeIn() + slideInVertically(initialOffsetY = { 30 })
                ) {
                    Card(
                        shape = RoundedCornerShape(14.dp),
                        colors = CardDefaults.cardColors(
                            containerColor = if (uiState.isCorrect) CorrectGreenLight else WrongRedLight
                        )
                    ) {
                        Column(modifier = Modifier.padding(16.dp)) {
                            Row(verticalAlignment = Alignment.CenterVertically) {
                                Icon(
                                    imageVector = if (uiState.isCorrect) Icons.Filled.CheckCircle else Icons.Filled.Close,
                                    contentDescription = null,
                                    tint = if (uiState.isCorrect) CorrectGreen else WrongRed,
                                    modifier = Modifier.size(24.dp)
                                )
                                Spacer(modifier = Modifier.width(8.dp))
                                Text(
                                    text = if (uiState.isCorrect) "Correct!" else "Not quite!",
                                    style = MaterialTheme.typography.titleMedium,
                                    fontWeight = FontWeight.Bold,
                                    color = if (uiState.isCorrect) CorrectGreen else WrongRed
                                )
                            }
                            if (!uiState.isCorrect) {
                                Spacer(modifier = Modifier.height(4.dp))
                                Text(
                                    text = "Correct answer: ${exercise.correctAnswer}",
                                    style = MaterialTheme.typography.bodyMedium,
                                    fontWeight = FontWeight.SemiBold
                                )
                            }
                            Spacer(modifier = Modifier.height(4.dp))
                            Text(
                                text = exercise.explanation,
                                style = MaterialTheme.typography.bodySmall,
                                color = MaterialTheme.colorScheme.onSurfaceVariant
                            )
                        }
                    }
                }

                Spacer(modifier = Modifier.height(8.dp))

                Button(
                    onClick = onNext,
                    modifier = Modifier
                        .fillMaxWidth()
                        .height(52.dp),
                    shape = RoundedCornerShape(14.dp),
                    colors = ButtonDefaults.buttonColors(containerColor = levelColor)
                ) {
                    Text(
                        text = if (uiState.currentIndex < uiState.exercises.size - 1) "Next Question" else "See Results",
                        fontWeight = FontWeight.Bold
                    )
                }
            }
        }

        item { Spacer(modifier = Modifier.height(80.dp)) }
    }
}

@Composable
fun MultipleChoiceExercise(
    options: List<String>,
    selectedAnswer: String,
    correctAnswer: String,
    isAnswered: Boolean,
    levelColor: Color,
    onSelect: (String) -> Unit
) {
    Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
        options.forEach { option ->
            val isSelected = option == selectedAnswer
            val bgColor by animateColorAsState(
                targetValue = when {
                    isAnswered && option == correctAnswer -> CorrectGreenLight
                    isAnswered && isSelected && option != correctAnswer -> WrongRedLight
                    isSelected -> levelColor.copy(alpha = 0.12f)
                    else -> MaterialTheme.colorScheme.surface
                },
                animationSpec = tween(300),
                label = "bgColor"
            )
            val borderColor by animateColorAsState(
                targetValue = when {
                    isAnswered && option == correctAnswer -> CorrectGreen
                    isAnswered && isSelected && option != correctAnswer -> WrongRed
                    isSelected -> levelColor
                    else -> MaterialTheme.colorScheme.outlineVariant
                },
                animationSpec = tween(300),
                label = "borderColor"
            )

            Card(
                modifier = Modifier
                    .fillMaxWidth()
                    .clickable(enabled = !isAnswered) { onSelect(option) }
                    .animateContentSize(),
                shape = RoundedCornerShape(14.dp),
                colors = CardDefaults.cardColors(containerColor = bgColor),
                border = androidx.compose.foundation.BorderStroke(
                    width = if (isSelected || (isAnswered && option == correctAnswer)) 2.dp else 1.dp,
                    color = borderColor
                )
            ) {
                Row(
                    modifier = Modifier.padding(16.dp),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Box(
                        modifier = Modifier
                            .size(24.dp)
                            .border(2.dp, borderColor, CircleShape)
                            .then(
                                if (isSelected) Modifier.background(borderColor, CircleShape) else Modifier
                            ),
                        contentAlignment = Alignment.Center
                    ) {
                        if (isSelected) {
                            Box(
                                modifier = Modifier
                                    .size(10.dp)
                                    .background(Color.White, CircleShape)
                            )
                        }
                    }
                    Spacer(modifier = Modifier.width(12.dp))
                    Text(
                        text = option,
                        style = MaterialTheme.typography.bodyLarge,
                        fontWeight = if (isSelected) FontWeight.SemiBold else FontWeight.Normal
                    )
                    Spacer(modifier = Modifier.weight(1f))
                    if (isAnswered) {
                        if (option == correctAnswer) {
                            Icon(Icons.Filled.CheckCircle, null, tint = CorrectGreen, modifier = Modifier.size(20.dp))
                        } else if (isSelected) {
                            Icon(Icons.Filled.Close, null, tint = WrongRed, modifier = Modifier.size(20.dp))
                        }
                    }
                }
            }
        }
    }
}

@Composable
fun TypeAnswerExercise(
    answer: String,
    correctAnswer: String,
    isAnswered: Boolean,
    isCorrect: Boolean,
    levelColor: Color,
    onAnswerChange: (String) -> Unit,
    placeholder: String = "Type your answer..."
) {
    OutlinedTextField(
        value = answer,
        onValueChange = onAnswerChange,
        modifier = Modifier.fillMaxWidth(),
        placeholder = { Text(placeholder) },
        enabled = !isAnswered,
        shape = RoundedCornerShape(14.dp),
        singleLine = true,
        isError = isAnswered && !isCorrect
    )
}

@OptIn(ExperimentalLayoutApi::class)
@Composable
fun SentenceBuildingExercise(
    availableItems: List<String>,
    selectedItems: List<String>,
    isAnswered: Boolean,
    correctAnswer: String,
    levelColor: Color,
    onAddItem: (String) -> Unit,
    onRemoveItem: (Int) -> Unit
) {
    Column(verticalArrangement = Arrangement.spacedBy(12.dp)) {
        // Built sentence area
        Card(
            modifier = Modifier
                .fillMaxWidth()
                .height(80.dp),
            shape = RoundedCornerShape(14.dp),
            colors = CardDefaults.cardColors(
                containerColor = MaterialTheme.colorScheme.surfaceVariant.copy(alpha = 0.3f)
            ),
            border = androidx.compose.foundation.BorderStroke(
                1.dp,
                if (isAnswered && selectedItems.joinToString(" ") == correctAnswer)
                    CorrectGreen
                else if (isAnswered)
                    WrongRed
                else
                    MaterialTheme.colorScheme.outlineVariant
            )
        ) {
            FlowRow(
                modifier = Modifier.padding(12.dp),
                horizontalArrangement = Arrangement.spacedBy(6.dp),
                verticalArrangement = Arrangement.spacedBy(6.dp)
            ) {
                selectedItems.forEachIndexed { index, item ->
                    Box(
                        modifier = Modifier
                            .background(levelColor.copy(alpha = 0.15f), RoundedCornerShape(8.dp))
                            .clickable(enabled = !isAnswered) { onRemoveItem(index) }
                            .padding(horizontal = 10.dp, vertical = 6.dp)
                    ) {
                        Text(
                            text = item,
                            style = MaterialTheme.typography.bodyMedium,
                            fontWeight = FontWeight.Medium
                        )
                    }
                }
            }
        }

        // Available word chips
        FlowRow(
            horizontalArrangement = Arrangement.spacedBy(8.dp),
            verticalArrangement = Arrangement.spacedBy(8.dp)
        ) {
            availableItems.forEach { item ->
                OutlinedButton(
                    onClick = { onAddItem(item) },
                    enabled = !isAnswered,
                    shape = RoundedCornerShape(10.dp)
                ) {
                    Text(item)
                }
            }
        }
    }
}

@Composable
fun MatchTranslationExercise(
    pairs: List<Pair<String, String>>,
    matchedPairs: Set<Int>,
    selectedLeftIndex: Int,
    selectedRightIndex: Int,
    isAnswered: Boolean,
    levelColor: Color,
    onSelectLeft: (Int) -> Unit,
    onSelectRight: (Int) -> Unit
) {
    if (pairs.isEmpty()) return

    Row(
        modifier = Modifier.fillMaxWidth(),
        horizontalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        // Left column (German)
        Column(
            modifier = Modifier.weight(1f),
            verticalArrangement = Arrangement.spacedBy(8.dp)
        ) {
            pairs.forEachIndexed { index, pair ->
                val isMatched = index in matchedPairs
                val isSelected = index == selectedLeftIndex
                Card(
                    modifier = Modifier
                        .fillMaxWidth()
                        .clickable(enabled = !isAnswered && !isMatched) { onSelectLeft(index) },
                    shape = RoundedCornerShape(10.dp),
                    colors = CardDefaults.cardColors(
                        containerColor = when {
                            isMatched -> CorrectGreenLight
                            isSelected -> levelColor.copy(alpha = 0.15f)
                            else -> MaterialTheme.colorScheme.surface
                        }
                    ),
                    border = if (isSelected) androidx.compose.foundation.BorderStroke(2.dp, levelColor) else null
                ) {
                    Text(
                        text = pair.first,
                        modifier = Modifier.padding(12.dp),
                        style = MaterialTheme.typography.bodyMedium,
                        fontWeight = FontWeight.Medium
                    )
                }
            }
        }
        // Right column (English)
        Column(
            modifier = Modifier.weight(1f),
            verticalArrangement = Arrangement.spacedBy(8.dp)
        ) {
            pairs.forEachIndexed { index, pair ->
                val isMatched = index in matchedPairs
                val isSelected = index == selectedRightIndex
                Card(
                    modifier = Modifier
                        .fillMaxWidth()
                        .clickable(enabled = !isAnswered && !isMatched) { onSelectRight(index) },
                    shape = RoundedCornerShape(10.dp),
                    colors = CardDefaults.cardColors(
                        containerColor = when {
                            isMatched -> CorrectGreenLight
                            isSelected -> levelColor.copy(alpha = 0.15f)
                            else -> MaterialTheme.colorScheme.surfaceVariant.copy(alpha = 0.5f)
                        }
                    ),
                    border = if (isSelected) androidx.compose.foundation.BorderStroke(2.dp, levelColor) else null
                ) {
                    Text(
                        text = pair.second,
                        modifier = Modifier.padding(12.dp),
                        style = MaterialTheme.typography.bodyMedium
                    )
                }
            }
        }
    }
}

@Composable
fun ResultScreen(
    uiState: ExercisesUiState,
    levelColor: Color,
    onRestart: () -> Unit,
    onBack: () -> Unit
) {
    val result = uiState.result ?: return
    val percentage = (result.accuracy * 100).toInt()

    LazyColumn(
        modifier = Modifier
            .fillMaxSize()
            .padding(24.dp),
        horizontalAlignment = Alignment.CenterHorizontally,
        verticalArrangement = Arrangement.spacedBy(16.dp)
    ) {
        item {
            AnimatedVisibility(
                visible = true,
                enter = scaleIn(spring(dampingRatio = Spring.DampingRatioMediumBouncy)) + fadeIn()
            ) {
                Column(horizontalAlignment = Alignment.CenterHorizontally) {
                    Icon(
                        imageVector = if (percentage >= 80) Icons.Filled.EmojiEvents else Icons.Filled.Star,
                        contentDescription = null,
                        tint = if (percentage >= 80) Color(0xFFFFD700) else levelColor,
                        modifier = Modifier.size(80.dp)
                    )
                    Spacer(modifier = Modifier.height(16.dp))
                    Text(
                        text = when {
                            percentage >= 90 -> "Excellent!"
                            percentage >= 80 -> "Great Job!"
                            percentage >= 60 -> "Good Effort!"
                            else -> "Keep Practicing!"
                        },
                        style = MaterialTheme.typography.displaySmall,
                        fontWeight = FontWeight.Bold
                    )
                }
            }
        }

        item {
            // Score circle
            Box(
                modifier = Modifier
                    .size(120.dp)
                    .background(levelColor.copy(alpha = 0.1f), CircleShape),
                contentAlignment = Alignment.Center
            ) {
                Column(horizontalAlignment = Alignment.CenterHorizontally) {
                    Text(
                        text = "$percentage%",
                        style = MaterialTheme.typography.displayMedium,
                        fontWeight = FontWeight.Bold,
                        color = levelColor
                    )
                    Text(
                        text = "Accuracy",
                        style = MaterialTheme.typography.labelSmall,
                        color = MaterialTheme.colorScheme.onSurfaceVariant
                    )
                }
            }
        }

        // Stats
        item {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceEvenly
            ) {
                StatItem("Correct", "${result.correctAnswers}", CorrectGreen)
                StatItem("Wrong", "${result.wrongAnswers}", WrongRed)
                StatItem("Best Streak", "${uiState.bestStreak}", Color(0xFFFF6F00))
                StatItem("Time", "${result.timeSpent / 1000}s", levelColor)
            }
        }

        // Strengths & Weaknesses
        if (result.strengths.isNotEmpty() || result.weaknesses.isNotEmpty()) {
            item {
                Card(
                    shape = RoundedCornerShape(16.dp),
                    colors = CardDefaults.cardColors(
                        containerColor = MaterialTheme.colorScheme.surfaceVariant.copy(alpha = 0.3f)
                    )
                ) {
                    Column(modifier = Modifier.padding(16.dp)) {
                        if (result.strengths.isNotEmpty()) {
                            Text(
                                text = "Strengths",
                                style = MaterialTheme.typography.titleSmall,
                                fontWeight = FontWeight.Bold,
                                color = CorrectGreen
                            )
                            result.strengths.forEach { strength ->
                                Text(
                                    text = "✓ $strength",
                                    style = MaterialTheme.typography.bodySmall,
                                    modifier = Modifier.padding(vertical = 2.dp)
                                )
                            }
                        }
                        if (result.weaknesses.isNotEmpty()) {
                            Spacer(modifier = Modifier.height(8.dp))
                            Text(
                                text = "Areas to Improve",
                                style = MaterialTheme.typography.titleSmall,
                                fontWeight = FontWeight.Bold,
                                color = WrongRed
                            )
                            result.weaknesses.forEach { weakness ->
                                Text(
                                    text = "→ $weakness",
                                    style = MaterialTheme.typography.bodySmall,
                                    modifier = Modifier.padding(vertical = 2.dp)
                                )
                            }
                        }
                    }
                }
            }
        }

        // Action buttons
        item {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(12.dp)
            ) {
                OutlinedButton(
                    onClick = onBack,
                    modifier = Modifier
                        .weight(1f)
                        .height(50.dp),
                    shape = RoundedCornerShape(14.dp)
                ) {
                    Text("Back to Rule")
                }
                Button(
                    onClick = onRestart,
                    modifier = Modifier
                        .weight(1f)
                        .height(50.dp),
                    shape = RoundedCornerShape(14.dp),
                    colors = ButtonDefaults.buttonColors(containerColor = levelColor)
                ) {
                    Icon(Icons.Filled.Refresh, contentDescription = null, modifier = Modifier.size(18.dp))
                    Spacer(modifier = Modifier.width(4.dp))
                    Text("Try Again")
                }
            }
        }

        item { Spacer(modifier = Modifier.height(40.dp)) }
    }
}

@Composable
fun StatItem(label: String, value: String, color: Color) {
    Column(horizontalAlignment = Alignment.CenterHorizontally) {
        Text(
            text = value,
            style = MaterialTheme.typography.titleLarge,
            fontWeight = FontWeight.Bold,
            color = color
        )
        Text(
            text = label,
            style = MaterialTheme.typography.labelSmall,
            color = MaterialTheme.colorScheme.onSurfaceVariant
        )
    }
}
