import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { LESSONS } from "../data/lessons";
import LessonCard from "../components/LessonCard";
import type { CefrLevel } from "../types";

const LEVEL_OPTIONS: Array<CefrLevel | "All"> = ["All", "A1", "A2", "B1", "B2", "C1"];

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

  return (
    <div>
      <div className="chip-row" role="tablist" aria-label="Filter by level">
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

      {filtered.length === 0 ? (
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
      )}
    </div>
  );
}
