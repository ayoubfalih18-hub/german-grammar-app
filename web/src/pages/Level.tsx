import { useParams, useNavigate } from 'react-router-dom';
import { CefrLevel, LevelInfo, GrammarCategory } from '../data/models';
import { getRulesByLevel } from '../data/content';
import { useApp } from '../context/AppContext';
import { ArrowLeft, Search, Bookmark, BookmarkCheck, Headphones } from 'lucide-react';
import { useState, useMemo } from 'react';

export default function Level() {
  const { level } = useParams<{ level: string }>();
  const navigate = useNavigate();
  const { progress, bookmarks, toggleBookmark } = useApp();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<string | null>(null);

  const cefrLevel = level as CefrLevel;
  const info = LevelInfo[cefrLevel];
  const rules = getRulesByLevel(cefrLevel);

  const categories = useMemo(() => {
    const cats = new Set(rules.map(r => r.category));
    return Array.from(cats);
  }, [rules]);

  const filteredRules = useMemo(() => {
    return rules.filter(r => {
      if (search && !r.title.toLowerCase().includes(search.toLowerCase()) &&
          !r.titleDe.toLowerCase().includes(search.toLowerCase())) return false;
      if (filter && r.category !== filter) return false;
      return true;
    });
  }, [rules, search, filter]);

  const grouped = useMemo(() => {
    const map: Record<string, typeof filteredRules> = {};
    filteredRules.forEach(r => {
      if (!map[r.category]) map[r.category] = [];
      map[r.category].push(r);
    });
    return map;
  }, [filteredRules]);

  if (!info) return <div className="page">Level not found</div>;

  return (
    <div className="page">
      <div className="page-header">
        <button className="back-btn" onClick={() => navigate('/')}>
          <ArrowLeft size={20} />
        </button>
        <div>
          <h2 style={{ fontSize: 20, fontWeight: 800 }}>{info.name} – {info.description}</h2>
          <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{rules.length} grammar topics</p>
        </div>
      </div>

      <div style={{ position: 'relative', marginBottom: 16 }}>
        <Search size={18} style={{ position: 'absolute', left: 14, top: 12, color: 'var(--text-hint)' }} />
        <input className="text-input" placeholder="Search grammar topics..."
          value={search} onChange={e => setSearch(e.target.value)}
          style={{ paddingLeft: 40 }} />
      </div>

      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 20 }}>
        {categories.map(cat => (
          <button key={cat} className={`chip ${filter === cat ? 'active' : ''}`}
            onClick={() => setFilter(filter === cat ? null : cat)}>
            {cat}
          </button>
        ))}
      </div>

      <div className="stagger" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {Object.entries(grouped).map(([cat, catRules]) => (
          <div key={cat}>
            <div style={{
              fontSize: 14, fontWeight: 700, color: info.color,
              marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6,
              borderLeft: `3px solid ${info.color}`, paddingLeft: 8
            }}>
              {cat}
            </div>
            {catRules.map(rule => {
              const p = progress[rule.id];
              const isCompleted = p?.isCompleted;
              return (
                <div key={rule.id} className="card card-clickable"
                  onClick={() => navigate(`/rule/${rule.id}`)}
                  style={{ marginBottom: 10, borderLeft: isCompleted ? `3px solid ${info.color}` : undefined }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        {isCompleted && <span style={{ color: '#4CAF50', fontSize: 16 }}>✓</span>}
                        <span style={{ fontWeight: 600, fontSize: 15 }}>{rule.title}</span>
                      </div>
                      <div style={{ fontSize: 12, color: info.color, fontWeight: 600 }}>{rule.titleDe}</div>
                      <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 4 }}>{rule.shortSummary}</p>
                      <div style={{ display: 'flex', gap: 8, marginTop: 8, alignItems: 'center' }}>
                        <span className="chip" style={{ fontSize: 11 }}>{rule.category}</span>
                        <span style={{ fontSize: 12, color: 'var(--text-hint)' }}>{rule.exercises.length} exercises</span>
                        <Headphones size={14} color="var(--text-hint)" />
                      </div>
                    </div>
                    <button onClick={e => { e.stopPropagation(); toggleBookmark(rule.id); }}
                      style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4 }}>
                      {bookmarks.has(rule.id)
                        ? <BookmarkCheck size={20} color={info.color} fill={info.color} />
                        : <Bookmark size={20} color="var(--text-hint)" />
                      }
                    </button>
                  </div>
                  {p && p.exercisesTotal > 0 && (
                    <div className="progress-bar" style={{ marginTop: 8 }}>
                      <div className="progress-fill" style={{
                        width: `${(p.correctAnswers / p.exercisesTotal) * 100}%`,
                        background: info.color
                      }} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
