const KEY = "ten-plagues-v1";

export type Save = {
  v: 1;
  stars: Record<string, number>;
  step: number;
  finished: boolean;
  muted: boolean;
};

export const EMPTY: Save = {
  v: 1,
  stars: {},
  step: 0,
  finished: false,
  muted: false,
};

export function loadSave(): Save {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return EMPTY;
    const parsed = JSON.parse(raw) as Partial<Save>;
    if (!parsed || parsed.v !== 1) return EMPTY;
    return {
      v: 1,
      stars: parsed.stars ?? {},
      step: typeof parsed.step === "number" ? parsed.step : 0,
      finished: Boolean(parsed.finished),
      muted: Boolean(parsed.muted),
    };
  } catch {
    return EMPTY;
  }
}

export function persist(save: Save) {
  try {
    localStorage.setItem(KEY, JSON.stringify(save));
  } catch {
    /* private mode */
  }
}

export function withStar(save: Save, key: string, value: number): Save {
  const prev = save.stars[key] ?? 0;
  if (value <= prev) return save;
  return { ...save, stars: { ...save.stars, [key]: value } };
}

export function journeyStars(save: Save) {
  return PLAGUE_KEYS.reduce((sum, key) => sum + (save.stars[key] ?? 0), 0);
}

export const PLAGUE_KEYS = ["j1", "j2", "j3", "j4", "j5", "j6", "j7", "j8", "j9", "j10"];
