import { useEffect, useRef, useState, type ReactNode } from "react";
import { ART } from "@/game/data";
import { sfx } from "@/game/audio";
import { Frame, Label, rate } from "./ui";
import { usePhrase } from "@/game/i18n";

export type PlayProps = {
  reduced: boolean;
  onSolved: (stars: 1 | 2 | 3) => void;
};

function Note({ children }: { children: string }) {
  return <p className="text-sm text-muted">{usePhrase(children)}</p>;
}

function NextStep({ children }: { children: ReactNode }) {
  return <div className="next-step">{children}</div>;
}

function Line({ children }: { children: string }) {
  return <>{usePhrase(children)}</>;
}

function useMiss() {
  const [miss, setMiss] = useState<string | null>(null);
  const timer = useRef(0);
  function flash(id: string) {
    setMiss(null);
    window.clearTimeout(timer.current);
    window.requestAnimationFrame(() => setMiss(id));
    timer.current = window.setTimeout(() => setMiss(null), 520);
  }
  return [miss, flash] as const;
}

export function BloodPlay({ reduced, onSolved }: PlayProps) {
  const [struck, setStruck] = useState(false);
  const [misses, setMisses] = useState(0);
  const [hinted, setHinted] = useState(false);
  const [shake, setShake] = useState(false);

  function strike(fromHint = false) {
    if (struck) return;
    if (fromHint) setHinted(true);
    sfx.strike();
    if (!reduced) setShake(true);
    setStruck(true);
  }

  return (
    <>
      <Frame
        src={struck ? ART.blood : ART.nile}
        alt={struck ? "The Nile turned to blood, with dead fish" : "The Nile at dawn, still water"}
        shake={shake}
      >
        {!struck && (
          <button type="button" className="strike-target" onClick={() => strike(false)}>
            <Label>Strike the Nile</Label>
          </button>
        )}
      </Frame>
      <div className="panel">
        <p>
          <Line>
            {struck
              ? "Aaron’s staff struck the water. The Nile, the canals, and the pools became blood. The fish died, and the river stank. No one could drink from it."
              : "In the morning Pharʹaoh is at the Nile. Tap the water — Aaron strikes it with his staff."}
          </Line>
        </p>
        {!struck && <Note>The Egyptian magicians imitated this sign. Pharʹaoh’s heart stayed hard.</Note>}
        <NextStep>
          {!struck ? (
            <div className="flex flex-wrap gap-2">
              <button type="button" className="btn" onClick={() => strike(false)}>
                <Label>Strike with the staff</Label>
              </button>
              <button
                type="button"
                className="btn-ghost"
                onClick={() => {
                  setMisses(1);
                  strike(true);
                }}
              >
                <Label>Hint</Label>
              </button>
            </div>
          ) : (
            <button type="button" className="btn" onClick={() => onSolved(rate(misses, hinted))}>
              <Label>What it showed</Label>
            </button>
          )}
        </NextStep>
      </div>
    </>
  );
}

const FROG_PLACES = [
  { id: "bed", label: "The beds" },
  { id: "oven", label: "The ovens" },
  { id: "bowl", label: "The kneading bowls" },
  { id: "house", label: "All through the houses" },
] as const;

