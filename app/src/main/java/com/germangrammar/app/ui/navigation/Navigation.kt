package com.germangrammar.app.ui.navigation

import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.BarChart
import androidx.compose.material.icons.filled.Headphones
import androidx.compose.material.icons.filled.Home
import androidx.compose.material.icons.filled.Person
import androidx.compose.material.icons.filled.Quiz
import androidx.compose.material.icons.outlined.BarChart
import androidx.compose.material.icons.outlined.Headphones
import androidx.compose.material.icons.outlined.Home
import androidx.compose.material.icons.outlined.Person
import androidx.compose.material.icons.outlined.Quiz
import androidx.compose.ui.graphics.vector.ImageVector

sealed class Screen(val route: String) {
    data object Home : Screen("home")
    data object Level : Screen("level/{levelId}") {
        fun createRoute(levelId: String) = "level/$levelId"
    }
    data object GrammarDetail : Screen("detail/{ruleId}") {
        fun createRoute(ruleId: String) = "detail/$ruleId"
    }
    data object Exercises : Screen("exercises/{ruleId}") {
        fun createRoute(ruleId: String) = "exercises/$ruleId"
    }
    data object Practice : Screen("practice")
    data object Progress : Screen("progress")
    data object Audio : Screen("audio")
    data object Profile : Screen("profile")
}

data class BottomNavItem(
    val label: String,
    val route: String,
    val selectedIcon: ImageVector,
    val unselectedIcon: ImageVector
)

val bottomNavItems = listOf(
    BottomNavItem("Home", Screen.Home.route, Icons.Filled.Home, Icons.Outlined.Home),
    BottomNavItem("Practice", Screen.Practice.route, Icons.Filled.Quiz, Icons.Outlined.Quiz),
    BottomNavItem("Progress", Screen.Progress.route, Icons.Filled.BarChart, Icons.Outlined.BarChart),
    BottomNavItem("Audio", Screen.Audio.route, Icons.Filled.Headphones, Icons.Outlined.Headphones),
    BottomNavItem("Profile", Screen.Profile.route, Icons.Filled.Person, Icons.Outlined.Person)
)
