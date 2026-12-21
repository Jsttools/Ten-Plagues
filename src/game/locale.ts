import { PLAGUES, plagueById as plagueByIdEn, MORE_INFO, SOURCE } from "./data";
import { PLAGUES_ES } from "./es";
import { PLAGUES_FR } from "./fr";
import { currentLanguage } from "./i18n";

export function getPlagues() {
  const lang = currentLanguage();
  if (lang === "es") return PLAGUES_ES;
  if (lang === "fr") return PLAGUES_FR;
  return PLAGUES;
}

export function plagueById(id: number) {
  const lang = currentLanguage();
  const list = lang === "es" ? PLAGUES_ES : lang === "fr" ? PLAGUES_FR : null;
  if (!list) return plagueByIdEn(id);
  const found = list.find((p) => p.id === id);
  if (!found) throw new Error(`missing plague ${id}`);
  return found;
}

export function getSource() {
  const lang = currentLanguage();
  if (lang === "es") return "Las escenas siguen el relato de Éxodo 7–12.";
  if (lang === "fr") return "Les scènes suivent le récit d’Exode 7–12.";
  return SOURCE;
}

export function getMoreInfo() {
  const lang = currentLanguage();
  if (lang === "es") return "https://www.jw.org/es/biblioteca/libros/historias-biblicas/2/10-plagas/";
  if (lang === "fr") return "https://www.jw.org/fr/biblioth%C3%A8que/livres/histoires-bibliques/2/10-plaies/";
  return MORE_INFO;
}
