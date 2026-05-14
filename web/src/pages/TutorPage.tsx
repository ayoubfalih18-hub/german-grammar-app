import { useState } from "react";
import { CopyIcon } from "../components/Icons";
import { TUTOR_EXAMPLE_EXCHANGE, TUTOR_SYSTEM_PROMPT } from "../data/tutor";

export default function TutorPage() {
  const [copied, setCopied] = useState(false);

  async function copyPrompt() {
    try {
      await navigator.clipboard.writeText(TUTOR_SYSTEM_PROMPT);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard API may be blocked in some embedded contexts. Fallback:
      // select the textarea content so the user can copy manually.
      const ta = document.getElementById(
        "tutor-prompt",
      ) as HTMLTextAreaElement | null;
      ta?.select();
    }
  }

  return (
    <div className="tutor-page">
      <h1 className="page-title">Conversational Tutor — System Prompt</h1>
      <p className="page-sub">
        This is the exact system prompt that runs Deutsch-Meister Core's
        conversational speaking and writing module. Copy it into the system
        message of any LLM-backed STT/TTS pipeline (OpenAI / Gemini /
        local Whisper + Llama, etc.).
      </p>

      <div className="prompt-card">
        <div className="prompt-card-head">
          <span className="prompt-card-title">tutor_system_prompt</span>
          <button
            className={`pill${copied ? " primary" : ""}`}
            onClick={copyPrompt}
            aria-label="Copy system prompt"
          >
            <CopyIcon width={16} height={16} />
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
        <textarea
          id="tutor-prompt"
          className="prompt-textarea"
          readOnly
          value={TUTOR_SYSTEM_PROMPT}
        />
      </div>

      <h2 className="section-title">Output format</h2>
      <p className="page-sub">
        Every model turn must consist of zero or more{" "}
        <code>&lt;correction&gt;</code> elements followed by exactly one{" "}
        <code>&lt;reply&gt;</code> element. The XML tags are the entire
        output — no markdown, no commentary.
      </p>

      <div className="example-exchange">
        <div className="example-row">
          <span className="example-label">Learner level</span>
          <span>{TUTOR_EXAMPLE_EXCHANGE.learnerLevel}</span>
        </div>
        <div className="example-row">
          <span className="example-label">Scenario</span>
          <span>{TUTOR_EXAMPLE_EXCHANGE.scenario}</span>
        </div>
        <div className="example-row">
          <span className="example-label">Learner says</span>
          <span className="example-de">
            {TUTOR_EXAMPLE_EXCHANGE.learnerSays}
          </span>
        </div>
        <div className="example-row">
          <span className="example-label">Model output</span>
          <pre className="example-output">
            {TUTOR_EXAMPLE_EXCHANGE.modelOutput}
          </pre>
        </div>
      </div>

      <h2 className="section-title">Behaviour rules</h2>
      <ul className="rule-list">
        <li>
          <strong>Corrections first.</strong> Any grammar, gender, case or
          verb-position error in the learner's last utterance is surfaced in a{" "}
          <code>&lt;correction/&gt;</code> tag with original, fixed, rule and
          CEFR tag attributes.
        </li>
        <li>
          <strong>Then reply.</strong> One <code>&lt;reply&gt;</code> in
          natural German, in character for the active roleplay scenario.
        </li>
        <li>
          <strong>Level-locked vocabulary.</strong> Only words at or below
          the learner's CEFR level, plus active grammar focus.
        </li>
        <li>
          <strong>B2 / C1 register.</strong> Every reply must contain at
          least one <em>Nomen-Verb-Verbindung</em> (e.g. "in Frage stellen",
          "zur Verfügung stehen"). C1 also requires one nominalization or
          one Partizipialkonstruktion per turn.
        </li>
        <li>
          <strong>STT/TTS conciseness.</strong> One to three sentences,
          under 35 German words — no bullet lists, no outer quotes.
        </li>
      </ul>
    </div>
  );
}
