import { useNavigate } from 'react-router-dom';
import { CefrLevel, LevelInfo } from '../data/models';
import { allRules } from '../data/content';
import { useApp } from '../context/AppContext';
import { Flame, TrendingUp, PlayCircle, Star } from 'lucide-react';

export default function Home() {
  const navigate = useNavigate();
  const { streak, dailyGoal, progress } = useApp();
  const levels = Object.values(CefrLevel);

  const lastPracticed = Object.values(progress)
    .filter(p => p.lastPracticed)
    .sort((a, b) => b.lastPracticed - a.lastPracticed)[0];

  const lastRule = lastPracticed ? allRules.find(r => r.id === lastPracticed.ruleId) : null;

  return (
    <div className="page">
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 28, fontWeight: 800 }}>German Grammar</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: 14 }}>Master German from A1 to C1</p>
      </div>

      <div style={{ display: 'flex', gap: 12, marginBottom: 20 }}>
        <div className="card" style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 10, padding: '14px 16px' }}>
          <Flame size={24} color="#FF9800" />
          <div>
            <div style={{ fontSize: 18, fontWeight: 800 }}>{streak} days</div>
            <div style={{ fontSize: 11, color: 'var(--text-hint)' }}>Streak</div>
          </div>
        </div>
        <div className="card" style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 10, padding: '14px 16px' }}>
          <TrendingUp size={24} color="#4CAF50" />
          <div>
            <div style={{ fontSize: 18, fontWeight: 800 }}>{dailyGoal.completed}/{dailyGoal.target}</div>
            <div style={{ fontSize: 11, color: 'var(--text-hint)' }}>Daily Goal</div>
          </div>
        </div>
      </div>

      <button className="btn btn-primary btn-full" style={{ marginBottom: 24, padding: '14px 24px', fontSize: 16 }}
        onClick={() => navigate('/practice')}>
        <PlayCircle size={20} /> Daily Practice
      </button>

      {lastRule && (
        <div style={{ marginBottom: 24 }}>
          <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 10 }}>Continue Learning</h3>
          <div className="card card-clickable" onClick={() => navigate(`/rule/${lastRule.id}`)}
            style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span className="chip" style={{ background: LevelInfo[lastRule.level].color, color: 'white', border: 'none' }}>
              {lastRule.level}
            </span>
            <div>
              <div style={{ fontWeight: 600, fontSize: 14 }}>{lastRule.title}</div>
              <div style={{ fontSize: 12, color: 'var(--text-hint)' }}>{lastRule.category}</div>
            </div>
          </div>
        </div>
      )}

      <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 12 }}>CEFR Levels</h3>
      <div className="stagger" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {levels.map(level => {
          const info = LevelInfo[level];
          const topicCount = allRules.filter(r => r.level === level).length;
          const completed = allRules.filter(r => r.level === level && progress[r.id]?.isCompleted).length;
          const pct = topicCount > 0 ? Math.round((completed / topicCount) * 100) : 0;
          return (
            <div key={level} className="card card-clickable" onClick={() => navigate(`/level/${level}`)}
              style={{ borderLeft: `4px solid ${info.color}` }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span style={{
                    background: info.color, color: 'white', padding: '4px 10px',
                    borderRadius: 8, fontWeight: 800, fontSize: 14
                  }}>{info.name}</span>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 15 }}>{info.description}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-hint)' }}>{topicCount} grammar topics</div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 2 }}>
                  {Array.from({ length: info.stars }).map((_, i) => (
                    <Star key={i} size={14} fill={info.color} color={info.color} />
                  ))}
                </div>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${pct}%`, background: info.color }} />
              </div>
              <div style={{ fontSize: 12, color: 'var(--text-hint)', textAlign: 'right', marginTop: 4 }}>{pct}%</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
