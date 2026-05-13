import { useParams, useNavigate } from 'react-router-dom';
import { getRuleById } from '../data/content';
import { LevelInfo, Exercise, ExerciseType } from '../data/models';
import { useApp } from '../context/AppContext';
import { ArrowLeft, Check, X, Trophy, RotateCcw } from 'lucide-react';
import { useState, useMemo, useCallback, useEffect } from 'react';

function Confetti() {
  const colors = ['#4CAF50', '#FF9800', '#2196F3', '#E91E63', '#9C27B0', '#FFC107'];
  return (
    <div className="confetti-container">
      {Array.from({ length: 20 }).map((_, i) => (
        <div key={i} className="confetti-piece" style={{
          left: `${Math.random() * 100}%`, top: '50%',
          background: colors[i % colors.length],
          animationDelay: `${Math.random() * 0.5}s`,
          animationDuration: `${1 + Math.random()}s`,
        }} />
      ))}
    </div>
  );
}

export default function Exercises() {
  const { ruleId } = useParams<{ ruleId: string }>();
  const navigate = useNavigate();
  const { updateProgress } = useApp();

  const rule = getRuleById(ruleId || '');

  const shuffled = useMemo(() => {
    if (!rule) return [];
    return [...rule.exercises].sort(() => Math.random() - 0.5);
  }, [rule]);

  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<string>('');
  const [textInput, setTextInput] = useState('');
  const [isAnswered, setIsAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [startTime] = useState(Date.now());

  // Match translation state
  const [selectedLeft, setSelectedLeft] = useState(-1);
  const [selectedRight, setSelectedRight] = useState(-1);
  const [matchedPairs, setMatchedPairs] = useState<Set<number>>(new Set());

  if (!rule) return <div className="page">Rule not found</div>;

  const info = LevelInfo[rule.level];
  const exercise = shuffled[current];
  const total = shuffled.length;
  const progress = ((current + (isAnswered ? 1 : 0)) / total) * 100;

  const checkAnswer = useCallback(() => {
    if (isAnswered) return;
    let correct = false;
    const ex = exercise;

    switch (ex.type) {
      case ExerciseType.MULTIPLE_CHOICE:
        correct = selected === ex.correctAnswer;
        break;
      case ExerciseType.FILL_IN_BLANK:
      case ExerciseType.TYPE_ANSWER:
        correct = textInput.trim().toLowerCase() === ex.correctAnswer.replace('...', ' ').trim().toLowerCase();
        break;
      case ExerciseType.CORRECT_MISTAKE:
        correct = textInput.trim().toLowerCase() === ex.correctAnswer.toLowerCase();
        break;
      case ExerciseType.MATCH_TRANSLATION:
        correct = matchedPairs.size === (ex.matchPairs?.length || 0);
        break;
      default:
        correct = textInput.trim().toLowerCase() === ex.correctAnswer.toLowerCase();
    }

    setIsCorrect(correct);
    setIsAnswered(true);
    if (correct) {
      setScore(s => s + 1);
      const newStreak = streak + 1;
      setStreak(newStreak);
      if (newStreak > bestStreak) setBestStreak(newStreak);
      if (newStreak >= 3) {
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 1500);
      }
    } else {
      setStreak(0);
    }
  }, [exercise, selected, textInput, matchedPairs, isAnswered, streak, bestStreak]);

  const nextQuestion = () => {
    if (current + 1 >= total) {
      updateProgress(rule.id, {
        ruleId: rule.id,
        level: rule.level,
        isCompleted: true,
        exercisesCompleted: total,
        exercisesTotal: total,
        correctAnswers: score,
        lastPracticed: Date.now(),
        isBookmarked: false,
        bestStreak,
      });
      setShowResult(true);
      return;
    }
    setCurrent(c => c + 1);
    setSelected('');
    setTextInput('');
    setIsAnswered(false);
    setIsCorrect(false);
    setSelectedLeft(-1);
    setSelectedRight(-1);
    setMatchedPairs(new Set());
  };

  const tryMatchPair = (left: number, right: number) => {
    if (left >= 0 && right >= 0) {
      if (left === right) {
        setMatchedPairs(prev => new Set([...prev, left]));
      }
      setSelectedLeft(-1);
      setSelectedRight(-1);
    }
  };

  const handleSelectLeft = (i: number) => {
    if (matchedPairs.has(i) || isAnswered) return;
    setSelectedLeft(i);
    if (selectedRight >= 0) tryMatchPair(i, selectedRight);
  };

  const handleSelectRight = (i: number) => {
    if (matchedPairs.has(i) || isAnswered) return;
    setSelectedRight(i);
    if (selectedLeft >= 0) tryMatchPair(selectedLeft, i);
  };

  // Auto-check match when all pairs matched
  useEffect(() => {
    if (exercise?.type === ExerciseType.MATCH_TRANSLATION && exercise.matchPairs &&
        matchedPairs.size === exercise.matchPairs.length && !isAnswered) {
      checkAnswer();
    }
  }, [matchedPairs, exercise, isAnswered, checkAnswer]);

  const canCheck = () => {
    if (isAnswered) return false;
    switch (exercise.type) {
      case ExerciseType.MULTIPLE_CHOICE: return !!selected;
      case ExerciseType.FILL_IN_BLANK:
      case ExerciseType.TYPE_ANSWER:
      case ExerciseType.CORRECT_MISTAKE: return textInput.trim().length > 0;
      case ExerciseType.MATCH_TRANSLATION: return matchedPairs.size === (exercise.matchPairs?.length || 0);
      default: return textInput.trim().length > 0;
    }
  };

  if (showResult) {
    const accuracy = Math.round((score / total) * 100);
    const timeSpent = Math.round((Date.now() - startTime) / 1000);
    return (
      <div className="page" style={{ textAlign: 'center' }}>
        <div className="page-header">
          <button className="back-btn" onClick={() => navigate(`/rule/${rule.id}`)}>
            <ArrowLeft size={20} />
          </button>
          <div>
            <h2 style={{ fontSize: 18, fontWeight: 800 }}>Exercises</h2>
            <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{rule.title}</span>
          </div>
        </div>

        <Trophy size={64} color="#FFC107" style={{ margin: '20px auto' }} />
        <h2 style={{ fontSize: 24, fontWeight: 800, marginBottom: 16 }}>
          {accuracy === 100 ? 'Excellent!' : accuracy >= 70 ? 'Great Job!' : 'Keep Practicing!'}
        </h2>

        <div className="result-circle" style={{
          background: `rgba(${accuracy >= 70 ? '76,175,80' : '244,67,54'}, 0.1)`,
          border: `4px solid ${accuracy >= 70 ? '#4CAF50' : '#f44336'}`
        }}>
          <span style={{ color: accuracy >= 70 ? '#4CAF50' : '#f44336' }}>{accuracy}%</span>
          <span style={{ fontSize: 14, color: 'var(--text-secondary)' }}>Accuracy</span>
        </div>

        <div className="stat-grid" style={{ marginBottom: 24 }}>
          <div className="stat-card">
            <div className="stat-value" style={{ color: '#4CAF50' }}>{score}</div>
            <div className="stat-label">Correct</div>
          </div>
          <div className="stat-card">
            <div className="stat-value" style={{ color: '#f44336' }}>{total - score}</div>
            <div className="stat-label">Wrong</div>
          </div>
          <div className="stat-card">
            <div className="stat-value" style={{ color: '#FF9800' }}>{bestStreak}</div>
            <div className="stat-label">Best Streak</div>
          </div>
          <div className="stat-card">
            <div className="stat-value" style={{ color: '#2196F3' }}>{timeSpent}s</div>
            <div className="stat-label">Time</div>
          </div>
        </div>

        {accuracy >= 70 && (
          <div className="card" style={{ textAlign: 'left', marginBottom: 16, borderLeft: '3px solid #4CAF50' }}>
            <h4 style={{ color: '#4CAF50', fontSize: 14, marginBottom: 4 }}>Strengths</h4>
            <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>Good understanding of {rule.title}</p>
          </div>
        )}

        <div style={{ display: 'flex', gap: 12 }}>
          <button className="btn btn-outline" style={{ flex: 1 }} onClick={() => navigate(`/rule/${rule.id}`)}>
            Back to Rule
          </button>
          <button className="btn btn-primary" style={{ flex: 1 }} onClick={() => window.location.reload()}>
            <RotateCcw size={16} /> Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      {showConfetti && <Confetti />}

      <div className="page-header">
        <button className="back-btn" onClick={() => navigate(`/rule/${rule.id}`)}>
          <ArrowLeft size={20} />
        </button>
        <div style={{ flex: 1 }}>
          <h2 style={{ fontSize: 16, fontWeight: 800 }}>Exercises</h2>
          <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{rule.title}</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <span style={{ fontSize: 20 }}>🔥</span>
          <span style={{ fontWeight: 800, color: '#FF9800' }}>{streak}</span>
        </div>
      </div>

      {/* Progress */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
        <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>Question {current + 1} of {total}</span>
        <span style={{ fontSize: 13, color: '#4CAF50', fontWeight: 700 }}>Score: {score}/{isAnswered ? current + 1 : current}</span>
      </div>
      <div className="progress-bar" style={{ marginBottom: 16 }}>
        <div className="progress-fill" style={{ width: `${progress}%`, background: info.color }} />
      </div>

      {/* Exercise type badge */}
      <span className="chip" style={{ background: info.color, color: 'white', border: 'none', marginBottom: 12, display: 'inline-flex' }}>
        {exercise.type}
      </span>

      <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 16, lineHeight: 1.5 }}>{exercise.question}</h3>

      {/* Exercise content by type */}
      {exercise.type === ExerciseType.MULTIPLE_CHOICE && exercise.options && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {exercise.options.map((opt, i) => (
            <div key={i}
              className={`option-card ${selected === opt ? 'selected' : ''} ${isAnswered ? (opt === exercise.correctAnswer ? 'correct' : selected === opt ? 'wrong' : '') : ''}`}
              onClick={() => !isAnswered && setSelected(opt)}>
              <div style={{
                width: 22, height: 22, borderRadius: '50%', border: '2px solid var(--border)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                background: selected === opt ? info.color : 'transparent',
                borderColor: selected === opt ? info.color : 'var(--border)'
              }}>
                {selected === opt && <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'white' }} />}
              </div>
              <span style={{ fontSize: 15, fontWeight: 500 }}>{opt}</span>
              {isAnswered && opt === exercise.correctAnswer && <Check size={18} color="#4CAF50" style={{ marginLeft: 'auto' }} />}
              {isAnswered && selected === opt && opt !== exercise.correctAnswer && <X size={18} color="#f44336" style={{ marginLeft: 'auto' }} />}
            </div>
          ))}
        </div>
      )}

      {(exercise.type === ExerciseType.FILL_IN_BLANK || exercise.type === ExerciseType.TYPE_ANSWER || exercise.type === ExerciseType.CORRECT_MISTAKE) && (
        <input className="text-input" placeholder={exercise.type === ExerciseType.CORRECT_MISTAKE ? 'Type the corrected sentence...' : 'Type your answer...'}
          value={textInput} onChange={e => setTextInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && canCheck() && checkAnswer()}
          disabled={isAnswered}
          style={{ marginBottom: 12 }} />
      )}

      {exercise.type === ExerciseType.MATCH_TRANSLATION && exercise.matchPairs && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {exercise.matchPairs.map(([left], i) => (
              <div key={i}
                className={`match-card ${selectedLeft === i ? 'selected' : ''} ${matchedPairs.has(i) ? 'matched' : ''}`}
                onClick={() => handleSelectLeft(i)}>
                {left}
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {exercise.matchPairs.map(([, right], i) => (
              <div key={i}
                className={`match-card ${selectedRight === i ? 'selected' : ''} ${matchedPairs.has(i) ? 'matched' : ''}`}
                onClick={() => handleSelectRight(i)}>
                {right}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Feedback */}
      {isAnswered && (
        <div className={isCorrect ? 'feedback-correct' : 'feedback-wrong'} style={{ marginTop: 16, animation: 'fadeIn 0.3s ease' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
            {isCorrect ? <Check size={20} color="#4CAF50" /> : <X size={20} color="#f44336" />}
            <span style={{ fontWeight: 700, color: isCorrect ? '#4CAF50' : '#f44336' }}>
              {isCorrect ? 'Correct!' : 'Incorrect'}
            </span>
          </div>
          <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{exercise.explanation}</p>
          {!isCorrect && (
            <p style={{ fontSize: 13, color: '#4CAF50', marginTop: 4 }}>Correct answer: {exercise.correctAnswer}</p>
          )}
        </div>
      )}

      {/* Action button */}
      <button
        className={`btn btn-primary btn-full ${!canCheck() && !isAnswered ? 'btn-disabled' : ''}`}
        style={{ marginTop: 16 }}
        onClick={isAnswered ? nextQuestion : checkAnswer}>
        {isAnswered ? (current + 1 >= total ? 'See Results' : 'Next Question') : 'Check Answer'}
      </button>
    </div>
  );
}
