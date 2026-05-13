import { useApp } from '../context/AppContext';
import { allRules } from '../data/content';
import { User, Moon, Bell, Target, Globe, Star, HelpCircle } from 'lucide-react';

export default function Profile() {
  const { darkMode, toggleDarkMode, progress, streak } = useApp();
  const totalCompleted = Object.values(progress).filter(p => p.isCompleted).length;

  return (
    <div className="page">
      <h1 style={{ fontSize: 24, fontWeight: 800, marginBottom: 16 }}>Profile</h1>

      <div className="profile-header">
        <div className="avatar">
          <User size={36} color="white" />
        </div>
        <h2 style={{ fontSize: 18, fontWeight: 700 }}>German Learner</h2>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 24, marginTop: 12 }}>
          <div><span style={{ fontWeight: 800 }}>{totalCompleted}</span><br /><span style={{ fontSize: 12, opacity: 0.8 }}>Completed</span></div>
          <div><span style={{ fontWeight: 800 }}>{streak}</span><br /><span style={{ fontSize: 12, opacity: 0.8 }}>Day Streak</span></div>
          <div><span style={{ fontWeight: 800 }}>A1-C1</span><br /><span style={{ fontSize: 12, opacity: 0.8 }}>Level Range</span></div>
        </div>
      </div>

      <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 12 }}>Settings</h3>
      <div className="card" style={{ padding: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 16px', borderBottom: '1px solid var(--border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <Moon size={20} color="#5C6BC0" />
            <div>
              <div style={{ fontWeight: 600, fontSize: 14 }}>Dark Mode</div>
              <div style={{ fontSize: 12, color: 'var(--text-hint)' }}>Switch between light and dark themes</div>
            </div>
          </div>
          <button className={`toggle ${darkMode ? 'on' : ''}`} onClick={toggleDarkMode} />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 16px', borderBottom: '1px solid var(--border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <Bell size={20} color="#FF9800" />
            <div>
              <div style={{ fontWeight: 600, fontSize: 14 }}>Daily Reminders</div>
              <div style={{ fontSize: 12, color: 'var(--text-hint)' }}>Get reminded to practice</div>
            </div>
          </div>
          <button className="toggle on" />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 16px', borderBottom: '1px solid var(--border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <Target size={20} color="#2196F3" />
            <div>
              <div style={{ fontWeight: 600, fontSize: 14 }}>Daily Goal</div>
              <div style={{ fontSize: 12, color: 'var(--text-hint)' }}>15 minutes per day</div>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <Globe size={20} color="#4CAF50" />
            <div>
              <div style={{ fontWeight: 600, fontSize: 14 }}>Audio Voice</div>
              <div style={{ fontSize: 12, color: 'var(--text-hint)' }}>Natural AI Voice</div>
            </div>
          </div>
        </div>
      </div>

      <div className="card" style={{ padding: 0, marginTop: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px', borderBottom: '1px solid var(--border)', cursor: 'pointer' }}>
          <Star size={20} color="#FFC107" />
          <div>
            <div style={{ fontWeight: 600, fontSize: 14 }}>Rate the App</div>
            <div style={{ fontSize: 12, color: 'var(--text-hint)' }}>Share your feedback</div>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px', cursor: 'pointer' }}>
          <HelpCircle size={20} color="#607D8B" />
          <div>
            <div style={{ fontWeight: 600, fontSize: 14 }}>Help & Support</div>
            <div style={{ fontSize: 12, color: 'var(--text-hint)' }}>FAQs and contact</div>
          </div>
        </div>
      </div>
    </div>
  );
}