export function FrogsPlay({ onSolved }: PlayProps) {
  const [found, setFound] = useState<string[]>([]);
  const [misses, setMisses] = useState(0);
  const [hinted, setHinted] = useState(false);
  const [note, setNote] = useState("Tap every place the account names. There is one claim that is wrong.");
  const [miss, flash] = useMiss();
  const done = found.length === FROG_PLACES.length;

  function tapPlace(id: string) {
    if (done || found.includes(id)) return;
    sfx.ok();
    setFound((f) => [...f, id]);
  }

  function tapWrong() {
    if (done) return;
    sfx.no();
    flash("wrong");
    setMisses((n) => n + 1);
    setNote("Not only the riverbank. The frogs came up into the houses — beds, ovens, and bowls.");
  }

  function hint() {
    setHinted(true);
    setFound(FROG_PLACES.map((p) => p.id));
    setNote("Beds, ovens, kneading bowls, and the houses themselves. Then the frogs died in heaps.");
  }

  return (
    <>
      <Frame src={ART.frogs} alt="Frogs covering an Egyptian house, oven, and courtyard" />
      <div className="panel">
        <p>
          <Line>
            {done ? "When the frogs died, Egypt piled them in heaps. The land stank." : note}
          </Line>
        </p>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {FROG_PLACES.map((place) => (
            <button
              key={place.id}
              type="button"
              className={found.includes(place.id) ? "choice good" : "choice"}
              onClick={() => tapPlace(place.id)}
              aria-pressed={found.includes(place.id)}
            >
              <Line>{place.label}</Line>
            </button>
          ))}
          <button type="button" className={miss === "wrong" ? "choice miss" : "choice"} onClick={tapWrong}>
            <Label>Only along the river, not indoors</Label>
          </button>
        </div>
        <NextStep>
          {done ? (
            <button type="button" className="btn" onClick={() => onSolved(rate(misses, hinted))}>
              <Label>What it showed</Label>
            </button>
          ) : (
            <button type="button" className="btn-ghost" onClick={hint}>
              <Label>Hint</Label>
            </button>
          )}
        </NextStep>
      </div>
    </>
  );
}

export function GnatsPlay({ reduced, onSolved }: PlayProps) {
  const [struck, setStruck] = useState(false);
  const [hinted, setHinted] = useState(false);

  function strike(fromHint = false) {
    if (struck) return;
    if (fromHint) setHinted(true);
    sfx.strike();
    setStruck(true);
  }

  return (
    <>
      <Frame src={ART.gnats} alt="Dust rising into a cloud of gnats over an Egyptian street">
        {struck && !reduced &&
          Array.from({ length: 18 }, (_, i) => (
            <span
              key={i}
              className="mote"
              style={{ left: `${(i * 53) % 100}%`, animationDelay: `${(i % 6) * 0.08}s` }}
            />
          ))}
      </Frame>
      <div className="panel">
        <p>
          <Line>
            {struck
              ? "The dust became gnats, small biting insects, on people and animals. The magicians failed. “This is the finger of God!”"
              : "Aaron is to strike the dust of the ground. The magicians of Egypt will not be able to copy what happens."}
          </Line>
        </p>
        <NextStep>
          {!struck ? (
            <div className="flex flex-wrap gap-2">
              <button type="button" className="btn" onClick={() => strike(false)}>
                <Label>Strike the dust</Label>
              </button>
              <button type="button" className="btn-ghost" onClick={() => strike(true)}>
                <Label>Hint</Label>
              </button>
            </div>
          ) : (
            <button type="button" className="btn" onClick={() => onSolved(rate(0, hinted))}>
              <Label>What it showed</Label>
            </button>
          )}
        </NextStep>
      </div>
    </>
  );
}

const SIGNS = [
  { id: "swarm", label: "Swarms struck here" },
  { id: "spared", label: "Israel was spared" },
] as const;

