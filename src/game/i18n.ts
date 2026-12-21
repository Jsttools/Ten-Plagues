import { ES } from "@/game/es";
import { FR } from "@/game/fr";
import { useEffect, useState } from "react";

export const LANGUAGES: ReadonlyArray<readonly [string, string]> = [
  ["en", "English"],
  ["es", "Español"],
  ["fr", "Français"],
  ["pt", "Português"],
  ["de", "Deutsch"],
  ["it", "Italiano"],
  ["nl", "Nederlands"],
  ["pl", "Polski"],
  ["ru", "Русский"],
  ["uk", "Українська"],
  ["ar", "العربية"],
  ["hi", "हिन्दी"],
  ["zh-CN", "中文"],
  ["ja", "日本語"],
  ["ko", "한국어"],
  ["sw", "Kiswahili"],
  ["id", "Bahasa Indonesia"],
];

const KEY = "plagues-lang";
const listeners = new Set<() => void>();

export function currentLanguage() {
  if (typeof localStorage === "undefined") return "en";
  return localStorage.getItem(KEY) || "en";
}

export function subscribeLanguage(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function emit() {
  for (const listener of listeners) listener();
}

export function chooseLanguage(code: string) {
  if (typeof localStorage === "undefined") return;
  localStorage.setItem(KEY, code);
  if (typeof document !== "undefined") document.documentElement.lang = code;
  emit();
}

const memory = new Map<string, string>();
const inflight = new Map<string, Promise<string>>();

export function useLanguage() {
  const [lang, setLang] = useState(currentLanguage);
  useEffect(() => subscribeLanguage(() => setLang(currentLanguage())), []);
  return lang;
}

/** Sends one app label to Google Translate. Spanish and French use the curated map instead. */
export async function translateLine(text: string, lang = currentLanguage()) {
  if (!text || lang === "en") return text;
  if (lang === "es" || lang === "fr") {
    const map = lang === "fr" ? FR : ES;
    const clean = text.replace(/\s+/g, " ").trim();
    return map[text] ?? map[clean] ?? text;
  }
  const key = `${lang}\n${text}`;
  const known = memory.get(key);
  if (known) return known;
  const pending = inflight.get(key);
  if (pending) return pending;
  const job = (async () => {
    try {
      const stored = sessionStorage.getItem(`tr:${key}`);
      if (stored) {
        memory.set(key, stored);
        return stored;
      }
    } catch {
      /* private mode */
    }
    try {
      const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=${encodeURIComponent(lang)}&dt=t&q=${encodeURIComponent(text)}`;
      const response = await fetch(url);
      if (!response.ok) return text;
      const data = (await response.json()) as [[string, string][]];
      const line = (data[0] ?? []).map((part) => part[0] ?? "").join("");
      if (!line) return text;
      memory.set(key, line);
      try {
        sessionStorage.setItem(`tr:${key}`, line);
      } catch {
        /* ignore quota */
      }
      return line;
    } catch {
      return text;
    } finally {
      inflight.delete(key);
    }
  })();
  inflight.set(key, job);
  return job;
}

export function usePhrase(text: string) {
  const [lang, setLang] = useState(currentLanguage);
  const [shown, setShown] = useState(text);
  useEffect(() => subscribeLanguage(() => setLang(currentLanguage())), []);
  useEffect(() => {
    let stop = false;
    if (lang === "en") {
      setShown(text);
      return;
    }
    void translateLine(text, lang).then((line) => {
      if (!stop) setShown(line);
    });
    return () => {
      stop = true;
    };
  }, [text, lang]);
  return shown;
}
