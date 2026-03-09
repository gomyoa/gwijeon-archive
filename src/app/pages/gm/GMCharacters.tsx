import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router";
import { Pencil, Plus, Search, Trash2 } from "lucide-react";
import type { Character } from "../../../types/archive";
import {
  deleteStoredCharacter,
  getStoredCharacters,
} from "../../../lib/gmCharacterStorage";

export function GMCharacters() {
  const navigate = useNavigate();
  const [characters, setCharacters] = useState<Character[]>([]);
  const [query, setQuery] = useState("");

  const refreshCharacters = () => {
    setCharacters(getStoredCharacters());
  };

  useEffect(() => {
    refreshCharacters();
  }, []);

  const filteredCharacters = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return characters;

    return characters.filter((character) => {
      return [
        character.name,
        character.organization,
        character.rank,
        character.contractorSpirit,
        ...character.abilities,
        ...character.divineParents,
      ]
        .join(" ")
        .toLowerCase()
        .includes(trimmed);
    });
  }, [characters, query]);

  const handleDelete = (id: string, name: string) => {
    const ok = window.confirm(`"${name}" 정보를 삭제할까?`);
    if (!ok) return;

    deleteStoredCharacter(id);
    refreshCharacters();
  };

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <main className="rounded-[2rem] border border-white/70 bg-white/85 p-6 shadow-[0_20px_60px_rgba(15,23,42,0.10)] sm:p-8">
          <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <button
                type="button"
                onClick={() => navigate("/gm")}
                className="mb-4 inline-flex rounded-xl bg-slate-100 px-4 py-2 text-sm text-slate-700 transition hover:bg-slate-200"
              >
                GM 메인으로
              </button>

              <h1 className="text-3xl font-semibold text-slate-900">인물 관리</h1>
              <p className="mt-2 text-slate-600">
                등록된 인물 정보를 조회하고 수정합니다.
              </p>
            </div>

            <button
              type="button"
              onClick={() => navigate("/gm/characters/new")}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-sky-900 px-5 py-3 text-white transition hover:bg-sky-800"
            >
              <Plus className="h-5 w-5" />
              새 인물 추가
            </button>
          </header>

          <section className="mb-6">
            <div className="relative">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                type="text"
                placeholder="이름, 소속, 직급, 계약령, 능력으로 검색"
                className="h-12 w-full rounded-2xl border border-slate-300 bg-white pl-12 pr-4 text-sm outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-200"
              />
            </div>
          </section>

          <section className="space-y-3">
            {filteredCharacters.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-5 py-8 text-center text-slate-500">
                등록된 인물이 없습니다.
              </div>
            ) : (
              filteredCharacters.map((character) => (
                <div
                  key={character.id}
                  className="rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm"
                >
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                    <div className="min-w-0">
                      <div className="text-xl font-semibold text-slate-900">
                        {character.name}
                      </div>
                      <div className="mt-1 text-sm text-slate-600">
                        {character.organization} · {character.rank}
                      </div>
                      <div className="mt-2 text-sm text-slate-600">
                        계약령: {character.contractorSpirit || "-"}
                      </div>
                      <div className="mt-2 text-sm text-slate-500">
                        능력: {character.abilities.length ? character.abilities.join(", ") : "-"}
                      </div>
                    </div>

                    <div className="flex shrink-0 flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => navigate(`/gm/characters/edit/${character.id}`)}
                        className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm text-slate-700 transition hover:bg-slate-50"
                      >
                        <Pencil className="h-4 w-4" />
                        수정
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDelete(character.id, character.name)}
                        className="inline-flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2 text-sm text-rose-700 transition hover:bg-rose-100"
                      >
                        <Trash2 className="h-4 w-4" />
                        삭제
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </section>
        </main>
      </div>
    </div>
  );
}