import { useParams, useNavigate } from 'react-router-dom';
import { getRuleById } from '../data/content';
import { LevelInfo, ExplanationBlock } from '../data/models';
import { useApp } from '../context/AppContext';
import { ArrowLeft, Play, Pause, RotateCcw, Bookmark, BookmarkCheck, ChevronDown, ChevronUp } from 'lucide-react';
import { useState, useRef } from 'react';

function ExplanationRenderer({ block }: { block: ExplanationBlock }) {
  const [expanded, setExpanded] = useState(false);
  const [activeWord, setActiveWord] = useState<number | null>(null);

  switch (block.type) {
    case 'text':
      return <p style={{ fontSize: 15, lineHeight: 1.7, marginBottom: 16, color: 'var(--text)' }}>{block.content}</p>;

    case 'table':
      return (
        <div style={{ marginBottom: 16 }}>
          <h4 style={{ fontSize: 14, fontWeight: 700, marginBottom: 8 }}>{block.title}</h4>
          <div style={{ overflowX: 'auto' }}>
            <table className="grammar-table">
              <thead>
                <tr>{block.headers.map((h, i) => <th key={i}>{h}</th>)}</tr>
              </thead>
              <tbody>
                {block.rows.map((row, i) => (
                  <tr key={i}>
                    {row.map((cell, j) => (
                      <td key={j} className={block.highlightColumns?.includes(j) ? 'highlight' : ''}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      );

    case 'expandableNote':
      return (
        <div className="card" style={{ marginBottom: 16, cursor: 'pointer', padding: '12px 16px' }}
          onClick={() => setExpanded(!expanded)}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontWeight: 700, fontSize: 14 }}>💡 {block.title}</span>
            {expanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
          </div>
          {expanded && <p style={{ fontSize: 14, marginTop: 10, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{block.content}</p>}
        </div>
      );

    case 'interactive':
      return (
        <div style={{ marginBottom: 16, background: 'var(--bg-elevated)', borderRadius: 'var(--radius-sm)', padding: 16, border: '1px solid var(--border)' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 8 }}>
            {block.words.map((w, i) => (
              <span key={i} onClick={() => setActiveWord(activeWord === i ? null : i)}
                style={{
                  padding: '4px 8px', borderRadius: 6, cursor: 'pointer', fontSize: 16, fontWeight: 600,
                  background: w.isHighlighted ? 'rgba(76,175,80,0.15)' : 'transparent',
                  border: activeWord === i ? '2px solid var(--primary)' : '2px solid transparent',
                  color: w.isHighlighted ? 'var(--primary)' : 'var(--text)',
                  transition: 'all 0.2s'
                }}>
                {w.text}
              </span>
            ))}
          </div>
          {activeWord !== null && (
            <div style={{ fontSize: 13, color: 'var(--primary)', padding: '6px 10px', background: 'rgba(76,175,80,0.08)', borderRadius: 8, animation: 'fadeIn 0.2s ease' }}>
              {block.words[activeWord].explanation}
            </div>
          )}
          <p style={{ fontSize: 13, color: 'var(--text-hint)', marginTop: 8, fontStyle: 'italic' }}>{block.translation}</p>
        </div>
      );

    case 'colorCoded':
      return (
        <div style={{ marginBottom: 16, background: 'var(--bg-elevated)', borderRadius: 'var(--radius-sm)', padding: 16, border: '1px solid var(--border)' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 8 }}>
            {block.parts.map((p, i) => (
              <div key={i} style={{ textAlign: 'center' }}>
                <span style={{ fontSize: 16, fontWeight: 600, color: p.color }}>{p.text}</span>
                <div style={{ fontSize: 10, color: p.color, opacity: 0.8 }}>{p.label}</div>
              </div>
            ))}
          </div>
          <p style={{ fontSize: 13, color: 'var(--text-hint)', fontStyle: 'italic' }}>{block.translation}</p>
        </div>
      );

    case 'wordOrder':
      return (
        <div style={{ marginBottom: 16 }}>
          <h4 style={{ fontSize: 14, fontWeight: 700, marginBottom: 8 }}>{block.title}</h4>
          <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
            {block.positions.map((p, i) => (
              <div key={i} style={{
                textAlign: 'center', padding: '8px 12px',
                background: 'var(--bg-elevated)', borderRadius: 8, border: '1px solid var(--border)',
                minWidth: 60
              }}>
                <div style={{ fontSize: 10, color: 'var(--text-hint)', fontWeight: 600 }}>{p.position}</div>
                <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--primary)' }}>{p.word}</div>
                <div style={{ fontSize: 10, color: 'var(--text-secondary)' }}>{p.description}</div>
              </div>
            ))}
          </div>
        </div>
      );

    default:
      return null;
  }
}

export default function RuleDetail() {
  const { ruleId } = useParams<{ ruleId: string }>();
  const navigate = useNavigate();
  const { bookmarks, toggleBookmark } = useApp();
  const [tab, setTab] = useState<'explanation' | 'exercises'>('explanation');
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const synthRef = useRef<SpeechSynthesisUtterance | null>(null);

  const rule = getRuleById(ruleId || '');
  if (!rule) return <div className="page">Rule not found</div>;

  const info = LevelInfo[rule.level];

  const handlePlay = () => {
    if (playing) {
      speechSynthesis.cancel();
      setPlaying(false);
      return;
    }
    const utterance = new SpeechSynthesisUtterance(rule.audioNarrationText);
    utterance.lang = 'de-DE';
    utterance.rate = speed;
    utterance.onend = () => setPlaying(false);
    synthRef.current = utterance;
    speechSynthesis.speak(utterance);
    setPlaying(true);
  };

  const cycleSpeed = () => {
    const speeds = [0.75, 1, 1.25, 1.5];
    const idx = speeds.indexOf(speed);
    setSpeed(speeds[(idx + 1) % speeds.length]);
  };

  return (
    <div className="page">
      <div className="page-header">
        <button className="back-btn" onClick={() => navigate(`/level/${rule.level}`)}>
          <ArrowLeft size={20} />
        </button>
        <div style={{ flex: 1 }}>
          <h2 style={{ fontSize: 18, fontWeight: 800 }}>{rule.title}</h2>
          <span style={{ fontSize: 12, color: info.color, fontWeight: 600 }}>{rule.level} · {rule.category}</span>
        </div>
        <button onClick={() => toggleBookmark(rule.id)}
          style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
          {bookmarks.has(rule.id)
            ? <BookmarkCheck size={22} color={info.color} fill={info.color} />
            : <Bookmark size={22} color="var(--text-hint)" />
          }
        </button>
      </div>

      {/* Audio Player */}
      <div className="audio-player" style={{ background: `linear-gradient(135deg, ${info.color}, ${info.color}dd)`, marginBottom: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
          <span style={{ fontWeight: 600, fontSize: 13 }}>🔊 Audio Explanation</span>
          <span style={{ fontSize: 12, opacity: 0.8 }}>AI Voice</span>
        </div>
        <input type="range" className="audio-slider" min={0} max={100} defaultValue={0} style={{ marginBottom: 10 }} />
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 16 }}>
          <button onClick={() => { speechSynthesis.cancel(); setPlaying(false); }}
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'white' }}>
            <RotateCcw size={20} />
          </button>
          <button onClick={handlePlay}
            style={{
              width: 44, height: 44, borderRadius: '50%', background: 'white',
              border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>
            {playing ? <Pause size={22} color={info.color} /> : <Play size={22} color={info.color} />}
          </button>
          <button onClick={cycleSpeed}
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'white', fontSize: 13, fontWeight: 700 }}>
            {speed}x
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="tabs">
        <button className={`tab ${tab === 'explanation' ? 'active' : ''}`}
          onClick={() => setTab('explanation')}>Rule Explanation</button>
        <button className={`tab ${tab === 'exercises' ? 'active' : ''}`}
          onClick={() => { setTab('exercises'); navigate(`/exercises/${rule.id}`); }}>
          Exercises ({rule.exercises.length})
        </button>
      </div>

      {tab === 'explanation' && (
        <div style={{ animation: 'fadeIn 0.3s ease' }}>
          {rule.explanation.map((block, i) => <ExplanationRenderer key={i} block={block} />)}

          {rule.examples.length > 0 && (
            <div style={{ marginTop: 20 }}>
              <h4 style={{ fontSize: 15, fontWeight: 700, marginBottom: 10 }}>📝 Examples</h4>
              {rule.examples.map((ex, i) => (
                <div key={i} style={{
                  padding: 12, background: 'var(--bg-elevated)', borderRadius: 'var(--radius-xs)',
                  marginBottom: 8, border: '1px solid var(--border)'
                }}>
                  <p style={{ fontSize: 15, fontWeight: 600 }}>
                    {ex.german.split(' ').map((word, j) => (
                      <span key={j} style={{
                        color: ex.highlightedWords?.includes(word.replace(/[.,!?]/, '')) ? info.color : 'var(--text)',
                        fontWeight: ex.highlightedWords?.includes(word.replace(/[.,!?]/, '')) ? 800 : 600
                      }}>{word} </span>
                    ))}
                  </p>
                  <p style={{ fontSize: 13, color: 'var(--text-secondary)', fontStyle: 'italic' }}>{ex.english}</p>
                  {ex.note && <p style={{ fontSize: 12, color: info.color, marginTop: 4 }}>💡 {ex.note}</p>}
                </div>
              ))}
            </div>
          )}

          {rule.commonMistakes.length > 0 && (
            <div style={{ marginTop: 20 }}>
              <h4 style={{ fontSize: 15, fontWeight: 700, marginBottom: 10 }}>⚠️ Common Mistakes</h4>
              {rule.commonMistakes.map((m, i) => (
                <div key={i} className="card" style={{ marginBottom: 8, padding: 12 }}>
                  <p style={{ color: '#f44336', fontSize: 14 }}>❌ {m.wrong}</p>
                  <p style={{ color: '#4CAF50', fontSize: 14, marginTop: 4 }}>✓ {m.correct}</p>
                  <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 6 }}>{m.explanation}</p>
                </div>
              ))}
            </div>
          )}

          {rule.tips.length > 0 && (
            <div style={{ marginTop: 20 }}>
              <h4 style={{ fontSize: 15, fontWeight: 700, marginBottom: 10 }}>💡 Tips</h4>
              {rule.tips.map((tip, i) => (
                <div key={i} style={{
                  padding: '8px 12px', fontSize: 14, color: 'var(--text-secondary)',
                  borderLeft: `3px solid ${info.color}`, marginBottom: 6
                }}>
                  {tip}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
