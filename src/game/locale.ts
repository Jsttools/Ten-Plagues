import { PLAGUES, plagueById as plagueByIdEn, MORE_INFO, SOURCE } from "./data";
import { PLAGUES_ES } from "./es";
import { currentLanguage } from "./i18n";

export function getPlagues() {
  return currentLanguage() === "es" ? PLAGUES_ES : PLAGUES;
}

export function plagueById(id: number) {
  if (currentLanguage() !== "es") return plagueByIdEn(id);
  const found = PLAGUES_ES.find((p) => p.id === id);
  if (!found) throw new Error(`missing plague ${id}`);
  return found;
}

export function getSource() {
  return currentLanguage() === "es" ? "Las escenas siguen el relato de Éxodo 7–12." : SOURCE;
}

export function getMoreInfo() {
  return currentLanguage() === "es"
    ? "https://www.jw.org/es/biblioteca/libros/historias-biblicas/2/10-plagas/"
    : MORE_INFO;
}
