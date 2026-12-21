import { getMoreInfo } from "@/game/locale";
import { LANGUAGES, chooseLanguage, useLanguage } from "@/game/i18n";
import { toggleA11y, useA11y, type A11y } from "@/game/a11y";
import { Label, TopBar } from "./ui";

type Props = {
  muted: boolean;
  onToggleMute: () => void;
  onExit: () => void;
};

export function Help({ muted, onToggleMute, onExit }: Props) {
  const lang = useLanguage();
  const a11y = useA11y();

  return (
    <div className="min-h-dvh">
      <TopBar title="Info/Language" onBack={onExit} muted={muted} onToggleMute={onToggleMute} />
      <div className="panel">
        <label className="flex flex-col gap-2">
          <span className="kicker">
            <Label>Language</Label>
          </span>
          <select
            className="lang-select"
            value={lang}
            aria-label="Language"
            onChange={(event) => chooseLanguage(event.target.value)}
          >
            {LANGUAGES.map(([code, name]) => (
              <option key={code} value={code}>
                {name}
              </option>
            ))}
          </select>
        </label>
        <p className="text-sm text-muted">
          <Label>Only app labels are sent to Google to translate.</Label>
        </p>

        <h2 className="text-2xl">
          <Label>Accessibility</Label>
        </h2>
        <A11yRow
          label="High contrast"
          on={a11y.contrast}
          setting="contrast"
        />
        <A11yRow
          label="Bigger targets"
          on={a11y.targets}
          setting="targets"
        />
        <A11yRow
          label="Don’t use color alone"
          note="Add a check"
          on={a11y.checks}
          setting="checks"
        />
        <A11yRow
          label="Read the lesson"
          on={a11y.read}
          setting="read"
        />

        <h2 className="text-2xl">
          <Label>How to play</Label>
        </h2>
        <p>
          <Label>Begin the journey and walk the ten plagues in order.</Label>
        </p>
        <p>
          <Label>Put the ten in order, or match each plague to its effect.</Label>
        </p>
        <p>
          <Label>On Passover night, put the blood on the door before midnight.</Label>
        </p>

        <h2 className="text-2xl">
          <Label>For more information</Label>
        </h2>
        <a className="more-link" href={getMoreInfo()} target="_blank" rel="noopener noreferrer">
          <Label>The Ten Plagues</Label>
        </a>
        <p className="text-sm text-muted">
          <Label>— not an official publication of Jehovah’s Witnesses.</Label>
        </p>
        <p className="text-sm text-muted">
          <Label>Information source jw.org, including Learn From the Bible lessons 19–21 and the summary “Egypt’s Gods and the Ten Plagues.”</Label>
        </p>
      </div>
    </div>
  );
}

function A11yRow({
  label,
  note,
  on,
  setting,
}: {
  label: string;
  note?: string;
  on: boolean;
  setting: keyof A11y;
}) {
  return (
    <button
      type="button"
      className="a11y-row"
      role="switch"
      aria-checked={on}
      onClick={() => toggleA11y(setting)}
    >
      <span className="min-w-0 text-left">
        <span className="block font-medium">
          <Label>{label}</Label>
        </span>
        {note ? (
          <span className="block text-sm text-muted">
            <Label>{note}</Label>
          </span>
        ) : null}
      </span>
      <span className={on ? "a11y-pill on" : "a11y-pill"}>
        <Label>{on ? "On" : "Off"}</Label>
      </span>
    </button>
  );
}
