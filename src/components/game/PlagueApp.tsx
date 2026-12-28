import { useEffect, useState } from "react";
import { ART } from "@/game/data";
import { setMuted, unlockAudio } from "@/game/audio";
import { EMPTY, journeyStars, loadSave, persist, withStar, type Save } from "@/game/save";
import { Help } from "./Help";
import { Journey } from "./Journey";
import { MatchMode } from "./MatchMode";
import { OrderMode } from "./OrderMode";
import { Record } from "./Record";
import { useLanguage } from "@/game/i18n";
import { useA11y } from "@/game/a11y";
import { Label, Stars } from "./ui";

const TYPE_KEY = "ten-plagues-type";
const TYPE_MIN = -2;
const TYPE_MAX = 4;

function readTypeStep() {
  if (typeof localStorage === "undefined") return 0;
  const raw = Number(localStorage.getItem(TYPE_KEY));
  if (!Number.isFinite(raw)) return 0;
  return Math.min(TYPE_MAX, Math.max(TYPE_MIN, Math.round(raw)));
}

function applyTypeStep(step: number) {
  document.documentElement.style.fontSize = `${100 + step * 12.5}%`;
  try {
    localStorage.setItem(TYPE_KEY, String(step));
  } catch {
    /* private mode */
  }
}

type Mode = "title" | "journey" | "order" | "effect" | "gods" | "record" | "help";

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduced(media.matches);
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, []);
  return reduced;
}

