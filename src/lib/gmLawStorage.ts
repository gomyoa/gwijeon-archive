import type { LawArticle } from "../types/archive";

const STORAGE_KEY = "gwijeon.gm.laws";

export function getStoredLaws(): LawArticle[] {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return [];

  try {
    return JSON.parse(raw) as LawArticle[];
  } catch (error) {
    console.error("법률 데이터를 불러오지 못했습니다.", error);
    return [];
  }
}

export function saveStoredLaws(laws: LawArticle[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(laws));
}

export function addStoredLaw(law: LawArticle) {
  const current = getStoredLaws();
  saveStoredLaws([law, ...current]);
}

export function getStoredLawById(id: string) {
  return getStoredLaws().find((law) => law.id === id) ?? null;
}

export function updateStoredLaw(id: string, nextLaw: LawArticle) {
  const current = getStoredLaws();
  const next = current.map((law) => (law.id === id ? nextLaw : law));
  saveStoredLaws(next);
}

export function deleteStoredLaw(id: string) {
  const current = getStoredLaws();
  const next = current.filter((law) => law.id !== id);
  saveStoredLaws(next);
}

export function makeLawId(articleNumber: string, title: string) {
  return `${articleNumber}-${title}`
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^\w가-힣-]/g, "");
}

export function splitCommaValues(value: string) {
  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}