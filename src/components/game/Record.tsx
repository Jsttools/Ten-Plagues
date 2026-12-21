import { getPlagues, getSource } from "@/game/locale";
import { useLanguage } from "@/game/i18n";
import { Label, Stars, TopBar } from "./ui";

type Props = {
  muted: boolean;
  stars: Record<string, number>;
  onToggleMute: () => void;
  onExit: () => void;
  onPlay: (id: number) => void;
};

export function Record({ muted, stars, onToggleMute, onExit, onPlay }: Props) {
  useLanguage();
  const plagues = getPlagues();
  return (
    <div className="min-h-dvh">
      <TopBar title="The record" onBack={onExit} muted={muted} onToggleMute={onToggleMute} />
      <div className="panel">
        <p>
          <Label>
            Ten plagues, in the order they came. From the flies onward, Jehovah spared the Israelites in Goshen. The signs judged the gods of Egypt and made his name known.
          </Label>
        </p>
        {plagues.map((plague) => (
          <details key={plague.id} className="scroll-card">
            <summary>
              <img src={plague.image} alt="" className="thumb" />
              <span className="min-w-0">
                <span className="block text-sm text-gold">
                  {plague.id}. {plague.scripture}
                </span>
                <span className="block font-display text-lg leading-tight">{plague.name}</span>
                <Stars n={stars[`j${plague.id}`] ?? 0} />
              </span>
            </summary>
            <div className="flex flex-col gap-2 pt-3 text-sm">
              <p>{plague.task}</p>
              <p>{plague.effect}</p>
              <p>{plague.affected}</p>
              <p>
                <span className="text-gold">{plague.god}. </span>
                {plague.godNote}
              </p>
              <button type="button" className="btn" onClick={() => onPlay(plague.id)}>
                <Label>Play this one</Label>
              </button>
            </div>
          </details>
        ))}
        <p className="text-sm text-muted">
          <Label>{getSource()}</Label>
        </p>
      </div>
    </div>
  );
}
