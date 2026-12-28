"use client";

import { useRef, useState } from "react";
import { ArrowUpRight, ChevronDown, Flame, Hammer, HardHat, House, Pause, Phone, PhoneCall, Play, Wrench, Zap } from "lucide-react";
import { demos } from "@/content/callDemos";
import styles from "./HomeCallPlayer.module.css";

const icons = {
  Heating: Flame,
  Plumbing: Wrench,
  Electrical: Zap,
  Roofing: House,
  Building: HardHat,
  Maintenance: Hammer,
  General: Phone,
};
const speeds = [1, 1.25, 1.5, 2];

function time(seconds: number) {
  return `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;
}

export function HomeCallPlayer() {
  const audio = useRef<HTMLAudioElement>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const [playing, setPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [speed, setSpeed] = useState(1);
  const [expanded, setExpanded] = useState(false);
  const [failed, setFailed] = useState(false);
  const demo = demos[selected ?? 0];
  const choosing = selected === null;

  async function play(player: HTMLAudioElement) {
    setFailed(false);
    try {
      await player.play();
    } catch (error) {
      // Switching trades can cancel the previous play request.
      if (!(error instanceof DOMException && error.name === "AbortError")) setFailed(true);
    }
  }

  function choose(index: number) {
    const player = audio.current;
    if (!player) return;
    if (selected === index) {
      if (player.paused) void play(player);
      else player.pause();
      return;
    }
    setSelected(index);
    setElapsed(0);
    player.src = demos[index].src;
    player.playbackRate = speed;
    void play(player);
  }

  function seek(seconds: number) {
    if (!audio.current) return;
    audio.current.currentTime = seconds;
    setElapsed(seconds);
  }

  return (
    <section id="listen" className={styles.demo} aria-labelledby="listen-heading">
      <audio
        ref={audio}
        onTimeUpdate={(e) => setElapsed(e.currentTarget.currentTime)}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setFailed(true)}
        onEnded={() => setElapsed(0)}
      />
      <div className={styles.panel} data-choosing={choosing}>
        <div className={styles.intro}>
          <svg aria-hidden="true" width="52" height="36" viewBox="0 0 52 36">
            {[6, 16, 29, 17, 9, 23, 11].map((height, i) => (
              <path key={i} d={`M${5 + 7 * i} ${18 - height / 2}v${height}`}
                stroke={i === 5 ? "#eda71b" : "currentColor"} strokeWidth="4" strokeLinecap="round" />
            ))}
          </svg>
          <h2 id="listen-heading">Hear your AI receptionist in action</h2>
          <p>Choose your trade and listen to a sample customer call.</p>
        </div>
        <div className={styles.trades} role="group" aria-label="Call examples">
          {demos.map(({ trade }, index) => {
            const Icon = icons[trade];
            return (
              <button key={trade} type="button" aria-pressed={selected === index} onClick={() => choose(index)}>
                <Icon size={18} strokeWidth={1.8} aria-hidden="true" />{trade}
              </button>
            );
          })}
        </div>
        <div className={styles.recording} inert={choosing}>
          <div className={styles.caption}>
            <h3>{demo.title}</h3>
            <span>Scripted demo with AI voices</span>
          </div>
          <div className={styles.player}>
            <button className={styles.play} type="button" onClick={() => choose(selected ?? 0)}
              aria-label={playing ? "Pause demo call" : "Play demo call"}>
              {playing ? <Pause fill="currentColor" /> : <Play fill="currentColor" />}
            </button>
            <span>{time(elapsed)}</span>
            <div className={styles.wave}>
              <svg viewBox="0 0 500 50" preserveAspectRatio="none" aria-hidden="true">
                {demo.peaks.map((height, i) => (
                  <rect key={i} x={i * 5} y={(50 - height) / 2} rx="1.5" width="3" height={height}
                    fill={i < elapsed / demo.duration * demo.peaks.length ? "var(--pine)" : "#9cb9ad"} />
                ))}
              </svg>
              <input
                type="range" min="0" max={demo.duration} step="0.1" value={elapsed}
                aria-label="Call playback position" aria-valuetext={`${time(elapsed)} of ${time(demo.duration)}`}
                onChange={(e) => seek(e.target.valueAsNumber)}
              />
            </div>
            <span>{time(demo.duration)}</span>
            <button type="button" className={styles.speed} aria-label={`Playback speed ${speed} times`}
              onClick={() => {
                const next = speeds[(speeds.indexOf(speed) + 1) % speeds.length];
                if (audio.current) audio.current.playbackRate = next;
                setSpeed(next);
              }}>{speed}×</button>
          </div>
          {failed && <p role="alert">Audio unavailable. You can read the transcript below.</p>}
          <ol id="call-transcript" data-compact={!choosing && !expanded} aria-label="Call transcript" className={styles.transcript}>
            {demo.lines.map(({ start, speaker, text }, i) => {
              const current = elapsed >= start && elapsed < (demo.lines[i + 1]?.start ?? demo.duration);
              return (
                <li key={start}>
                  <button type="button" aria-current={current ? "true" : undefined}
                    onClick={() => {
                      seek(start);
                      if (audio.current?.paused) void play(audio.current);
                    }}>
                    <span>{time(start)}</span>
                    <strong data-speaker={speaker}>{speaker}</strong>
                    <span>{text}</span>
                  </button>
                </li>
              );
            })}
          </ol>
          <button className={styles.expand} type="button" aria-expanded={expanded} aria-controls="call-transcript"
            onClick={() => setExpanded(!expanded)}>
            {expanded ? "Hide full transcript" : "Show full transcript"} <ChevronDown size={16} aria-hidden="true" />
          </button>
        </div>
        <a href="#business-search" className={styles.try} onClick={() => audio.current?.pause()}>
          <PhoneCall size={17} aria-hidden="true" /> Try it with your business <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
