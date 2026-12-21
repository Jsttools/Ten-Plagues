import { ArrowLeft, Star, Volume2, VolumeX } from "lucide-react";
import type { ReactNode } from "react";
import { usePhrase } from "@/game/i18n";
import { useA11y } from "@/game/a11y";

export function Label({ children }: { children: string }) {
  return <>{usePhrase(children)}</>;
}

export function Stars({ n }: { n: number }) {
  const shown = Math.max(0, Math.min(3, n));
  const checks = useA11y().checks;
  return (
    <span className="inline-flex items-center gap-1" aria-label={`${shown} of 3 stars`}>
      <span className="inline-flex gap-0.5">
        {[1, 2, 3].map((i) => (
          <Star
            key={i}
            size={15}
            aria-hidden
            className={i <= shown ? "fill-gold text-gold" : "text-line"}
          />
        ))}
      </span>
      {checks ? <span className="text-xs tabular-nums text-papyrus">{shown}/3</span> : null}
    </span>
  );
}

export function Pips({ current, done }: { current: number; done: number }) {
  return (
    <div className="pips" aria-hidden>
      {Array.from({ length: 10 }, (_, i) => {
        const id = i + 1;
        const cls = id === current ? "now" : id <= done ? "did" : "";
        return <i key={id} className={cls} />;
      })}
    </div>
  );
}

export function TopBar({
  title,
  onBack,
  muted,
  onToggleMute,
  trailing,
}: {
  title: string;
  onBack: () => void;
  muted: boolean;
  onToggleMute: () => void;
  trailing?: ReactNode;
}) {
  const back = usePhrase("Back");
  const sound = usePhrase(muted ? "Unmute" : "Mute");
  const shownTitle = usePhrase(title);
  return (
    <header className="topbar">
      <button type="button" className="btn-ghost" onClick={onBack} aria-label={back}>
        <ArrowLeft size={18} aria-hidden />
      </button>
      <div className="min-w-0 flex-1">
        <p className="truncate font-display text-lg leading-tight text-papyrus">{shownTitle}</p>
        {trailing}
      </div>
      <button
        type="button"
        className="btn-ghost"
        onClick={onToggleMute}
        aria-label={sound}
        aria-pressed={muted}
      >
        {muted ? <VolumeX size={18} aria-hidden /> : <Volume2 size={18} aria-hidden />}
      </button>
    </header>
  );
}

export function Frame({
  src,
  alt,
  door,
  shake,
  children,
}: {
  src: string;
  alt: string;
  door?: boolean;
  shake?: boolean;
  children?: ReactNode;
}) {
  const shownAlt = usePhrase(alt);
  return (
    <div className={shake ? "stage shake" : "stage"}>
      <div className="frame">
        <img src={src} alt={shownAlt} className={door ? "door-img" : "wide-img"} />
        {children}
      </div>
    </div>
  );
}

export function rate(misses: number, hinted: boolean): 1 | 2 | 3 {
  if (hinted || misses > 1) return 1;
  if (misses === 1) return 2;
  return 3;
}
