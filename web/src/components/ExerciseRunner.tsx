import { useMemo, useState } from "react";
import type { Exercise } from "../types";
import { recordExerciseResult } from "../lib/progress";

interface ExerciseRunnerProps {
  lessonId: string;
  exercises: Exercise[];
}

interface AnswerState {
  status: "unanswered" | "correct" | "wrong";
  selected?: number | string | boolean;
}

export default function ExerciseRunner({
  lessonId,
  exercises,
}: ExerciseRunnerProps) {
  const total = exercises.length;
  const [answers, setAnswers] = useState<Record<string, AnswerState>>(() =>
    Object.fromEntries(
      exercises.map((e) => [e.id, { status: "unanswered" } as AnswerState]),
    ),
  );

  const completed = useMemo(
    () => Object.values(answers).filter((a) => a.status !== "unanswered").length,
    [answers],
  );
  const correctCount = useMemo(
    () => Object.values(answers).filter((a) => a.status === "correct").length,
    [answers],
  );

  function updateAnswer(id: string, next: AnswerState, correct: boolean) {
    // Guard against double-answering and against React StrictMode double-invoking
    // the setState updater (which would otherwise call recordExerciseResult twice).
    if (answers[id]?.status !== "unanswered") return;
    recordExerciseResult(lessonId, correct, total);
    setAnswers((prev) =>
      prev[id]?.status !== "unanswered" ? prev : { ...prev, [id]: next },
    );
  }

  return (
    <div className="exercises">
      {exercises.map((ex, i) => (
        <div className="exercise" key={ex.id}>
          <div className="exercise-q">
            <span style={{ color: "var(--yt-text-dim)" }}>
              {i + 1}/{total} ·{" "}
            </span>
            {renderQuestionLabel(ex)}
          </div>
          {ex.kind === "multiple_choice" && (
            <MultipleChoice
              exercise={ex}
              answer={answers[ex.id]}
              onAnswer={(selected, isCorrect) =>
                updateAnswer(
                  ex.id,
                  {
                    status: isCorrect ? "correct" : "wrong",
                    selected,
                  },
                  isCorrect,
                )
              }
            />
          )}
          {ex.kind === "true_false" && (
            <TrueFalse
              exercise={ex}
              answer={answers[ex.id]}
              onAnswer={(selected, isCorrect) =>
                updateAnswer(
                  ex.id,
                  {
                    status: isCorrect ? "correct" : "wrong",
                    selected,
                  },
                  isCorrect,
                )
              }
            />
          )}
          {ex.kind === "fill_blank" && (
            <FillBlank
              exercise={ex}
              answer={answers[ex.id]}
              onAnswer={(selected, isCorrect) =>
                updateAnswer(
                  ex.id,
                  {
                    status: isCorrect ? "correct" : "wrong",
                    selected,
                  },
                  isCorrect,
                )
              }
            />
          )}
        </div>
      ))}

      <div className="score-summary">
        <strong>
          {correctCount} / {total}
        </strong>
        <span style={{ color: "var(--yt-text-dim)" }}>
          {completed === 0
            ? "Try the quiz to track your progress."
            : completed < total
              ? `${completed} answered, ${total - completed} to go.`
              : correctCount === total
                ? "Sehr gut! Perfect score!"
                : "Quiz complete. Review the wrong answers and try again."}
        </span>
      </div>
    </div>
  );
}

function renderQuestionLabel(ex: Exercise) {
  if (ex.kind === "fill_blank") return ex.sentence.replace("___", "_____");
  if (ex.kind === "true_false") return ex.statement;
  return ex.question;
}

function MultipleChoice({
  exercise,
  answer,
  onAnswer,
}: {
  exercise: Extract<Exercise, { kind: "multiple_choice" }>;
  answer: AnswerState | undefined;
  onAnswer: (selected: number, isCorrect: boolean) => void;
}) {
  const locked = answer?.status !== "unanswered";
  return (
    <>
      <div className="options">
        {exercise.options.map((opt, idx) => {
          const isCorrect = idx === exercise.correctIndex;
          const isSelected = answer?.selected === idx;
          let cls = "option";
          if (locked && isCorrect) cls += " correct";
          if (locked && isSelected && !isCorrect) cls += " wrong";
          return (
            <button
              key={idx}
              className={cls}
              disabled={locked}
              onClick={() => onAnswer(idx, isCorrect)}
            >
              {opt}
            </button>
          );
        })}
      </div>
      {locked && exercise.explanation && (
        <div
          className={`feedback ${
            answer?.status === "correct" ? "good" : "bad"
          }`}
        >
          {exercise.explanation}
        </div>
      )}
    </>
  );
}

function TrueFalse({
  exercise,
  answer,
  onAnswer,
}: {
  exercise: Extract<Exercise, { kind: "true_false" }>;
  answer: AnswerState | undefined;
  onAnswer: (selected: boolean, isCorrect: boolean) => void;
}) {
  const locked = answer?.status !== "unanswered";
  function buttonClass(value: boolean) {
    const isCorrect = value === exercise.isTrue;
    const isSelected = answer?.selected === value;
    let cls = "option";
    if (locked && isCorrect) cls += " correct";
    if (locked && isSelected && !isCorrect) cls += " wrong";
    return cls;
  }
  return (
    <>
      <div className="tf-row">
        <button
          className={buttonClass(true)}
          disabled={locked}
          onClick={() => onAnswer(true, exercise.isTrue)}
        >
          Richtig (true)
        </button>
        <button
          className={buttonClass(false)}
          disabled={locked}
          onClick={() => onAnswer(false, !exercise.isTrue)}
        >
          Falsch (false)
        </button>
      </div>
      {locked && exercise.explanation && (
        <div
          className={`feedback ${
            answer?.status === "correct" ? "good" : "bad"
          }`}
        >
          {exercise.explanation}
        </div>
      )}
    </>
  );
}

function FillBlank({
  exercise,
  answer,
  onAnswer,
}: {
  exercise: Extract<Exercise, { kind: "fill_blank" }>;
  answer: AnswerState | undefined;
  onAnswer: (selected: string, isCorrect: boolean) => void;
}) {
  const [value, setValue] = useState(
    typeof answer?.selected === "string" ? answer.selected : "",
  );
  const locked = answer?.status !== "unanswered";

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (locked || !value.trim()) return;
    const normalized = value.trim().toLowerCase();
    const expected = exercise.answer.trim().toLowerCase();
    onAnswer(value.trim(), normalized === expected);
  }

  return (
    <>
      <form className="fill-blank" onSubmit={submit}>
        <input
          type="text"
          value={value}
          disabled={locked}
          placeholder="Type your answer"
          onChange={(e) => setValue(e.target.value)}
          aria-label="Your answer"
        />
        <div className="fill-blank-actions">
          <button
            type="submit"
            className="btn primary"
            disabled={locked || !value.trim()}
          >
            Check
          </button>
          {exercise.hint && !locked && (
            <span style={{ color: "var(--yt-text-dim)", fontSize: 13 }}>
              Hint: {exercise.hint}
            </span>
          )}
        </div>
      </form>
      {locked && (
        <div
          className={`feedback ${
            answer?.status === "correct" ? "good" : "bad"
          }`}
        >
          {answer?.status === "correct"
            ? "Richtig!"
            : `Correct answer: ${exercise.answer}`}
          {exercise.explanation ? ` — ${exercise.explanation}` : ""}
        </div>
      )}
    </>
  );
}
