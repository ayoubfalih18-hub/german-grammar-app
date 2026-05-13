import { BrowserRouter, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Home from './pages/Home';
import Level from './pages/Level';
import RuleDetail from './pages/RuleDetail';
import Exercises from './pages/Exercises';
import Practice from './pages/Practice';
import Progress from './pages/Progress';
import Audio from './pages/Audio';
import Profile from './pages/Profile';
import { Home as HomeIcon, BookOpen, BarChart3, Headphones, UserCircle } from 'lucide-react';

function BottomNav() {
  const location = useLocation();
  const navigate = useNavigate();
  const path = location.pathname;

  // Hide bottom nav on exercises page
  if (path.startsWith('/exercises/')) return null;

  const tabs = [
    { path: '/', icon: HomeIcon, label: 'Home' },
    { path: '/practice', icon: BookOpen, label: 'Practice' },
    { path: '/progress', icon: BarChart3, label: 'Progress' },
    { path: '/audio', icon: Headphones, label: 'Audio' },
    { path: '/profile', icon: UserCircle, label: 'Profile' },
  ];

  return (
    <nav className="bottom-nav">
      {tabs.map(tab => {
        const isActive = path === tab.path;
        const Icon = tab.icon;
        return (
          <button key={tab.path}
            className={`nav-item ${isActive ? 'active' : ''}`}
            onClick={() => navigate(tab.path)}>
            <Icon size={24} />
            <span>{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
}

function AppContent() {
  return (
    <div className="app">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/level/:level" element={<Level />} />
        <Route path="/rule/:ruleId" element={<RuleDetail />} />
        <Route path="/exercises/:ruleId" element={<Exercises />} />
        <Route path="/practice" element={<Practice />} />
        <Route path="/progress" element={<Progress />} />
        <Route path="/audio" element={<Audio />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
      <BottomNav />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <AppContent />
      </AppProvider>
    </BrowserRouter>
  );
}
