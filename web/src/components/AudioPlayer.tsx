import { useEffect, useMemo, useRef, useState } from "react";
import { PauseIcon, PlayIcon } from "./Icons";
import { isSpeechSupported, speakGerman, stopSpeaking } from "../lib/tts";
import { formatDuration } from "../lib/format";

interface AudioPlayerProps {
  text: string;
  onSentenceChange?: (index: number) => void;
  onPlayStateChange?: (isPlaying: boolean) => void;
}

function splitSentences(text: string): string[] {
  // Split on sentence-ending punctuation while keeping the punctuation; treat
  // single newlines as sentence breaks too so dialogue lines work nicely.
  return text
    .split(/(?<=[.!?])\s+|\n+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0);
}

export default function AudioPlayer({
  text,
  onSentenceChange,
  onPlayStateChange,
}: AudioPlayerProps) {
  const sentences = useMemo(() => splitSentences(text), [text]);
  const [playing, setPlaying] = useState(false);
  const [currentIdx, setCurrentIdx] = useState(-1);
  const [rate, setRate] = useState(0.95);
  const [autoStop, setAutoStop] = useState(false);
  const cancelledRef = useRef(false);
  // Refs mirror the latest rate/autoStop so async callbacks (onEnd, setTimeout)
  // never read a stale value captured in an earlier render's closure.
  const rateRef = useRef(rate);
  const autoStopRef = useRef(autoStop);

  const totalWords = useMemo(
    () => text.trim().split(/\s+/).filter(Boolean).length,
    [text],
  );
  const totalDuration = formatDuration(totalWords);
  const progress =
    currentIdx >= 0
      ? Math.round(((currentIdx + 1) / Math.max(sentences.length, 1)) * 100)
      : 0;

  useEffect(() => {
    return () => {
      cancelledRef.current = true;
      stopSpeaking();
    };
  }, []);

  useEffect(() => {
    rateRef.current = rate;
  }, [rate]);

  useEffect(() => {
    autoStopRef.current = autoStop;
  }, [autoStop]);

  useEffect(() => {
    onSentenceChange?.(currentIdx);
  }, [currentIdx, onSentenceChange]);

  useEffect(() => {
    onPlayStateChange?.(playing);
  }, [playing, onPlayStateChange]);

  function speakSentence(idx: number) {
    if (cancelledRef.current) return;
    if (idx >= sentences.length) {
      setPlaying(false);
      setCurrentIdx(-1);
      return;
    }
    setCurrentIdx(idx);
    speakGerman(sentences[idx], {
      rate: rateRef.current,
      onEnd: () => {
        if (cancelledRef.current) return;
        if (autoStopRef.current) {
          setPlaying(false);
          return;
        }
        speakSentence(idx + 1);
      },
    });
  }

  function handlePlay() {
    if (!isSpeechSupported()) return;
    if (playing) {
      stopSpeaking();
      setPlaying(false);
      return;
    }
    cancelledRef.current = false;
    setPlaying(true);
    const startIdx = currentIdx >= 0 && currentIdx < sentences.length ? currentIdx : 0;
    speakSentence(startIdx);
  }

  function handleRate() {
    const nextRate = rate >= 1.2 ? 0.7 : Number((rate + 0.15).toFixed(2));
    // Sync ref synchronously so the scheduled speakSentence below (and the
    // re-render's speakGerman call) uses the new rate even if React hasn't
    // flushed state yet.
    rateRef.current = nextRate;
    setRate(nextRate);
    if (playing) {
      stopSpeaking();
      setPlaying(false);
      setTimeout(() => {
        setPlaying(true);
        cancelledRef.current = false;
        speakSentence(currentIdx >= 0 ? currentIdx : 0);
      }, 30);
    }
  }

  if (!isSpeechSupported()) {
    return (
      <div className="player-controls" style={{ borderTop: "none" }}>
        <span style={{ fontSize: 13, color: "var(--yt-text-dim)" }}>
          Your browser doesn't support speech synthesis. Try the latest Chrome,
          Edge or Safari for German audio playback.
        </span>
      </div>
    );
  }

  const currentTime =
    currentIdx >= 0
      ? formatDuration(
          Math.round(
            (sentences.slice(0, currentIdx + 1).join(" ").trim().split(/\s+/)
              .length /
              Math.max(totalWords, 1)) *
              totalWords,
          ),
        )
      : "0:00";

  return (
    <div
      className="player-controls"
      style={{ ["--progress" as string]: `${progress}%` }}
    >
      <button
        className="play-btn"
        onClick={handlePlay}
        aria-label={playing ? "Pause" : "Play"}
      >
        {playing ? <PauseIcon /> : <PlayIcon />}
      </button>
      <div className="player-progress">
        <div className="player-progress-bar" />
      </div>
      <span className="player-time">
        {currentTime} / {totalDuration}
      </span>
      <button
        className={`player-toggle${autoStop ? " active" : ""}`}
        onClick={() => setAutoStop((v) => !v)}
        title="Stop after each sentence"
      >
        1×
      </button>
      <button
        className="player-toggle"
        onClick={handleRate}
        title="Playback speed"
      >
        {rate.toFixed(2)}×
      </button>
    </div>
  );
}
