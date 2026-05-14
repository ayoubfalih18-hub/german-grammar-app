import { Link } from "react-router-dom";

export default function AboutPage() {
  return (
    <article className="about-prose">
      <h1>About DeutschTube</h1>
      <p>
        DeutschTube is a small, YouTube-styled web app for practicing German.
        It's inspired by <a href="https://lingua.com/german/reading/">Lingua.com's</a>{" "}
        reading exercises and by the way teachers&nbsp;at Deutsche Welle,
        Goethe-Institut and Deutschlandfunk publish short, leveled texts with
        audio.
      </p>

      <h2>What's inside</h2>
      <ul>
        <li>
          A growing library of <strong>original short readings</strong> at
          A1, A2, B1 and B2 — each with a translation, vocabulary list and
          comprehension exercises.
        </li>
        <li>
          <strong>Audio for every text</strong> generated live in your browser
          via the Web Speech API, with adjustable speed and per-sentence
          replay.
        </li>
        <li>
          A curated <Link to="/resources">Resources hub</Link> linking out to
          DW, Lingua.com, Goethe-Institut, Slow German, Easy German and other
          high-quality teaching sites — the "data from multiple websites" part
          of the idea.
        </li>
        <li>
          <strong>Progress saved locally</strong> in your browser. No account,
          no tracking, no backend.
        </li>
      </ul>

      <h2>About the texts</h2>
      <p>
        All reading lessons on DeutschTube are <em>original</em>, written
        specifically for this site. We don't copy passages from other learning
        sites — that would create copyright issues. Instead, the curated
        Resources page is how we point you to material from other publishers,
        on their own websites.
      </p>

      <h2>Why "DeutschTube"?</h2>
      <p>
        Because the UI cribs heavily from YouTube — dark theme, top bar with
        search, sidebar with subscriptions and a watch page with an
        up-next rail — but the "videos" are reading lessons with audio.
      </p>

      <h2>Tech</h2>
      <p>
        Built with <code>Vite</code>, <code>React</code> and{" "}
        <code>TypeScript</code>. Audio is the browser's built-in{" "}
        <code>SpeechSynthesis</code> API, so quality depends on the German
        voices your OS ships. Chrome and Edge usually have a "Google Deutsch"
        voice that sounds pretty natural.
      </p>

      <p>
        <Link to="/" className="pill primary" style={{ display: "inline-flex" }}>
          ← Back to lessons
        </Link>
      </p>
    </article>
  );
}