export function PlagueApp() {
  useLanguage();
  useA11y();
  const [save, setSave] = useState<Save>(EMPTY);
  const [mode, setMode] = useState<Mode>("title");
  const [jump, setJump] = useState<number | null>(null);
  const [confirmErase, setConfirmErase] = useState(false);
  const [typeStep, setTypeStep] = useState(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    document.documentElement.style.setProperty("--title-art", `url("${ART.nile}")`);
    const step = readTypeStep();
    setTypeStep(step);
    applyTypeStep(step);
    const loaded = loadSave();
    setSave(loaded);
    setMuted(loaded.muted);
    const unlock = () => unlockAudio();
    window.addEventListener("pointerdown", unlock);
    return () => window.removeEventListener("pointerdown", unlock);
  }, []);

  function update(recipe: (current: Save) => Save) {
    setSave((current) => {
      const next = recipe(current);
      persist(next);
      setMuted(next.muted);
      return next;
    });
  }

  function changeType(next: number) {
    const step = Math.min(TYPE_MAX, Math.max(TYPE_MIN, next));
    setTypeStep(step);
    applyTypeStep(step);
  }

  function toggleMute() {
    update((current) => ({ ...current, muted: !current.muted }));
  }

  const total = journeyStars(save);
  const inProgress = save.step > 0 && !save.finished;

  return (
    <>
      {mode === "title" && (
        <main className="title-hero title-screen">
          <div className="title-tools">
            <button type="button" className="btn-ghost title-info" onClick={() => setMode("help")}>
              <Label>Info/Language</Label>
            </button>
            <div className="flex shrink-0 gap-2">
              <button
                type="button"
                className="type-btn"
                aria-label="Smaller text"
                disabled={typeStep <= TYPE_MIN}
                onClick={() => changeType(typeStep - 1)}
              >
                -A
              </button>
              <button
                type="button"
                className="type-btn"
                aria-label="Larger text"
                disabled={typeStep >= TYPE_MAX}
                onClick={() => changeType(typeStep + 1)}
              >
                +A
              </button>
            </div>
          </div>
          <div className="title-copy">
            <p className="kicker">Exodus 7–12</p>
            <h1 className="text-5xl leading-none text-papyrus">
              <Label>The Ten Plagues</Label>
            </h1>
            <p className="max-w-sm text-lg text-papyrus">
              <Label>
                Journey through Egypt from the Nile to the night of Passover. Follow the order of the plagues, see who was spared, and learn why & what was done on Passover night.
              </Label>
            </p>
            <p className="text-sm text-gold-2">
              <Label>The last night is the one that mattered.</Label>
            </p>
            <div className="flex flex-wrap items-center gap-3 text-sm text-gold-2">
              <span className="tabular-nums">
                {total} / 30 <Label>journey stars</Label>
              </span>
              {save.stars.order ? <Stars n={save.stars.order} /> : null}
            </div>
            <div className="flex flex-col gap-2">
              <button type="button" className="btn" onClick={() => { setJump(null); setMode("journey"); }}>
                <Label>
                  {inProgress
                    ? `Continue at plague ${Math.min(save.step, 10) || 1}`
                    : save.finished
                      ? "Walk through again"
                      : "Begin the journey"}
                </Label>
              </button>
              <button type="button" className="btn-line" onClick={() => setMode("order")}>
                <Label>Put the ten in order</Label>
                {save.stars.order ? <Stars n={save.stars.order} /> : null}
              </button>
              <button type="button" className="btn-line" onClick={() => setMode("effect")}>
                <Label>Match each plague to its effect</Label>
                {save.stars.effect ? <Stars n={save.stars.effect} /> : null}
              </button>
              <button type="button" className="btn-ghost" onClick={() => setMode("gods")}>
                <Label>Which gods were powerless?</Label>
                {save.stars.gods ? <Stars n={save.stars.gods} /> : null}
              </button>
              <button type="button" className="btn-ghost" onClick={() => setMode("record")}>
                <Label>Read the record</Label>
              </button>
              {(total > 0 || save.step > 0) && (
                <button
                  type="button"
                  className="btn-ghost"
                  onClick={() => {
                    if (!confirmErase) {
                      setConfirmErase(true);
                      return;
                    }
                    update(() => EMPTY);
                    setConfirmErase(false);
                  }}
                >
                  <Label>{confirmErase ? "Yes, erase this device’s progress" : "Start the record over"}</Label>
                </button>
              )}
            </div>
          </div>
        </main>
      )}

      {mode === "journey" && (
        <Journey
          start={jump ?? (save.finished ? 0 : save.step)}
          muted={save.muted}
          reduced={reduced}
          stars={save.stars}
          onToggleMute={toggleMute}
          onExit={() => {
            setJump(null);
            setMode("title");
          }}
          onOrder={() => setMode("order")}
          onMatch={() => setMode("effect")}
          onRecord={() => setMode("record")}
          onStar={(id, stars) => update((current) => withStar(current, `j${id}`, stars))}
          onStep={(step, finished) =>
            update((current) => ({ ...current, step, finished: finished || current.finished }))
          }
        />
      )}

      {mode === "order" && (
        <OrderMode
          muted={save.muted}
          best={save.stars.order ?? 0}
          onToggleMute={toggleMute}
          onExit={() => setMode("title")}
          onScore={(stars) => update((current) => withStar(current, "order", stars))}
        />
      )}

      {mode === "effect" && (
        <MatchMode
          kind="effect"
          muted={save.muted}
          best={save.stars.effect ?? 0}
          onToggleMute={toggleMute}
          onExit={() => setMode("title")}
          onScore={(stars) => update((current) => withStar(current, "effect", stars))}
        />
      )}

      {mode === "gods" && (
        <MatchMode
          kind="god"
          muted={save.muted}
          best={save.stars.gods ?? 0}
          onToggleMute={toggleMute}
          onExit={() => setMode("title")}
          onScore={(stars) => update((current) => withStar(current, "gods", stars))}
        />
      )}

      {mode === "record" && (
        <Record
          muted={save.muted}
          stars={save.stars}
          onToggleMute={toggleMute}
          onExit={() => setMode("title")}
          onPlay={(id) => {
            setJump(id);
            setMode("journey");
          }}
        />
      )}

      {mode === "help" && (
        <Help muted={save.muted} onToggleMute={toggleMute} onExit={() => setMode("title")} />
      )}
    </>
  );
}
