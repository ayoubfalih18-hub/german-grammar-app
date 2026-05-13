import { useNavigate } from 'react-router-dom';
import { CefrLevel, LevelInfo } from '../data/models';
import { allRules } from '../data/content';
import { Volume2, ChevronRight, Settings } from 'lucide-react';
import { useState } from 'react';

export default function Audio() {
  const navigate = useNavigate();
  const [speed, setSpeed] = useState(1);
  const levels = Object.values(CefrLevel);

  return (
    <div className="page">
      <h1 style={{ fontSize: 24, fontWeight: 800, marginBottom: 4 }}>Audio Library</h1>
      <p style={{ color: 'var(--text-secondary)', fontSize: 14, marginBottom: 20 }}>Listen to grammar explanations with AI narration</p>

      <div className="card" style={{ marginBottom: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
          <Settings size={18} color="var(--text-secondary)" />
          <span style={{ fontWeight: 700, fontSize: 14 }}>Audio Settings</span>
        </div>
        <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 4 }}>Voice: Natural (AI)</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>Speed: {speed}x</span>
          <input type="range" min={0.5} max={2} step={0.25} value={speed}
            onChange={e => setSpeed(Number(e.target.value))}
            style={{ flex: 1, accentColor: 'var(--primary)' }} />
        </div>
        <p style={{ fontSize: 12, color: 'var(--text-hint)', marginTop: 8 }}>
          Audio is generated using AI text-to-speech. Offline caching available after first play.
        </p>
      </div>

      {levels.map(level => {
        const info = LevelInfo[level];
        const rules = allRules.filter(r => r.level === level);
        return (
          <div key={level} style={{ marginBottom: 20 }}>
            <h3 style={{ fontSize: 15, fontWeight: 700, color: info.color, marginBottom: 10 }}>
              {info.name} – {info.description}
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {rules.map(rule => (
                <div key={rule.id} className="card card-clickable"
                  onClick={() => navigate(`/rule/${rule.id}`)}
                  style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 14px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <Volume2 size={18} color={info.color} />
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 14 }}>{rule.title}</div>
                      <div style={{ fontSize: 12, color: 'var(--text-hint)' }}>{rule.category}</div>
                    </div>
                  </div>
                  <ChevronRight size={18} color="var(--text-hint)" />
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
