import { useEffect, useState, type ReactElement } from "react";
import { ART } from "@/game/data";
import { getPlagues, getSource, plagueById } from "@/game/locale";
import { useLanguage, currentLanguage } from "@/game/i18n";
import { speak, stopSpeak, useA11y } from "@/game/a11y";
import { sfx } from "@/game/audio";
import {
  BloodPlay,
  DarknessPlay,
  FliesPlay,
  FrogsPlay,
  GnatsPlay,
  HailPlay,
  LivestockPlay,
  LocustsPlay,
  PassoverPlay,
  SoresPlay,
  type PlayProps,
} from "./Interactions";
import { Frame, Label, Pips, Stars, TopBar } from "./ui";

const PLAYS: Record<number, (props: PlayProps) => ReactElement> = {
  1: BloodPlay,
  2: FrogsPlay,
  3: GnatsPlay,
  4: FliesPlay,
  5: LivestockPlay,
  6: SoresPlay,
  7: HailPlay,
  8: LocustsPlay,
  9: DarknessPlay,
  10: PassoverPlay,
};

type Props = {
  start: number;
  muted: boolean;
  reduced: boolean;
  stars: Record<string, number>;
  onToggleMute: () => void;
  onStar: (id: number, stars: 1 | 2 | 3) => void;
  onStep: (step: number, finished: boolean) => void;
  onExit: () => void;
  onOrder: () => void;
  onMatch: () => void;
  onRecord: () => void;
};

