package com.germangrammar.app

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.core.Spring
import androidx.compose.animation.core.spring
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.animation.slideInVertically
import androidx.compose.animation.slideOutVertically
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.NavigationBar
import androidx.compose.material3.NavigationBarItem
import androidx.compose.material3.NavigationBarItemDefaults
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.remember
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.lifecycle.viewmodel.compose.viewModel
import androidx.navigation.NavHostController
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.compose.currentBackStackEntryAsState
import androidx.navigation.compose.rememberNavController
import com.germangrammar.app.data.model.CefrLevel
import com.germangrammar.app.data.repository.GrammarRepository
import com.germangrammar.app.ui.navigation.Screen
import com.germangrammar.app.ui.navigation.bottomNavItems
import com.germangrammar.app.ui.screens.audio.AudioScreen
import com.germangrammar.app.ui.screens.detail.DetailScreen
import com.germangrammar.app.ui.screens.detail.DetailViewModel
import com.germangrammar.app.ui.screens.exercises.ExercisesScreen
import com.germangrammar.app.ui.screens.exercises.ExercisesViewModel
import com.germangrammar.app.ui.screens.home.HomeScreen
import com.germangrammar.app.ui.screens.home.HomeViewModel
import com.germangrammar.app.ui.screens.level.LevelScreen
import com.germangrammar.app.ui.screens.level.LevelViewModel
import com.germangrammar.app.ui.screens.practice.PracticeScreen
import com.germangrammar.app.ui.screens.profile.ProfileScreen
import com.germangrammar.app.ui.screens.progress.ProgressScreen
import com.germangrammar.app.ui.theme.GermanGrammarTheme

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()

        setContent {
            GermanGrammarTheme(dynamicColor = false) {
                Surface(
                    modifier = Modifier.fillMaxSize(),
                    color = MaterialTheme.colorScheme.background
                ) {
                    val app = application as GermanGrammarApp
                    MainApp(repository = app.repository)
                }
            }
        }
    }
}

@Composable
fun MainApp(repository: GrammarRepository) {
    val navController = rememberNavController()
    val navBackStackEntry by navController.currentBackStackEntryAsState()
    val currentRoute = navBackStackEntry?.destination?.route

    // Determine if bottom nav should be visible
    val showBottomNav = currentRoute in bottomNavItems.map { it.route }

    Scaffold(
        bottomBar = {
            AnimatedVisibility(
                visible = showBottomNav,
                enter = slideInVertically(initialOffsetY = { it }) + fadeIn(),
                exit = slideOutVertically(targetOffsetY = { it }) + fadeOut()
            ) {
                NavigationBar(
                    containerColor = MaterialTheme.colorScheme.surface,
                    tonalElevation = 0.dp
                ) {
                    bottomNavItems.forEach { item ->
                        val isSelected = currentRoute == item.route
                        NavigationBarItem(
                            selected = isSelected,
                            onClick = {
                                if (currentRoute != item.route) {
                                    navController.navigate(item.route) {
                                        popUpTo(Screen.Home.route) { saveState = true }
                                        launchSingleTop = true
                                        restoreState = true
                                    }
                                }
                            },
                            icon = {
                                Icon(
                                    imageVector = if (isSelected) item.selectedIcon else item.unselectedIcon,
                                    contentDescription = item.label
                                )
                            },
                            label = {
                                Text(
                                    text = item.label,
                                    fontWeight = if (isSelected) FontWeight.SemiBold else FontWeight.Normal,
                                    style = MaterialTheme.typography.labelSmall
                                )
                            },
                            colors = NavigationBarItemDefaults.colors(
                                selectedIconColor = MaterialTheme.colorScheme.primary,
                                selectedTextColor = MaterialTheme.colorScheme.primary,
                                indicatorColor = MaterialTheme.colorScheme.primaryContainer
                            )
                        )
                    }
                }
            }
        }
    ) { paddingValues ->
        AppNavHost(
            navController = navController,
            repository = repository,
            modifier = Modifier.padding(paddingValues)
        )
    }
}

@Composable
fun AppNavHost(
    navController: NavHostController,
    repository: GrammarRepository,
    modifier: Modifier = Modifier
) {
    NavHost(
        navController = navController,
        startDestination = Screen.Home.route,
        modifier = modifier
    ) {
        composable(Screen.Home.route) {
            val homeViewModel: HomeViewModel = viewModel(
                factory = HomeViewModel.Factory(repository)
            )
            HomeScreen(
                viewModel = homeViewModel,
                onNavigateToLevel = { level ->
                    navController.navigate(Screen.Level.createRoute(level.name))
                },
                onNavigateToRule = { ruleId ->
                    navController.navigate(Screen.GrammarDetail.createRoute(ruleId))
                },
                onNavigateToPractice = {
                    navController.navigate(Screen.Practice.route)
                }
            )
        }

        composable(Screen.Level.route) { backStackEntry ->
            val levelId = backStackEntry.arguments?.getString("levelId") ?: CefrLevel.A1.name
            val levelViewModel: LevelViewModel = viewModel(
                factory = LevelViewModel.Factory(repository, levelId)
            )
            LevelScreen(
                viewModel = levelViewModel,
                onNavigateBack = { navController.popBackStack() },
                onNavigateToRule = { ruleId ->
                    navController.navigate(Screen.GrammarDetail.createRoute(ruleId))
                }
            )
        }

        composable(Screen.GrammarDetail.route) { backStackEntry ->
            val ruleId = backStackEntry.arguments?.getString("ruleId") ?: ""
            val detailViewModel: DetailViewModel = viewModel(
                factory = DetailViewModel.Factory(repository, ruleId)
            )
            DetailScreen(
                viewModel = detailViewModel,
                onNavigateBack = { navController.popBackStack() },
                onNavigateToExercises = { id ->
                    navController.navigate(Screen.Exercises.createRoute(id))
                }
            )
        }

        composable(Screen.Exercises.route) { backStackEntry ->
            val ruleId = backStackEntry.arguments?.getString("ruleId") ?: ""
            val exercisesViewModel: ExercisesViewModel = viewModel(
                factory = ExercisesViewModel.Factory(repository, ruleId)
            )
            ExercisesScreen(
                viewModel = exercisesViewModel,
                onNavigateBack = { navController.popBackStack() }
            )
        }

        composable(Screen.Practice.route) {
            PracticeScreen(
                repository = repository,
                onNavigateToExercises = { ruleId ->
                    navController.navigate(Screen.Exercises.createRoute(ruleId))
                },
                onNavigateToRule = { ruleId ->
                    navController.navigate(Screen.GrammarDetail.createRoute(ruleId))
                }
            )
        }

        composable(Screen.Progress.route) {
            ProgressScreen(repository = repository)
        }

        composable(Screen.Audio.route) {
            AudioScreen(
                onNavigateToRule = { ruleId ->
                    navController.navigate(Screen.GrammarDetail.createRoute(ruleId))
                }
            )
        }

        composable(Screen.Profile.route) {
            ProfileScreen(repository = repository)
        }
    }
}
