import { useEffect, useState } from "react";
import { getPlagues } from "@/game/locale";
import { useLanguage } from "@/game/i18n";
import { shuffle, type Plague } from "@/game/data";
import { sfx } from "@/game/audio";
import { Label, Stars, TopBar } from "./ui";

type Kind = "effect" | "god";

type Question = {
  plague: Plague;
  options: string[];
  answer: string;
};

type Props = {
  kind: Kind;
  muted: boolean;
  best: number;
  onToggleMute: () => void;
  onExit: () => void;
  onScore: (stars: 1 | 2 | 3) => void;
};

function build(kind: Kind): Question[] {
  const plagues = getPlagues();
  return shuffle(plagues).map((plague) => {
    const answer = kind === "effect" ? plague.effect : plague.god;
    const pool = plagues.filter((other) => other.id !== plague.id).map((other) =>
      kind === "effect" ? other.effect : other.god,
    );
    return { plague, answer, options: shuffle([answer, ...shuffle(pool).slice(0, 3)]) };
  });
}

function starsFor(correct: number): 1 | 2 | 3 | 0 {
  if (correct === 10) return 3;
  if (correct >= 8) return 2;
  if (correct >= 5) return 1;
  return 0;
}

export function MatchMode({ kind, muted, best, onToggleMute, onExit, onScore }: Props) {
  useLanguage();
  const [questions, setQuestions] = useState<Question[] | null>(null);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [misses, setMisses] = useState<Question[]>([]);
  const [reported, setReported] = useState(false);

  useEffect(() => {
    setQuestions(build(kind));
  }, [kind]);

  const title = kind === "effect" ? "Match the effect" : "Gods of Egypt";
  const question = questions?.[index];
  const finished = questions != null && index >= questions.length;

  useEffect(() => {
    if (!finished || reported) return;
    const stars = starsFor(correctCount);
    if (stars === 1 || stars === 2 || stars === 3) onScore(stars);
    setReported(true);
  }, [finished, reported, correctCount, onScore]);

  function choose(option: string) {
    if (!question || picked) return;
    setPicked(option);
    if (option === question.answer) {
      sfx.ok();
      setCorrectCount((n) => n + 1);
    } else {
      sfx.no();
      setMisses((list) => [...list, question]);
    }
  }

  return (
    <div className="min-h-dvh">
      <TopBar title={title} onBack={onExit} muted={muted} onToggleMute={onToggleMute} />
      <div className="panel">
        {!questions && (
          <p className="text-muted">
            <Label>Opening the scroll…</Label>
          </p>
        )}
        {question && !finished && (
          <>
            <div className="flex items-center justify-between gap-3">
              <p className="kicker">
                {index + 1} / {questions?.length}
              </p>
              {best > 0 && <Stars n={best} />}
            </div>
            <img src={question.plague.image} alt="" className="max-h-48 w-full rounded-xl object-cover" />
            <h2 className="text-2xl">{question.plague.name}</h2>
            <p>
              <Label>{kind === "effect" ? "What did this plague do?" : "Which god of Egypt was shown powerless?"}</Label>
            </p>
            <div className="flex flex-col gap-2">
              {question.options.map((option) => {
                const good = picked && option === question.answer;
                const bad = picked === option && option !== question.answer;
                return (
                  <button
                    key={option}
                    type="button"
                    className={good ? "choice good" : bad ? "choice bad" : "choice"}
                    onClick={() => choose(option)}
                    disabled={picked != null}
                  >
                    {bad && (
                      <span className="big-x" aria-hidden="true">
                        ✕
                      </span>
                    )}
                    <span>{option}</span>
                  </button>
                );
              })}
            </div>
            {picked && (
              <button
                type="button"
                className="btn"
                onClick={() => {
                  setPicked(null);
                  setIndex((n) => n + 1);
                }}
              >
                <Label>{index + 1 === questions.length ? "See the score" : "Next"}</Label>
              </button>
            )}
          </>
        )}
        {finished && questions && (
          <>
            <p className="kicker">
              <Label>Score</Label>
            </p>
            <h2 className="text-4xl tabular-nums">
              {correctCount} / {questions.length}
            </h2>
            <Stars n={starsFor(correctCount)} />
            <p className="text-muted">
              <Label>
                {correctCount === 10
                  ? "All ten. The order and the meaning are both in place."
                  : "The record is still there if you want to read a plague again, then retry."}
              </Label>
            </p>
            {misses.length > 0 && (
              <ul className="flex flex-col gap-2 text-sm">
                {misses.map((item) => (
                  <li key={item.plague.id} className="rounded-xl border border-line bg-ink-2 p-3">
                    <p className="font-medium">
                      <span className="text-crimson">✕</span> {item.plague.short}
                    </p>
                    <p className="text-muted">{kind === "effect" ? item.plague.effect : item.plague.god}</p>
                  </li>
                ))}
              </ul>
            )}
            <button type="button" className="btn" onClick={onExit}>
              Back
            </button>
          </>
        )}
      </div>
    </div>
  );
}