export function FliesPlay({ onSolved }: PlayProps) {
  const [picked, setPicked] = useState<(typeof SIGNS)[number]["id"] | null>(null);
  const [placed, setPlaced] = useState<Record<string, string>>({});
  const [misses, setMisses] = useState(0);
  const [hinted, setHinted] = useState(false);
  const [note, setNote] = useState("From this plague on, Jehovah set Goshen apart. Place both signs.");
  const [miss, flash] = useMiss();
  const done = placed.egypt === "swarm" && placed.goshen === "spared";

  function place(land: "egypt" | "goshen") {
    if (done) return;
    let sign = picked;
    if (!sign) {
      const left = SIGNS.map((item) => item.id).filter((id) => !Object.values(placed).includes(id));
      if (left.length === 1) sign = left[0];
      else {
        setNote("Choose a sign first, then tap Egypt or Goshen.");
        return;
      }
    }
    const correct = (land === "egypt" && sign === "swarm") || (land === "goshen" && sign === "spared");
    if (!correct) {
      sfx.no();
      flash(land);
      setMisses((n) => n + 1);
      setNote(
        land === "goshen"
          ? "Not Goshen. Israel lived there, and the flies did not."
          : "The swarms were on Egypt, not a sign that Egypt was spared.",
      );
      setPicked(null);
      return;
    }
    sfx.ok();
    setPlaced((p) => ({ ...p, [land]: sign }));
    setPicked(null);
    setNote("Right. The fourth plague drew a line Pharʹaoh could not ignore.");
  }

  function hint() {
    setHinted(true);
    setPlaced({ egypt: "swarm", goshen: "spared" });
    setNote("Flies on the houses of Egypt. None in Goshen.");
  }

  return (
    <>
      <Frame src={ART.flies} alt="Flies swarming an Egyptian house while Goshen’s tents stay quiet">
        <button
          type="button"
          className={`${placed.egypt ? "land left good" : "land left"}${miss === "egypt" ? " miss" : ""}`}
          onClick={() => place("egypt")}
        >
          <Label>Egypt</Label>
          {placed.egypt ? <Line> — swarms</Line> : ""}
        </button>
        <button
          type="button"
          className={`${placed.goshen ? "land right good" : "land right"}${miss === "goshen" ? " miss" : ""}`}
          onClick={() => place("goshen")}
        >
          <Label>Goshen</Label>
          {placed.goshen ? <Line> — spared</Line> : ""}
        </button>
      </Frame>
      <div className="panel">
        <p>
          <Line>{note}</Line>
        </p>
        <div className="flex flex-wrap gap-2">
          {SIGNS.map((sign) => (
            <button
              key={sign.id}
              type="button"
              className={picked === sign.id ? "chip on" : "chip"}
              onClick={() => setPicked(sign.id)}
              disabled={Object.values(placed).includes(sign.id)}
            >
              <Line>{sign.label}</Line>
            </button>
          ))}
        </div>
        <Note>Gadflies — large biting flies — filled Egyptian houses. The Bible calls the spared region the land of Goshen.</Note>
        <NextStep>
          {done ? (
            <button type="button" className="btn" onClick={() => onSolved(rate(misses, hinted))}>
              <Label>What it showed</Label>
            </button>
          ) : (
            <button type="button" className="btn-ghost" onClick={hint}>
              <Label>Hint</Label>
            </button>
          )}
        </NextStep>
      </div>
    </>
  );
}

export function LivestockPlay({ onSolved }: PlayProps) {
  const [marks, setMarks] = useState<Record<string, "died" | "lived" | undefined>>({});
  const [misses, setMisses] = useState(0);
  const [hinted, setHinted] = useState(false);
  const [note, setNote] = useState("A pestilence is coming on the livestock in the field. Mark each herd.");
  const [miss, flash] = useMiss();
  const done = marks.egypt === "died" && marks.israel === "lived";

  function mark(who: "egypt" | "israel", value: "died" | "lived") {
    if (done) return;
    const correct = (who === "egypt" && value === "died") || (who === "israel" && value === "lived");
    if (!correct) {
      sfx.no();
      flash(`${who}-${value}`);
      setMisses((n) => n + 1);
      setNote("Jehovah made a distinction. Not one of Israel’s animals died. The pestilence was on Egypt’s herds.");
      return;
    }
    sfx.ok();
    setMarks((m) => ({ ...m, [who]: value }));
  }

  return (
    <>
      <Frame src={ART.livestock} alt="Still herds in an Egyptian field, and a living flock beyond the canal" />
      <div className="panel">
        <p>
          <Line>
            {done
              ? "Horses, donkeys, camels, cattle, and flocks of the Egyptians died. Pharʹaoh sent men to look — Israel’s livestock were untouched."
              : note}
          </Line>
        </p>
        <HerdRow
          title="Egyptian horses, cattle, and flocks"
          value={marks.egypt}
          miss={miss}
          who="egypt"
          onDied={() => mark("egypt", "died")}
          onLived={() => mark("egypt", "lived")}
        />
        <HerdRow
          title="Israelite flocks in Goshen"
          value={marks.israel}
          miss={miss}
          who="israel"
          onDied={() => mark("israel", "died")}
          onLived={() => mark("israel", "lived")}
        />
        <NextStep>
          {done ? (
            <button type="button" className="btn" onClick={() => onSolved(rate(misses, hinted))}>
              <Label>What it showed</Label>
            </button>
          ) : (
            <button
              type="button"
              className="btn-ghost"
              onClick={() => {
                setHinted(true);
                setMarks({ egypt: "died", israel: "lived" });
              }}
            >
              <Label>Hint</Label>
            </button>
          )}
        </NextStep>
      </div>
    </>
  );
}

