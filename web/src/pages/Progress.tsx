import { CefrLevel, LevelInfo } from '../data/models';
import { allRules } from '../data/content';
import { useApp } from '../context/AppContext';
import { BookOpen, Flame, Award, Layers } from 'lucide-react';

export default function Progress() {
  const { progress, streak } = useApp();
  const levels = Object.values(CefrLevel);

  const totalCompleted = Object.values(progress).filter(p => p.isCompleted).length;
  const totalRules = allRules.length;
  const scores = Object.values(progress).filter(p => p.exercisesTotal > 0);
  const avgAccuracy = scores.length > 0
    ? Math.round(scores.reduce((a, p) => a + (p.correctAnswers / p.exercisesTotal), 0) / scores.length * 100)
    : 0;
  const activeLevels = new Set(Object.values(progress).filter(p => p.isCompleted).map(p => p.level)).size;

  return (
    <div className="page">
      <h1 style={{ fontSize: 24, fontWeight: 800, marginBottom: 4 }}>Your Progress</h1>
      <p style={{ color: 'var(--text-secondary)', fontSize: 14, marginBottom: 20 }}>Track your German grammar journey</p>

      <div className="stat-grid" style={{ marginBottom: 24 }}>
        <div className="stat-card">
          <BookOpen size={24} color="#4CAF50" style={{ marginBottom: 4 }} />
          <div className="stat-value">{totalCompleted}/{totalRules}</div>
          <div className="stat-label">Rules Completed</div>
        </div>
        <div className="stat-card">
          <Flame size={24} color="#FF9800" style={{ marginBottom: 4 }} />
          <div className="stat-value">{streak}</div>
          <div className="stat-label">Day Streak</div>
        </div>
        <div className="stat-card">
          <Award size={24} color="#9C27B0" style={{ marginBottom: 4 }} />
          <div className="stat-value" style={{ color: '#9C27B0' }}>{avgAccuracy}%</div>
          <div className="stat-label">Avg. Accuracy</div>
        </div>
        <div className="stat-card">
          <Layers size={24} color="#2196F3" style={{ marginBottom: 4 }} />
          <div className="stat-value" style={{ color: '#2196F3' }}>{activeLevels}</div>
          <div className="stat-label">Active Levels</div>
        </div>
      </div>

      <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 12 }}>Progress by Level</h3>
      <div className="stagger" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {levels.map(level => {
          const info = LevelInfo[level];
          const levelRules = allRules.filter(r => r.level === level);
          const completed = levelRules.filter(r => progress[r.id]?.isCompleted).length;
          const pct = levelRules.length > 0 ? Math.round((completed / levelRules.length) * 100) : 0;
          const levelScores = levelRules
            .map(r => progress[r.id])
            .filter(p => p && p.exercisesTotal > 0);
          const avgScore = levelScores.length > 0
            ? Math.round(levelScores.reduce((a, p) => a + (p.correctAnswers / p.exercisesTotal), 0) / levelScores.length * 100)
            : 0;

          return (
            <div key={level} className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span style={{
                    background: info.color, color: 'white', padding: '4px 10px',
                    borderRadius: 8, fontWeight: 800, fontSize: 13
                  }}>{info.name}</span>
                  <div>
                    <span style={{ fontWeight: 600, fontSize: 14 }}>{info.description}</span>
                    <div style={{ fontSize: 12, color: 'var(--text-hint)' }}>
                      {completed}/{levelRules.length} topics completed
                    </div>
                  </div>
                </div>
                <span style={{ fontWeight: 800, color: info.color }}>{pct}%</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${pct}%`, background: info.color }} />
              </div>
              {avgScore > 0 && (
                <div style={{ fontSize: 12, color: 'var(--text-hint)', marginTop: 4 }}>Avg. score: {avgScore}%</div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
