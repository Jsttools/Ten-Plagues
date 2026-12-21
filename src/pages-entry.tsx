import { StrictMode, useEffect, useState, type ComponentType } from "react";
import { createRoot } from "react-dom/client";
import { captureInstallPrompt } from "./game/install";
import "./styles.css";

captureInstallPrompt();

function Boot() {
  const [App, setApp] = useState<ComponentType | null>(null);

  useEffect(() => {
    if (!import.meta.env.PROD) return;
    if (!("serviceWorker" in navigator)) return;
    const base = import.meta.env.BASE_URL || "/";
    void navigator.serviceWorker.register(`${base}sw.js`, { scope: base, updateViaCache: "none" }).then(() => {
      const installed =
        window.matchMedia("(display-mode: standalone)").matches ||
        window.matchMedia("(display-mode: fullscreen)").matches ||
        Boolean((navigator as Navigator & { standalone?: boolean }).standalone);
      if (!installed) return;
      navigator.serviceWorker.ready.then((reg) => {
        reg.active?.postMessage({ type: "pwa" });
      });
    }).catch(() => {});
  }, []);

  useEffect(() => {
    let on = true;
    void import("./components/game/PlagueApp").then((mod) => {
      if (on) setApp(() => mod.PlagueApp);
    });
    return () => {
      on = false;
    };
  }, []);

  if (!App) {
    return (
      <main className="grid min-h-dvh place-items-center bg-ink px-6 text-center text-papyrus">
        <div>
          <p className="kicker">Exodus 7–12</p>
          <h1 className="mt-2 text-4xl">The Ten Plagues</h1>
          <p className="mt-3 text-muted">Opening the record…</p>
        </div>
      </main>
    );
  }

  return <App />;
}

const root = document.getElementById("root");
if (root) {
  createRoot(root).render(
    <StrictMode>
      <Boot />
    </StrictMode>,
  );
}
