import { useMemo, useState } from "react";
import { RESOURCES } from "../data/resources";
import { ExternalIcon } from "../components/Icons";
import type { CefrLevel } from "../types";

const LEVELS: Array<CefrLevel | "All"> = ["All", "A1", "A2", "B1", "B2", "C1"];

export default function ResourcesPage() {
  const [level, setLevel] = useState<CefrLevel | "All">("All");

  const items = useMemo(() => {
    if (level === "All") return RESOURCES;
    return RESOURCES.filter((r) => r.levels.includes(level as CefrLevel));
  }, [level]);

  return (
    <div>
      <h1
        style={{
          fontSize: 22,
          marginTop: 8,
          marginBottom: 4,
        }}
      >
        Other great places to learn German
      </h1>
      <p style={{ color: "var(--yt-text-dim)", maxWidth: 760, marginTop: 0 }}>
        DeutschTube is a small, original library. To get really good, mix this
        with content from teachers, broadcasters and communities across the
        web. Every link below is free or freemium and worth a look.
      </p>

      <div className="chip-row" style={{ marginTop: 8 }}>
        {LEVELS.map((lvl) => (
          <button
            key={lvl}
            className={`chip${level === lvl ? " active" : ""}`}
            onClick={() => setLevel(lvl)}
          >
            {lvl === "All" ? "All levels" : lvl}
          </button>
        ))}
      </div>

      <div className="resource-grid">
        {items.map((r) => (
          <div className="resource-card" key={r.id}>
            <h3>{r.name}</h3>
            <p>{r.description}</p>
            <div className="resource-pills">
              {r.levels.map((lvl) => (
                <span className={`tag-pill lvl-${lvl}`} key={lvl}>
                  {lvl}
                </span>
              ))}
              {r.formats.map((f) => (
                <span className="tag-pill" key={f}>
                  {f}
                </span>
              ))}
              {r.free && <span className="tag-pill">free</span>}
            </div>
            <a
              className="resource-cta"
              href={r.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open site <ExternalIcon width={14} height={14} />
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
