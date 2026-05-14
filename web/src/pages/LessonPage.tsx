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
          {lesson.grammarFocus && lesson.grammarFocus.length > 0 && (
            <div className="grammar-focus">
              <span className="grammar-focus-label">Grammar focus:</span>
              {lesson.grammarFocus.map((g) => (
                <span className="grammar-pill" key={g}>
                  {g}
                </span>
              ))}
            </div>
          )}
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
              <div className="vocab-main">
                <span className="vocab-de">{v.de}</span>
                {v.plural && v.plural !== "—" && (
                  <span className="vocab-plural">pl. {v.plural}</span>
                )}
              </div>
              <span className="vocab-en">{v.en}</span>
              <span className="vocab-example">{v.example ?? ""}</span>
              <button
                className="vocab-listen"
                aria-label={`Hear ${v.de}`}
                onClick={() => speakGerman(v.example ?? v.de)}
              >
                <SpeakerIcon width={18} height={18} />
              </button>
            </div>
          ))}
        </div>

        {lesson.roleplays && lesson.roleplays.length > 0 && (
          <>
            <h2 className="section-title">Roleplay</h2>
            {lesson.roleplays.map((rp) => (
              <article className="roleplay" key={rp.id}>
                <header className="roleplay-head">
                  <span className="roleplay-title">{rp.title}</span>
                  <span className="roleplay-roles">
                    You: {rp.userRole} · Partner: {rp.aiRole}
                  </span>
                </header>
                <p className="roleplay-context">{rp.context}</p>
                <div className="roleplay-script">
                  {rp.script.map((line, i) => (
                    <div
                      key={i}
                      className={`bubble bubble-${line.speaker.toLowerCase()}`}
                    >
                      <div className="bubble-speaker">{line.speaker}</div>
                      <div className="bubble-de">
                        {line.germanText}
                        <button
                          className="bubble-listen"
                          aria-label={`Hear ${line.germanText}`}
                          onClick={() => speakGerman(line.germanText)}
                        >
                          <SpeakerIcon width={14} height={14} />
                        </button>
                      </div>
                      <div className="bubble-en">
                        {line.englishTranslation}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="roleplay-targets">
                  <div className="roleplay-targets-title">
                    The tutor evaluates you on:
                  </div>
                  <ul>
                    {rp.evaluationTargets.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </>
        )}

        {lesson.compoundNouns && lesson.compoundNouns.length > 0 && (
          <>
            <h2 className="section-title">Compound nouns</h2>
            {lesson.compoundNouns.map((cn) => (
              <article className="compound-card" key={cn.compoundWord}>
                <div className="compound-word">
                  <button
                    className="compound-listen"
                    aria-label={`Hear ${cn.compoundWord}`}
                    onClick={() => speakGerman(cn.compoundWord)}
                  >
                    <SpeakerIcon width={16} height={16} />
                  </button>
                  {cn.compoundWord}
                </div>
                <div className="compound-split">
                  <div className="compound-part">
                    <div className="compound-part-de">{cn.part1}</div>
                    <div className="compound-part-en">{cn.part1Meaning}</div>
                  </div>
                  <div className="compound-plus" aria-hidden>
                    +
                  </div>
                  <div className="compound-part">
                    <div className="compound-part-de">{cn.part2}</div>
                    <div className="compound-part-en">{cn.part2Meaning}</div>
                  </div>
                </div>
                <p className="compound-logic">{cn.combinedLogic}</p>
              </article>
            ))}
          </>
        )}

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
