import { useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router";
import { Search } from "lucide-react";
import { getStoredCharacters } from "../../lib/gmCharacterStorage";
import type { Character } from "../../types/archive";

type SortOption = "name" | "organization" | "rank";

export function Characters() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [characters, setCharacters] = useState<Character[]>([]);
  const [query, setQuery] = useState(searchParams.get("q") ?? "");
  const [selectedOrganization, setSelectedOrganization] = useState("전체");
  const [sortBy, setSortBy] = useState<SortOption>("name");

  useEffect(() => {
    setCharacters(getStoredCharacters());
  }, []);

  useEffect(() => {
    const q = searchParams.get("q") ?? "";
    setQuery(q);
  }, [searchParams]);

  const organizations = useMemo(() => {
    const values = Array.from(
      new Set(
        characters
          .map((character) => character.organization.trim())
          .filter(Boolean),
      ),
    ).sort((a, b) => a.localeCompare(b, "ko"));

    return ["전체", ...values];
  }, [characters]);

  const filteredCharacters = useMemo(() => {
    const trimmed = query.trim().toLowerCase();

    let next = characters.filter((character) => {
      const matchesQuery =
        !trimmed ||
        [
          character.name,
          character.organization,
          character.rank,
          character.contractorSpirit,
          ...character.abilities,
          ...character.divineParents,
          character.summary,
          character.description,
        ]
          .join(" ")
          .toLowerCase()
          .includes(trimmed);

      const matchesOrganization =
        selectedOrganization === "전체" ||
        character.organization === selectedOrganization;

      return matchesQuery && matchesOrganization;
    });

    next = [...next].sort((a, b) => {
      if (sortBy === "name") {
        return a.name.localeCompare(b.name, "ko");
      }

      if (sortBy === "organization") {
        return a.organization.localeCompare(b.organization, "ko");
      }

      return a.rank.localeCompare(b.rank, "ko");
    });

    return next;
  }, [characters, query, selectedOrganization, sortBy]);

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <main className="rounded-[2rem] border border-white/70 bg-white/85 p-6 shadow-[0_20px_60px_rgba(15,23,42,0.10)] sm:p-8">
          <header className="mb-8">
            <h1 className="text-3xl font-semibold text-slate-900">인물 목록</h1>
            <p className="mt-2 text-slate-600">
              이름, 소속, 직급, 계약령, 능력으로 검색할 수 있습니다.
            </p>
          </header>

          <section className="mb-4">
            <div className="relative">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                type="text"
                placeholder="이름, 소속, 직급, 계약령, 능력 검색"
                className="h-12 w-full rounded-2xl border border-slate-300 bg-white pl-12 pr-4 text-sm outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-200"
              />
            </div>
          </section>

          <section className="mb-6 flex flex-col gap-3 sm:flex-row">
            <select
              value={selectedOrganization}
              onChange={(event) => setSelectedOrganization(event.target.value)}
              className="h-11 rounded-2xl border border-slate-300 bg-white px-4 text-sm outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-200"
            >
              {organizations.map((organization) => (
                <option key={organization} value={organization}>
                  {organization}
                </option>
              ))}
            </select>

            <select
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value as SortOption)}
              className="h-11 rounded-2xl border border-slate-300 bg-white px-4 text-sm outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-200"
            >
              <option value="name">이름순</option>
              <option value="organization">소속순</option>
              <option value="rank">직급순</option>
            </select>
          </section>

          <section className="space-y-3">
            {filteredCharacters.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-5 py-8 text-center text-slate-500">
                검색 결과가 없습니다.
              </div>
            ) : (
              filteredCharacters.map((character) => (
                <button
                  key={character.id}
                  type="button"
                  onClick={() => navigate(`/characters/${character.id}`)}
                  className="w-full rounded-2xl border border-slate-200 bg-white px-5 py-4 text-left shadow-sm transition hover:bg-slate-50"
                >
                  <div className="text-xl font-semibold text-slate-900">
                    {character.name}
                  </div>
                  <div className="mt-1 text-sm text-slate-600">
                    {character.organization} · {character.rank}
                  </div>
                  <div className="mt-2 text-sm text-slate-500">
                    계약령: {character.contractorSpirit || "-"}
                  </div>
                  <div className="mt-2 text-sm text-slate-500">
                    능력: {character.abilities.length ? character.abilities.join(", ") : "-"}
                  </div>
                </button>
              ))
            )}
          </section>
        </main>
      </div>
    </div>
  );
}
