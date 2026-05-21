import { useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { LESSONS } from "../data/lessons";
import LessonCard from "../components/LessonCard";
import { PlayIcon } from "../components/Icons";
import { getAllProgress } from "../lib/progress";
import type { CefrLevel, Lesson } from "../types";

const LEVEL_OPTIONS: Array<CefrLevel | "All"> = ["All", "A1", "A2", "B1", "B2", "C1"];

const LEVEL_NAMES: Record<CefrLevel, string> = {
  A1: "Beginner",
  A2: "Elementary",
  B1: "Intermediate",
  B2: "Upper Intermediate",
  C1: "Advanced",
};

export default function HomePage() {
  const [params, setParams] = useSearchParams();
  const level = (params.get("level") ?? "All") as CefrLevel | "All";
  const query = (params.get("q") ?? "").toLowerCase();

  const filtered = useMemo(() => {
    return LESSONS.filter((l) => {
      if (level !== "All" && l.level !== level) return false;
      if (!query) return true;
      const hay = [
        l.title,
        l.titleEn,
        l.summary,
        l.text,
        l.tags.join(" "),
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(query);
    });
  }, [level, query]);

  function setLevel(next: CefrLevel | "All") {
    const newParams = new URLSearchParams(params);
    if (next === "All") newParams.delete("level");
    else newParams.set("level", next);
    setParams(newParams, { replace: true });
  }

  const showRails = level === "All" && !query;

  // Hero lesson — the first lesson of the new Deutsch-Meister Core schema,
  // falling back to the first lesson overall if the flagship doesn't exist.
  const heroLesson: Lesson =
    LESSONS.find((l) => l.id === "a1-greetings") ?? LESSONS[0];

  // Continue learning: lessons the user has visited recently.
  const continueLessons = useMemo(() => {
    const all = getAllProgress();
    const visited = Object.entries(all)
      .sort(([, a], [, b]) => b.lastVisited - a.lastVisited)
      .map(([id]) => LESSONS.find((l) => l.id === id))
      .filter((l): l is Lesson => !!l)
      .slice(0, 12);
    return visited;
  }, []);

  // Deutsch-Meister Core rail: lessons that use the new schema fields.
  const dmCoreLessons = useMemo(
    () =>
      LESSONS.filter(
        (l) =>
          (l.roleplays && l.roleplays.length > 0) ||
          (l.compoundNouns && l.compoundNouns.length > 0),
      ),
    [],
  );

  // Group lessons by level for the per-level rails.
  const byLevel = useMemo(() => {
    const groups: Record<CefrLevel, Lesson[]> = {
      A1: [],
      A2: [],
      B1: [],
      B2: [],
      C1: [],
    };
    for (const lesson of LESSONS) {
      groups[lesson.level].push(lesson);
    }
    return groups;
  }, []);

  return (
    <div>
      {showRails && <HeroFeature lesson={heroLesson} />}

      <div className="chip-row home-chips" role="tablist" aria-label="Filter by level">
        {LEVEL_OPTIONS.map((opt) => (
          <button
            key={opt}
            className={`chip${opt === level ? " active" : ""}`}
            onClick={() => setLevel(opt)}
            role="tab"
            aria-selected={opt === level}
          >
            {opt === "All" ? "All levels" : opt}
          </button>
        ))}
        <button
          className={`chip${query ? " active" : ""}`}
          disabled={!query}
          onClick={() => {
            const newParams = new URLSearchParams(params);
            newParams.delete("q");
            setParams(newParams, { replace: true });
          }}
          title="Clear search"
        >
          {query ? `Search: "${query}" ✕` : "Search"}
        </button>
      </div>

      {!showRails ? (
        filtered.length === 0 ? (
          <div style={{ padding: 32, color: "var(--yt-text-dim)" }}>
            No lessons match your filters. Try removing the search or picking a
            different level.
          </div>
        ) : (
          <div className="lesson-grid">
            {filtered.map((l) => (
              <LessonCard key={l.id} lesson={l} />
            ))}
          </div>
        )
      ) : (
        <>
          {continueLessons.length > 0 && (
            <Rail title="Continue learning" lessons={continueLessons} />
          )}

          {dmCoreLessons.length > 0 && (
            <Rail
              title="Deutsch-Meister Core"
              lessons={dmCoreLessons}
              link={{ to: "/curriculum", label: "About the program →" }}
            />
          )}

          {(["A1", "A2", "B1", "B2", "C1"] as CefrLevel[]).map((lvl) => (
            <Rail
              key={lvl}
              title={`${lvl} · ${LEVEL_NAMES[lvl]}`}
              lessons={byLevel[lvl]}
              link={{
                to: `/?level=${lvl}`,
                label: "See all →",
              }}
              emptyText={
                lvl === "C1"
                  ? "C1 content is coming soon — explore the curriculum roadmap."
                  : undefined
              }
            />
          ))}
        </>
      )}
    </div>
  );
}

function HeroFeature({ lesson }: { lesson: Lesson }) {
  const posterClass = `hero-poster thumb-bg-${lesson.level.toLowerCase()}`;
  return (
    <section className="hero" aria-label="Featured lesson">
      <div className="hero-body">
        <span className="hero-eyebrow">Featured Lesson</span>
        <span className="hero-level">{lesson.level} · {LEVEL_NAMES[lesson.level]}</span>
        <h1 className="hero-title">{lesson.title}</h1>
        <p className="hero-subtitle">{lesson.titleEn}</p>
        <p className="hero-summary">{lesson.summary}</p>
        <div className="hero-actions">
          <Link to={`/lesson/${lesson.id}`} className="hero-play">
            <PlayIcon width={18} height={18} /> Watch now
          </Link>
          <Link to="/curriculum" className="hero-secondary">
            View curriculum
          </Link>
        </div>
      </div>
      <div className="hero-art" aria-hidden>
        <Link to={`/lesson/${lesson.id}`} className={posterClass}>
          <span className="hero-poster-title">{lesson.title}</span>
        </Link>
      </div>
    </section>
  );
}

interface RailProps {
  title: string;
  lessons: Lesson[];
  link?: { to: string; label: string };
  emptyText?: string;
}

function Rail({ title, lessons, link, emptyText }: RailProps) {
  return (
    <section className="rail-section">
      <header className="rail-section-head">
        <h2 className="rail-section-title">{title}</h2>
        {link && (
          <Link to={link.to} className="rail-section-link">
            {link.label}
          </Link>
        )}
      </header>
      {lessons.length === 0 ? (
        <div className="rail-empty">
          {emptyText ?? "No lessons yet — check back soon."}
        </div>
      ) : (
        <div className="rail-scroll">
          {lessons.map((l) => (
            <LessonCard key={l.id} lesson={l} />
          ))}
        </div>
      )}
    </section>
  );
}
