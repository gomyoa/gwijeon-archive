import type { Character } from "../types/archive";

const STORAGE_KEY = "gwijeon.gm.characters";

export function getStoredCharacters(): Character[] {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return [];

  try {
    return JSON.parse(raw) as Character[];
  } catch (error) {
    console.error("인물 데이터를 불러오지 못했습니다.", error);
    return [];
  }
}

export function saveStoredCharacters(characters: Character[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(characters));
}

export function addStoredCharacter(character: Character) {
  const current = getStoredCharacters();
  saveStoredCharacters([character, ...current]);
}

export function getStoredCharacterById(id: string) {
  return getStoredCharacters().find((character) => character.id === id) ?? null;
}

export function updateStoredCharacter(id: string, nextCharacter: Character) {
  const current = getStoredCharacters();
  const next = current.map((character) =>
    character.id === id ? nextCharacter : character,
  );
  saveStoredCharacters(next);
}

export function deleteStoredCharacter(id: string) {
  const current = getStoredCharacters();
  const next = current.filter((character) => character.id !== id);
  saveStoredCharacters(next);
}

export function makeCharacterId(name: string) {
  return name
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

export function joinCommaValues(values: string[]) {
  return values.join(", ");
}