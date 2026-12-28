import { useEffect, useState } from "react";
import { plagueById } from "@/game/locale";
import { useLanguage } from "@/game/i18n";
import { PLAGUES, shuffle } from "@/game/data";
import { sfx } from "@/game/audio";
import { Label, Stars, TopBar } from "./ui";

type Props = {
  muted: boolean;
  best: number;
  onToggleMute: () => void;
  onExit: () => void;
  onScore: (stars: 1 | 2 | 3) => void;
};

export function OrderMode({ muted, best, onToggleMute, onExit, onScore }: Props) {
  useLanguage();
  const [bank, setBank] = useState<number[] | null>(null);
  const [slots, setSlots] = useState<(number | null)[]>(Array.from({ length: 10 }, () => null));
  const [selected, setSelected] = useState<number | null>(null);
  const [wrong, setWrong] = useState<number[]>([]);
  const [checks, setChecks] = useState(0);
  const [cleared, setCleared] = useState(false);

  useEffect(() => {
    let ids = shuffle(PLAGUES.map((p) => p.id));
    if (ids.every((id, i) => id === i + 1)) ids = [...ids].reverse();
    setBank(ids);
  }, []);

  function place(index: number) {
    if (cleared) return;
    const occupant = slots[index];
    if (selected == null) {
      if (occupant == null) return;
      setSlots((prev) => prev.map((id, i) => (i === index ? null : id)));
      setBank((prev) => (prev ? [...prev, occupant] : [occupant]));
      setWrong([]);
      return;
    }
    setSlots((prev) => {
      const next = [...prev];
      next[index] = selected;
      return next;
    });
    if (occupant != null) {
      setBank((prev) => (prev ? prev.map((id) => (id === selected ? occupant : id)) : prev));
    } else {
      setBank((prev) => (prev ? prev.filter((id) => id !== selected) : prev));
    }
    setSelected(null);
    setWrong([]);
  }

  function check() {
    const misses = slots.map((id, i) => (id === i + 1 ? -1 : i)).filter((i) => i >= 0);
    const attempt = checks + 1;
    setChecks(attempt);
    if (misses.length === 0) {
      sfx.ok();
      setCleared(true);
      const stars: 1 | 2 | 3 = attempt === 1 ? 3 : attempt === 2 ? 2 : 1;
      onScore(stars);
      return;
    }
    sfx.no();
    setWrong(misses);
  }

  const filled = slots.every((id) => id != null);

  return (
    <div className="min-h-dvh">
      <TopBar title="Put them in order" onBack={onExit} muted={muted} onToggleMute={onToggleMute} />
      <div className="panel">
        <div className="flex items-center justify-between gap-3">
          <p>
            <Label>Tap a plague, then tap its place. The first is the Nile. The last is Passover night.</Label>
          </p>
          {best > 0 && <Stars n={best} />}
        </div>
        {!bank && (
          <p className="text-muted">
            <Label>Shuffling the plagues…</Label>
          </p>
        )}
        <div className="flex flex-wrap gap-2">
          {bank?.map((id) => (
            <button
              key={id}
              type="button"
              className={selected === id ? "chip on" : "chip"}
              onClick={() => setSelected((cur) => (cur === id ? null : id))}
            >
              {plagueById(id).short}
            </button>
          ))}
        </div>
        <ol className="flex flex-col gap-2">
          {slots.map((id, index) => (
            <li key={index}>
              <button
                type="button"
                className={
                  wrong.includes(index) ? "slot bad" : selected != null && id == null ? "slot on" : "slot"
                }
                onClick={() => place(index)}
              >
                <span className="num">{index + 1}</span>
                {wrong.includes(index) && (
                  <span className="big-x" aria-hidden="true">
                    ✕
                  </span>
                )}
                <span>
                  {id ? (
                    plagueById(id).short
                  ) : selected != null ? (
                    plagueById(selected).short
                  ) : (
                    <Label>Empty</Label>
                  )}
                  {cleared && id ? ` — ${plagueById(id).effect}` : ""}
                </span>
              </button>
            </li>
          ))}
        </ol>
        {wrong.length > 0 && !cleared && (
          <div className="text-sm text-crimson">
            <p>
              {wrong.length === 1 ? (
                <Label>One place is off.</Label>
              ) : (
                <>
                  {wrong.length} <Label>places are off.</Label>
                </>
              )}{" "}
              <Label>Tap a filled slot to take it back.</Label>
            </p>
            <ul className="mt-2 flex flex-col gap-1">
              {wrong.map((index) => (
                <li key={index}>
                  <Label>Place</Label> {index + 1} <Label>should be</Label> {plagueById(index + 1).short}.
                </li>
              ))}
            </ul>
          </div>
        )}
        {!cleared ? (
          <button type="button" className="btn" disabled={!filled} onClick={check}>
            <Label>Check the order</Label>
          </button>
        ) : (
          <>
            <p className="text-gold">
              <Label>In order — and from the flies onward, only Egypt was struck. Goshen was spared.</Label>
            </p>
            <Stars n={checks === 1 ? 3 : checks === 2 ? 2 : 1} />
            <button type="button" className="btn" onClick={onExit}>
              Back
            </button>
          </>
        )}
      </div>
    </div>
  );
}
