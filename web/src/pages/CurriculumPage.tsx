import { Link } from "react-router-dom";
import { CURRICULUM, EVALUATION_LOGIC } from "../data/curriculum";
import { LESSONS } from "../data/lessons";

export default function CurriculumPage() {
  return (
    <div className="curriculum-page">
      <h1 className="page-title">A1 – C1 Curriculum Roadmap</h1>
      <p className="page-sub">
        Deutsch-Meister Core is organized around the Common European
        Framework of Reference. Each level has a primary grammatical focus
        and a target real-world ability.
      </p>

      <div className="curriculum-grid">
        {CURRICULUM.map((lvl) => {
          const count = LESSONS.filter((l) => l.level === lvl.level).length;
          return (
            <article
              key={lvl.level}
              className={`curriculum-card thumb-bg-${lvl.level.toLowerCase()}`}
            >
              <header className="curriculum-card-head">
                <span className="curriculum-level">{lvl.level}</span>
                <span className="curriculum-name">{lvl.name}</span>
              </header>
              <p className="curriculum-focus">{lvl.focus}</p>
              <ul className="curriculum-examples">
                {lvl.examples.map((e) => (
                  <li key={e}>{e}</li>
                ))}
              </ul>
              <div className="curriculum-card-foot">
                <span className="curriculum-count">
                  {count} lesson{count === 1 ? "" : "s"} available
                </span>
                <Link to={`/?level=${lvl.level}`} className="pill">
                  Browse {lvl.level}
                </Link>
              </div>
            </article>
          );
        })}
      </div>

      <h2 className="section-title">{EVALUATION_LOGIC.title}</h2>
      <div className="evaluation-card">
        {EVALUATION_LOGIC.body.map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </div>
    </div>
  );
}