function HerdRow({
  title,
  value,
  miss,
  who,
  onDied,
  onLived,
}: {
  title: string;
  value: "died" | "lived" | undefined;
  miss: string | null;
  who: string;
  onDied: () => void;
  onLived: () => void;
}) {
  return (
    <div className="flex flex-col gap-2 rounded-xl border border-line bg-ink-2 p-3">
      <p className="font-medium">
        <Line>{title}</Line>
      </p>
      <div className="flex flex-wrap gap-2">
        <button type="button" className={miss === `${who}-died` ? "chip miss" : value === "died" ? "chip on" : "chip"} onClick={onDied}>
          <Label>Died in the pestilence</Label>
        </button>
        <button type="button" className={miss === `${who}-lived` ? "chip miss" : value === "lived" ? "chip on" : "chip"} onClick={onLived}>
          <Label>Not one died</Label>
        </button>
      </div>
    </div>
  );
}

export function SoresPlay({ reduced, onSolved }: PlayProps) {
  const [thrown, setThrown] = useState(false);
  const [hinted, setHinted] = useState(false);

  function toss(fromHint = false) {
    if (thrown) return;
    if (fromHint) setHinted(true);
    sfx.wind();
    setThrown(true);
  }

  return (
    <>
      <Frame src={ART.boils} alt="Hands throwing kiln ashes into the sun before a palace">
        {thrown && !reduced &&
          Array.from({ length: 16 }, (_, i) => (
            <span
              key={i}
              className="mote"
              style={{ left: `${(i * 19) % 100}%`, animationDelay: `${(i % 5) * 0.05}s`, animationDuration: "1.4s" }}
            />
          ))}
      </Frame>
      <div className="panel">
        <p>
          <Line>
            {thrown
              ? "The ashes became fine dust over Egypt. Sores broke out on people and on animals. The magicians could not stand before Moses."
              : "Take soot from a kiln and throw it toward the sky, in Pharʹaoh’s sight."}
          </Line>
        </p>
        <NextStep>
          {!thrown ? (
            <div className="flex flex-wrap gap-2">
              <button type="button" className="btn" onClick={() => toss(false)}>
                <Label>Throw the ashes</Label>
              </button>
              <button type="button" className="btn-ghost" onClick={() => toss(true)}>
                <Label>Hint</Label>
              </button>
            </div>
          ) : (
            <button type="button" className="btn" onClick={() => onSolved(rate(0, hinted))}>
              <Label>What it showed</Label>
            </button>
          )}
        </NextStep>
      </div>
    </>
  );
}

const OUTSIDE = [
  { id: "a", label: "Field servant" },
  { id: "b", label: "Cow" },
  { id: "c", label: "Sheep" },
  { id: "d", label: "Horse" },
  { id: "e", label: "Field servant" },
];

