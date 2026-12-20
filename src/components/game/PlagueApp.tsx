import { useEffect, useState } from "react";
import { ART, SOURCE } from "@/game/data";
import { setMuted, unlockAudio } from "@/game/audio";
import { EMPTY, journeyStars, loadSave, persist, withStar, type Save } from "@/game/save";
import { Journey } from "./Journey";
import { MatchMode } from "./MatchMode";
import { OrderMode } from "./OrderMode";
import { Record } from "./Record";
import { Stars } from "./ui";

type Mode = "title" | "journey" | "order" | "effect" | "gods" | "record";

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
  const [save, setSave] = useState<Save>(EMPTY);
  const [mode, setMode] = useState<Mode>("title");
  const [confirmErase, setConfirmErase] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    document.documentElement.style.setProperty("--title-art", `url("${ART.nile}")`);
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

  function toggleMute() {
    update((current) => ({ ...current, muted: !current.muted }));
  }

  const total = journeyStars(save);
  const inProgress = save.step > 0 && !save.finished;

  return (
    <>
      {mode === "title" && (
        <main className="title-hero flex min-h-dvh flex-col justify-end">
          <div className="mx-auto flex w-full max-w-lg flex-col gap-4 px-5 pb-10">
            <p className="kicker">Exodus 7–12</p>
            <h1 className="text-5xl leading-none text-papyrus">The Ten Plagues</h1>
            <p className="max-w-sm text-lg text-papyrus">
              Walk Egypt from the Nile to Passover night. Learn the order, who was spared, and why the blood
              had to be on the door.
            </p>
            <div className="flex flex-wrap items-center gap-3 text-sm text-gold-2">
              <span className="tabular-nums">{total} / 30 journey stars</span>
              {save.stars.order ? <Stars n={save.stars.order} /> : null}
            </div>
            <div className="flex flex-col gap-2">
              <button type="button" className="btn" onClick={() => setMode("journey")}>
                {inProgress ? `Continue at plague ${Math.min(save.step, 10) || 1}` : save.finished ? "Walk through again" : "Begin the journey"}
              </button>
              <button type="button" className="btn-line" onClick={() => setMode("order")}>
                Put the ten in order
              </button>
              <button type="button" className="btn-line" onClick={() => setMode("effect")}>
                Match each plague to its effect
              </button>
              <button type="button" className="btn-ghost" onClick={() => setMode("gods")}>
                Which gods were powerless?
              </button>
              <button type="button" className="btn-ghost" onClick={() => setMode("record")}>
                Read the record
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
                  {confirmErase ? "Yes, erase this device’s progress" : "Start the record over"}
                </button>
              )}
            </div>
            <p className="text-sm text-muted">{SOURCE}</p>
          </div>
        </main>
      )}

      {mode === "journey" && (
        <Journey
          start={save.finished ? 0 : save.step}
          muted={save.muted}
          reduced={reduced}
          stars={save.stars}
          onToggleMute={toggleMute}
          onExit={() => setMode("title")}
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
        />
      )}
    </>
  );
}
