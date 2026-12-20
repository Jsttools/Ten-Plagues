import { MORE_INFO } from "@/game/data";
import { LANGUAGES, chooseLanguage, currentLanguage } from "@/game/i18n";
import { useEffect, useState } from "react";
import { Label, TopBar } from "./ui";

type Props = {
  muted: boolean;
  onToggleMute: () => void;
  onExit: () => void;
};

export function Help({ muted, onToggleMute, onExit }: Props) {
  const [lang, setLang] = useState("en");
  useEffect(() => {
    setLang(currentLanguage());
  }, []);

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
            onChange={(event) => {
              const next = event.target.value;
              setLang(next);
              chooseLanguage(next);
            }}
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
        <a className="more-link" href={MORE_INFO} target="_blank" rel="noopener noreferrer">
          <Label>The Ten Plagues</Label>
        </a>
        <p className="text-sm text-muted">— not an official publication of Jehovah’s Witnesses.</p>
        <p className="text-sm text-muted">
          Information source jw.org, including Learn From the Bible lessons 19–21 and the summary “Egypt’s Gods
          and the Ten Plagues.”
        </p>
      </div>
    </div>
  );
}