export function HailPlay({ reduced, onSolved }: PlayProps) {
  const [running, setRunning] = useState(false);
  const [left, setLeft] = useState(12);
  const [safe, setSafe] = useState<string[]>([]);
  const [fallen, setFallen] = useState(false);
  const [hinted, setHinted] = useState(false);
  const [nudge, setNudge] = useState(false);
  const leftRef = useRef(12);

  useEffect(() => {
    const timer = window.setTimeout(() => setRunning(true), 900);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!running || fallen) return;
    let raf = 0;
    let last = performance.now();
    let painted = 0;
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      leftRef.current -= dt;
      if (leftRef.current <= 0) {
        leftRef.current = 0;
        setLeft(0);
        setFallen(true);
        sfx.hail();
        return;
      }
      if (now - painted > 90) {
        painted = now;
        setLeft(leftRef.current);
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [running, fallen]);

  useEffect(() => {
    if (running && !fallen && safe.length === OUTSIDE.length) {
      setFallen(true);
      sfx.hail();
    }
  }, [safe, running, fallen]);

  function shelter(id: string) {
    if (fallen || safe.includes(id)) return;
    if (!running) setRunning(true);
    sfx.ok();
    setSafe((s) => [...s, id]);
  }

  function retry() {
    leftRef.current = 12;
    setRunning(false);
    setLeft(12);
    setSafe([]);
    setFallen(false);
    setHinted(false);
    setNudge(false);
    window.setTimeout(() => setRunning(true), 900);
  }

  function hint() {
    setHinted(true);
    setSafe(OUTSIDE.map((o) => o.id));
    setRunning(true);
  }

  const saved = safe.length;
  const stars: 1 | 2 | 3 = hinted ? 1 : saved === 5 ? 3 : saved >= 3 ? 2 : 1;

  return (
    <>
      <Frame src={ART.hail} alt="Hail and lightning over Egyptian fields, with shelter nearby">
        {fallen && !reduced &&
          Array.from({ length: 22 }, (_, i) => (
            <span
              key={i}
              className="hailstone"
              style={{ left: `${(i * 41) % 100}%`, animationDelay: `${(i % 8) * 0.07}s` }}
            />
          ))}
      </Frame>
      <div className="panel">
        <p>
          <Line>
            {fallen
              ? saved === 5
                ? "Everyone you warned got under shelter. Jehovah had said the hail would kill whatever stayed in the field. Goshen had no hail."
                : `${saved} of 5 made it inside. In Egypt, those who ignored Jehovah’s warning stayed out — and the hail struck them. Goshen was untouched.`
              : "Jehovah warns Egypt before the hail: bring servants and livestock in. You have a few seconds."}
          </Line>
        </p>
        {running && !fallen && (
          <div className="meter" aria-hidden>
            <span style={{ width: `${(left / 12) * 100}%` }} />
          </div>
        )}
        {running && !fallen && (
          <p className="tabular-nums text-sm text-gold">
            {left.toFixed(1)}
            <Line>s before the hail</Line>
          </p>
        )}
        <div className="flex flex-wrap gap-2">
          {OUTSIDE.map((item) => (
            <button
              key={item.id}
              type="button"
              className={safe.includes(item.id) ? "chip on" : "chip"}
              onClick={() => shelter(item.id)}
              disabled={fallen}
            >
              {safe.includes(item.id) ? (
                <>
                  <Line>{item.label}</Line>
                  <Line> — inside</Line>
                </>
              ) : (
                <Line>{item.label}</Line>
              )}
            </button>
          ))}
        </div>
        {nudge && !running && (
          <p className="text-sm text-gold">
            <Line>Give the warning first. Then bring each one under shelter.</Line>
          </p>
        )}
        <Note>Already inside: one household that feared Jehovah’s word. Goshen needs no shelter — the hail will not fall there.</Note>
        <NextStep>
          {!running && !fallen && (
            <div className="flex flex-wrap gap-2">
              <button type="button" className="btn" onClick={() => setRunning(true)}>
                <Label>The warning is given</Label>
              </button>
              <button type="button" className="btn-ghost" onClick={hint}>
                <Label>Hint</Label>
              </button>
            </div>
          )}
          {fallen && (
            <div className="flex flex-col gap-2">
              {saved < 5 && (
                <button type="button" className="btn-line" onClick={retry}>
                  <Label>Try the warning again</Label>
                </button>
              )}
              <button type="button" className="btn" onClick={() => onSolved(stars)}>
                <Label>What it showed</Label>
              </button>
            </div>
          )}
        </NextStep>
      </div>
    </>
  );
}

export function LocustsPlay({ onSolved }: PlayProps) {
  const [fill, setFill] = useState(0);
  const [done, setDone] = useState(false);
  const [hinted, setHinted] = useState(false);
  const holding = useRef(false);
  const fillRef = useRef(0);
  const doneRef = useRef(false);

  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (holding.current && !doneRef.current) {
        fillRef.current = Math.min(1, fillRef.current + dt / 2.3);
        setFill(fillRef.current);
        if (fillRef.current >= 1) {
          doneRef.current = true;
          setDone(true);
          sfx.ok();
        }
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  function gust() {
    if (doneRef.current) return;
    sfx.wind();
    fillRef.current = Math.min(1, fillRef.current + 0.34);
    setFill(fillRef.current);
    if (fillRef.current >= 1) {
      doneRef.current = true;
      setDone(true);
      sfx.ok();
    }
  }

  function hint() {
    setHinted(true);
    fillRef.current = 1;
    doneRef.current = true;
    setFill(1);
    setDone(true);
  }

  return (
    <>
      <Frame src={ART.locusts} alt="A locust swarm darkening the sky and stripping the fields" />
      <div className="panel">
        <p>
          <Line>
            {done
              ? "The east wind brought locusts until the land was dark with them. They ate everything green the hail had left. Later a west wind hurled them into the Red Sea."
              : "Send gusts of the east wind until the swarm arrives. A few taps are enough. You can also hold the wind. Nothing like it had come on Egypt before — or would again."}
          </Line>
        </p>
        <div className="meter" aria-valuenow={Math.round(fill * 100)} aria-valuemin={0} aria-valuemax={100} role="meter">
          <span style={{ width: `${fill * 100}%` }} />
        </div>
        <NextStep>
          {!done ? (
            <div className="flex flex-wrap gap-2">
              <button type="button" className="btn" onClick={gust}>
                <Label>Send a gust</Label>
              </button>
              <button
                type="button"
                className="btn-line"
                onPointerDown={() => {
                  holding.current = true;
                }}
                onPointerUp={() => {
                  holding.current = false;
                }}
                onPointerLeave={() => {
                  holding.current = false;
                }}
                onKeyDown={(e) => {
                  if (e.key === " " || e.key === "Enter") {
                    e.preventDefault();
                    holding.current = true;
                  }
                }}
                onKeyUp={(e) => {
                  if (e.key === " " || e.key === "Enter") holding.current = false;
                }}
              >
                <Label>Hold the east wind</Label>
              </button>
              <button type="button" className="btn-ghost" onClick={hint}>
                <Label>Hint</Label>
              </button>
            </div>
          ) : (
            <button type="button" className="btn" onClick={() => onSolved(rate(0, hinted))}>
              <Label>What it showed</Label>
            </button>
          )}
        </NextStep>
      </div>
    </>
  );
}

export function DarknessPlay({ onSolved }: PlayProps) {
  const [lit, setLit] = useState<string[]>([]);
  const [misses, setMisses] = useState(0);
  const [hinted, setHinted] = useState(false);
  const [note, setNote] = useState("Light only the homes in Goshen. Egypt’s lamps will not burn.");
  const [miss, flash] = useMiss();
  const goshen = ["g1", "g2", "g3"];
  const done = goshen.every((id) => lit.includes(id));

  function light(id: string, israel: boolean) {
    if (done) return;
    if (!israel) {
      sfx.no();
      flash(id);
      setMisses((n) => n + 1);
      setNote("That house is in Egypt. For three days no one could see another person or get up. The light is in Israel’s dwellings.");
      return;
    }
    if (lit.includes(id)) return;
    sfx.ok();
    setLit((list) => [...list, id]);
  }

  return (
    <>
      <Frame src={ART.darkness} alt="Thick darkness over Egypt, with Goshen’s houses glowing">
        <button type="button" className={miss === "e1" ? "lamp miss" : "lamp"} style={{ left: "16%", top: "72%" }} onClick={() => light("e1", false)} aria-label="Egyptian house, still dark">
          <span className="sr">Egypt</span>
        </button>
        <button type="button" className={miss === "e2" ? "lamp miss" : "lamp"} style={{ left: "30%", top: "78%" }} onClick={() => light("e2", false)} aria-label="Egyptian house, still dark">
          <span className="sr">Egypt</span>
        </button>
        {goshen.map((id, i) => (
          <button
            key={id}
            type="button"
            className={lit.includes(id) ? "lamp lit" : "lamp"}
            style={{ right: `${6 + i * 10}%`, top: `${58 + i * 8}%` }}
            onClick={() => light(id, true)}
            aria-label={`Light Goshen home ${i + 1}`}
          >
            <span className="sr">{lit.includes(id) ? "Lit" : "Light"}</span>
          </button>
        ))}
      </Frame>
      <div className="panel">
        <p>
          <Line>
            {done
              ? "Three days of darkness that could be felt. Egypt could not move. Israel had light where they lived."
              : note}
          </Line>
        </p>
        <div className="flex flex-wrap gap-2">
          {goshen.map((id, i) => (
            <button
              key={id}
              type="button"
              className={lit.includes(id) ? "chip on" : "chip"}
              onClick={() => light(id, true)}
            >
              {lit.includes(id) ? (
                <Label>{`Goshen home ${i + 1} — lit`}</Label>
              ) : (
                <Label>{`Light Goshen home ${i + 1}`}</Label>
              )}
            </button>
          ))}
          <button type="button" className={miss === "e1" ? "chip miss" : "chip"} onClick={() => light("e1", false)}>
            <Label>Egyptian house</Label>
          </button>
        </div>
        <NextStep>
          {done ? (
            <button type="button" className="btn" onClick={() => onSolved(rate(misses, hinted))}>
              <Label>What it showed</Label>
            </button>
          ) : (
            <button
              type="button"
              className="btn-ghost"
              onClick={() => {
                setHinted(true);
                setLit(goshen);
              }}
            >
              <Label>Hint — light Goshen</Label>
            </button>
          )}
        </NextStep>
      </div>
    </>
  );
}

const MARKS = ["lintel", "left", "right"] as const;
const MARK_LABEL: Record<(typeof MARKS)[number], string> = {
  lintel: "Lintel",
  left: "Left post",
  right: "Right post",
};

export function PassoverPlay({ reduced, onSolved }: PlayProps) {
  const [dipped, setDipped] = useState(false);
  const [marks, setMarks] = useState<string[]>([]);
  const [misses, setMisses] = useState(0);
  const [hinted, setHinted] = useState(false);
  const [passed, setPassed] = useState(false);
  const [note, setNote] = useState(
    "Dip the hyssop. Mark the lintel and both doorposts with the blood of a one-year-old male sheep or goat. Then let midnight come.",
  );
  const ready = dipped && MARKS.every((m) => marks.includes(m));
  const next = MARKS.find((m) => !marks.includes(m));
  const [miss, flash] = useMiss();

  function dip() {
    if (dipped) return;
    sfx.ok();
    setDipped(true);
    setNote("The hyssop is wet. Mark the lintel first — then both doorposts.");
  }

  function mark(id: (typeof MARKS)[number]) {
    if (!dipped) {
      sfx.no();
      flash(id);
      setMisses((n) => n + 1);
      setNote("Dip the bunch of hyssop in the bowl first.");
      return;
    }
    if (marks.includes(id)) return;
    sfx.ok();
    const nextMarks = [...marks, id];
    setMarks(nextMarks);
    const left = MARKS.filter((m) => !nextMarks.includes(m));
    setNote(left.length ? `Still needed: ${left.map((m) => MARK_LABEL[m]).join(", ")}.` : "All three are marked. Let midnight come.");
  }

  function midnight() {
    if (!ready) return;
    sfx.night();
    setPassed(true);
    setNote(
      "At midnight the destroyer passed through Egypt. He passed over this house. In every unmarked house the firstborn died — from Pharʹaoh’s house to the prisoner in the dungeon, and the firstborn of the livestock. Not one Israelite died.",
    );
  }

  function hint() {
    setHinted(true);
    setDipped(true);
    setMarks([...MARKS]);
    setNote("Bowl, lintel, left post, right post. That is the sign Jehovah gave.");
  }

  function zoneClass(id: (typeof MARKS)[number], base: string) {
    if (marks.includes(id)) return `${base} marked`;
    if (miss === id) return `${base} miss`;
    if (dipped && next === id) return `${base} next`;
    return base;
  }

  return (
    <>
      <Frame src={ART.door} alt="An Israelite doorway at night, bowl and hyssop ready, full moon above" door>
        <button
          type="button"
          className={dipped ? "zone zone-bowl ready" : "zone zone-bowl"}
          onClick={dip}
        >
          {dipped ? "" : <Label>Dip hyssop</Label>}
        </button>
        <button
          type="button"
          className={zoneClass("lintel", "zone zone-lintel")}
          onClick={() => mark("lintel")}
        >
          <Label>Lintel</Label>
        </button>
        <button
          type="button"
          className={zoneClass("left", "zone zone-left")}
          onClick={() => mark("left")}
        >
          <Label>Left post</Label>
        </button>
        <button
          type="button"
          className={zoneClass("right", "zone zone-right")}
          onClick={() => mark("right")}
        >
          <Label>Right post</Label>
        </button>
        {passed && !reduced && <div className="passover-light" />}
      </Frame>
      <div className="panel">
        <p>
          <Line>{note}</Line>
        </p>
        {dipped && !passed && next && (
          <p className="text-sm text-gold">
            <Label>Still needed:</Label> <Label>{MARK_LABEL[next]}</Label>
          </p>
        )}
        <Note>They were to roast it, eat it with unleavened bread, dressed, sandals on, staff in hand — ready to leave.</Note>
        <NextStep>
          {!passed ? (
            <div className="flex flex-col gap-2">
              {dipped && next && (
                <button type="button" className="btn-line" onClick={() => mark(next)}>
                  <Label>Mark</Label> <Label>{MARK_LABEL[next]}</Label>
                </button>
              )}
              {ready && (
                <button type="button" className="btn" onClick={midnight}>
                  <Label>Let midnight come</Label>
                </button>
              )}
              <button type="button" className="btn-ghost" onClick={hint}>
                <Label>Hint</Label>
              </button>
            </div>
          ) : (
            <>
              <blockquote className="font-display text-xl leading-snug text-gold-2">
                <Line>
                  “Get up, get out from among my people, you and the rest of the Israelites, and go, serve Jehovah. Take your flocks and your herds, and go.”
                </Line>
              </blockquote>
              <p className="text-sm text-muted">
                <Line>Exodus 12:31–32 — Pharʹaoh’s words that night.</Line>
              </p>
              <button type="button" className="btn" onClick={() => onSolved(rate(misses, hinted))}>
                <Label>What it showed</Label>
              </button>
            </>
          )}
        </NextStep>
      </div>
    </>
  );
}
