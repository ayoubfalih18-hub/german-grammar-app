import { useNavigate } from 'react-router-dom';
import { CefrLevel, LevelInfo } from '../data/models';
import { allRules } from '../data/content';
import { useApp } from '../context/AppContext';
import { Shuffle, RotateCcw, Bookmark, ChevronRight } from 'lucide-react';

export default function Practice() {
  const navigate = useNavigate();
  const { bookmarks } = useApp();
  const levels = Object.values(CefrLevel);

  const randomRule = () => {
    const idx = Math.floor(Math.random() * allRules.length);
    navigate(`/exercises/${allRules[idx].id}`);
  };

  return (
    <div className="page">
      <h1 style={{ fontSize: 24, fontWeight: 800, marginBottom: 4 }}>Practice</h1>
      <p style={{ color: 'var(--text-secondary)', fontSize: 14, marginBottom: 20 }}>Keep your skills sharp</p>

      <div className="stagger" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div className="card card-clickable" onClick={randomRule}
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <Shuffle size={22} color="#9C27B0" />
            <div>
              <div style={{ fontWeight: 600 }}>Random Practice</div>
              <div style={{ fontSize: 12, color: 'var(--text-hint)' }}>Practice random exercises from all levels</div>
            </div>
          </div>
          <ChevronRight size={20} color="var(--text-hint)" />
        </div>

        <div className="card card-clickable" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <RotateCcw size={22} color="#E91E63" />
            <div>
              <div style={{ fontWeight: 600 }}>Spaced Repetition Review</div>
              <div style={{ fontSize: 12, color: 'var(--text-hint)' }}>0 rules due for review</div>
            </div>
          </div>
          <ChevronRight size={20} color="var(--text-hint)" />
        </div>

        <div className="card card-clickable" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <Bookmark size={22} color="#FF9800" />
            <div>
              <div style={{ fontWeight: 600 }}>Bookmarked Rules</div>
              <div style={{ fontSize: 12, color: 'var(--text-hint)' }}>{bookmarks.size} bookmarked</div>
            </div>
          </div>
          <ChevronRight size={20} color="var(--text-hint)" />
        </div>
      </div>

      <h3 style={{ fontSize: 16, fontWeight: 700, marginTop: 24, marginBottom: 12 }}>Practice by Level</h3>
      <div className="stagger" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {levels.map(level => {
          const info = LevelInfo[level];
          const count = allRules.filter(r => r.level === level).length;
          return (
            <div key={level} className="card card-clickable"
              onClick={() => navigate(`/level/${level}`)}
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{
                  background: info.color, color: 'white', padding: '6px 12px',
                  borderRadius: 8, fontWeight: 800, fontSize: 14
                }}>{info.name}</span>
                <div>
                  <div style={{ fontWeight: 600 }}>{info.description}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-hint)' }}>{count} topics</div>
                </div>
              </div>
              <ChevronRight size={20} color={info.color} />
            </div>
          );
        })}
      </div>
    </div>
  );
}
