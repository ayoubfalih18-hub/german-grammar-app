import { Link } from "react-router-dom";
import type { Lesson } from "../types";
import { lessonDuration, lessonWordCount } from "../lib/format";

interface LessonCardProps {
  lesson: Lesson;
  variant?: "grid" | "rail";
}

export default function LessonCard({ lesson, variant = "grid" }: LessonCardProps) {
  const duration = lessonDuration(lesson);
  const words = lessonWordCount(lesson.text);
  const thumbClass = `thumb thumb-bg-${lesson.level.toLowerCase()}`;

  if (variant === "rail") {
    return (
      <Link to={`/lesson/${lesson.id}`} className="rail-card">
        <div className={`rail-thumb ${thumbClass}`}>
          <span className="thumb-level">{lesson.level}</span>
          <span className="thumb-duration">{duration}</span>
        </div>
        <div className="rail-info">
          <div className="rail-title">{lesson.title}</div>
          <div className="rail-meta">DeutschTube · {words} words</div>
          <div className="rail-meta">
            {lesson.exercises.length} exercises
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link to={`/lesson/${lesson.id}`} className="lesson-card">
      <div className={thumbClass}>
        <span className="thumb-level">{lesson.level}</span>
        <span className="thumb-title">{lesson.title}</span>
        <span className="thumb-duration">{duration}</span>
      </div>
      <div className="card-meta">
        <div className="card-avatar" aria-hidden>
          DT
        </div>
        <div className="card-info">
          <div className="card-title">{lesson.titleEn}</div>
          <div className="card-sub">DeutschTube · {words} words</div>
          <div className="card-meta-line">
            {lesson.exercises.length} exercises · {lesson.tags.slice(0, 2).join(", ")}
          </div>
        </div>
      </div>
    </Link>
  );
}
