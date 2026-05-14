import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { LESSONS } from "../data/lessons";
import LessonCard from "../components/LessonCard";
import AudioPlayer from "../components/AudioPlayer";
import ExerciseRunner from "../components/ExerciseRunner";
import { speakGerman } from "../lib/tts";
import { markVisited } from "../lib/progress";
import { lessonDuration, lessonWordCount, shuffleSeed } from "../lib/format";
import { CheckIcon, PlayCircleIcon, SpeakerIcon } from "../components/Icons";

function splitSentences(text: string): string[] {
  return text
    .split(/(?<=[.!?])\s+|\n+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0);
}

export default function LessonPage() {
  const { id } = useParams<{ id: string }>();
  const lesson = LESSONS.find((l) => l.id === id);
  const [currentSentence, setCurrentSentence] = useState(-1);
  const [showTranslation, setShowTranslation] = useState(false);

  const sentences = useMemo(
    () => (lesson ? splitSentences(lesson.text) : []),
    [lesson],
  );

  const related = useMemo(
    () =>
      lesson
        ? shuffleSeed(
            LESSONS.filter((l) => l.id !== lesson.id),
            lesson.id,
          ).slice(0, 6)
        : [],
    [lesson],
  );

  useEffect(() => {
    if (!lesson) return;
    markVisited(lesson.id, lesson.exercises.length);
  }, [lesson]);

  if (!lesson) {
    return (
      <div style={{ padding: 32 }}>
        <h2>Lesson not found</h2>
        <Link to="/" className="pill primary">
          ← Back to home
        </Link>
      </div>
    );
  }

  const duration = lessonDuration(lesson);
  const words = lessonWordCount(lesson.text);
  const currentText =
    currentSentence >= 0 && currentSentence < sentences.length
      ? sentences[currentSentence]
      : sentences[0] ?? "";

  return (
    <div className="watch">
      <div>
        <div className="player">
          <div
            className={`player-stage thumb-bg-${lesson.level.toLowerCase()}`}
          >
            <div className="player-text">{currentText}</div>
          </div>
          <AudioPlayer
            text={lesson.text}
            onSentenceChange={setCurrentSentence}
          />
        </div>

        <h1 className="lesson-title">{lesson.title}</h1>

        <div className="lesson-meta-row">
          <div className="channel-pill">
            <div className="channel-avatar">DT</div>
            <div>
              <div className="channel-name">DeutschTube</div>
              <div className="channel-sub">
                Level {lesson.level} · {words} words · {duration} listen
              </div>
            </div>
          </div>
          <div className="action-pills">
            <button
              className={`pill${showTranslation ? " primary" : ""}`}
              onClick={() => setShowTranslation((v) => !v)}
            >
              <CheckIcon width={16} height={16} />
              {showTranslation ? "Hide translation" : "Show translation"}
            </button>
            <a
              className="pill"
              href={`#exercises-${lesson.id}`}
              aria-label="Jump to exercises"
            >
              <PlayCircleIcon width={16} height={16} />
              Exercises ({lesson.exercises.length})
            </a>
          </div>
        </div>

        <div className="description">
          <div className="description-head">
            {lesson.titleEn} · {lesson.tags.join(" · ")}
          </div>
          {lesson.summary}
        </div>

        <h2 className="section-title">Text</h2>
        <div className="text-pane">
          {sentences.map((s, i) => (
            <span
              key={i}
              className={`sentence${i === currentSentence ? " active" : ""}`}
              onClick={() => speakGerman(s)}
              title="Click to hear this sentence"
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  speakGerman(s);
                }
              }}
            >
              {s}
              {i < sentences.length - 1 ? " " : ""}
            </span>
          ))}
        </div>

        {showTranslation && lesson.translation && (
          <div className="translation">{lesson.translation}</div>
        )}

        <h2 className="section-title">Vocabulary</h2>
        <div className="vocab-table">
          {lesson.vocabulary.map((v, i) => (
            <div className="vocab-row" key={i}>
              <span className="vocab-de">{v.de}</span>
              <span className="vocab-en">{v.en}</span>
              <button
                className="vocab-listen"
                aria-label={`Hear ${v.de}`}
                onClick={() => speakGerman(v.de)}
              >
                <SpeakerIcon width={18} height={18} />
              </button>
            </div>
          ))}
        </div>

        <h2 className="section-title" id={`exercises-${lesson.id}`}>
          Exercises
        </h2>
        <ExerciseRunner
          lessonId={lesson.id}
          exercises={lesson.exercises}
        />

        {lesson.sourceCredit && (
          <p
            style={{
              marginTop: 24,
              fontSize: 12,
              color: "var(--yt-text-muted)",
            }}
          >
            {lesson.sourceCredit}
          </p>
        )}
      </div>

      <aside>
        <h2 className="section-title" style={{ marginTop: 0 }}>
          Up next
        </h2>
        <div className="rail">
          {related.map((l) => (
            <LessonCard key={l.id} lesson={l} variant="rail" />
          ))}
        </div>
      </aside>
    </div>
  );
}