export function Journey({
  start,
  muted,
  reduced,
  stars,
  onToggleMute,
  onStar,
  onStep,
  onExit,
  onOrder,
  onMatch,
  onRecord,
}: Props) {
  useLanguage();
  const a11y = useA11y();
  const plagues = getPlagues();
  const [step, setStep] = useState(start);
  const [phase, setPhase] = useState<"play" | "lesson">("play");
  const [earned, setEarned] = useState<1 | 2 | 3>(3);
  const [picked, setPicked] = useState<string | null>(null);
  const [miss, setMiss] = useState(false);

  function go(next: number, finished = false) {
    setStep(next);
    setPhase("play");
    setPicked(null);
    setMiss(false);
    onStep(next, finished);
  }

  const plague = step >= 1 && step <= 10 ? plagueById(step) : null;
  const Play = plague ? PLAYS[plague.id] : null;
  const title = step === 0 ? "Before the plagues" : step === 11 ? "Let my people go" : (plague?.short ?? "");

  useEffect(() => {
    if (phase !== "lesson" || !plague || !a11y.read) return;
    speak(
      [plague.name, plague.lesson, plague.effect, plague.affected, `${plague.god}. ${plague.godNote}`].join(". "),
      currentLanguage(),
    );
    return () => stopSpeak();
  }, [phase, plague, a11y.read]);

  return (
    <div className="min-h-dvh">
      <TopBar
        title={title}
        onBack={onExit}
        muted={muted}
        onToggleMute={onToggleMute}
        trailing={step >= 1 && step <= 10 ? <Pips current={step} done={step - 1} /> : null}
      />

      {step === 0 && (
        <>
          <Frame src={ART.nile} alt="The Nile at dawn, before the plagues" />
          <div className="panel">
            <p className="kicker">Exodus 5–7</p>
            <h1 className="text-3xl text-papyrus">
              <Label>“Let my people go.”</Label>
            </h1>
            <p>
              <Label>
                The Israelites were slaves in Egypt. Jehovah sent Moses and Aaron to Pharʹaoh with one message: let Israel go, so that they could serve him in the wilderness. Pharʹaoh said he did not know Jehovah, and he would not let them go. He made the work harder.
              </Label>
            </p>
            <p>
              <Label>What did Jehovah tell Pharʹaoh to do?</Label>
            </p>
            <button
              type="button"
              className={picked === "go" ? "choice good" : "choice"}
              onClick={() => {
                sfx.ok();
                setPicked("go");
                setMiss(false);
              }}
            >
              <Label>Let my people go, so that they may serve me.</Label>
            </button>
            <button
              type="button"
              className="choice"
              onClick={() => {
                sfx.no();
                setPicked("no");
                setMiss(true);
              }}
            >
              <Label>Leave the gods of Egypt alone and stay slaves.</Label>
            </button>
            {miss && (
              <p className="text-sm text-crimson">
                <Label>
                  That is Pharʹaoh’s stubbornness, not Jehovah’s command. The message was release — so Israel could worship.
                </Label>
              </p>
            )}
            <button type="button" className="btn" disabled={picked !== "go"} onClick={() => go(1)}>
              <Label>Bring the first plague</Label>
            </button>
          </div>
        </>
      )}

      {plague && Play && phase === "play" && (
        <Play
          reduced={reduced}
          onSolved={(value) => {
            setEarned(value);
            onStar(plague.id, value);
            setPhase("lesson");
          }}
        />
      )}

      {plague && phase === "lesson" && (
        <>
          <Frame src={plague.image} alt="" />
          <div className="panel">
            <div className="lesson">
              <div className="flex items-center justify-between gap-3">
                <p className="kicker">
                  <Label>Plague</Label> {plague.id} · {plague.scripture}
                </p>
                <Stars n={Math.max(earned, stars[`j${plague.id}`] ?? 0)} />
              </div>
              <h2 className="text-2xl">{plague.name}</h2>
              <p>{plague.lesson}</p>
              <p>
                <span className="text-gold">
                  <Label>What happened. </Label>
                </span>
                {plague.effect}
              </p>
              <p>
                <span className="text-gold">
                  <Label>Who was touched. </Label>
                </span>
                {plague.affected}
              </p>
              <p>
                <span className="text-gold">
                  <Label>Egypt’s gods. </Label>
                </span>
                {plague.god}. {plague.godNote}
              </p>
            </div>
            <button
              type="button"
              className="btn"
              onClick={() => {
                if (plague.id === 10) go(11, true);
                else go(plague.id + 1);
              }}
            >
              <Label>{plague.id === 10 ? "Pharʹaoh lets them leave" : "Next plague"}</Label>
            </button>
            <button type="button" className="btn-ghost" onClick={() => setPhase("play")}>
              <Label>Try this one again</Label>
            </button>
            {a11y.read && (
              <button
                type="button"
                className="btn-ghost"
                onClick={() =>
                  speak(
                    [plague.name, plague.lesson, plague.effect, plague.affected, `${plague.god}. ${plague.godNote}`].join(". "),
                    currentLanguage(),
                  )
                }
              >
                <Label>Read the lesson</Label>
              </button>
            )}
          </div>
        </>
      )}

      {step === 11 && (
        <>
          <Frame src={ART.exodus} alt="Israel leaving Egypt by night under a full moon" />
          <div className="panel">
            <p className="kicker">Exodus 12</p>
            <h1 className="text-4xl">
              <Label>They went out that night.</Label>
            </h1>
            <p>
              <Label>
                After the tenth plague Pharʹaoh told Moses and Aaron to take the people, the flocks, and the herds, and go. Israel left under a full moon, arranged by family and tribe — about 600,000 men, besides women and children, and a great mixed crowd who went to worship Jehovah too.
              </Label>
            </p>
            <blockquote className="text-2xl leading-snug text-gold-2">
              <Label>
                “For this very reason I have let you remain: to show my power and to have my name declared in all the earth.”
              </Label>
            </blockquote>
            <p className="text-sm text-muted">Exodus 9:16; Romans 9:17</p>
            <p>
              <Label>Journey stars:</Label>{" "}
              <span className="tabular-nums text-gold">
                {plagues.reduce((sum, p) => sum + (stars[`j${p.id}`] ?? 0), 0)}
              </span>{" "}
              / 30
            </p>
            <ol className="flex flex-col gap-1">
              {plagues.map((item) => (
                <li key={item.id} className="flex items-center justify-between gap-3 text-sm">
                  <span>
                    {item.id}. {item.short}
                  </span>
                  <Stars n={stars[`j${item.id}`] ?? 0} />
                </li>
              ))}
            </ol>
            <div className="flex flex-col gap-2">
              <button type="button" className="btn" onClick={onOrder}>
                <Label>Put the ten in order</Label>
              </button>
              <button type="button" className="btn-line" onClick={onMatch}>
                <Label>Match each plague to its effect</Label>
              </button>
              <button type="button" className="btn-ghost" onClick={onRecord}>
                <Label>Read the record</Label>
              </button>
              <button type="button" className="btn-ghost" onClick={() => go(0)}>
                <Label>Walk through again</Label>
              </button>
            </div>
            <p className="text-sm text-muted">
              <Label>{getSource()}</Label>
            </p>
          </div>
        </>
      )}
    </div>
  );
}
