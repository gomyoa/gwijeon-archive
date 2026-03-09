import { useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router";
import { Search } from "lucide-react";
import type { LawArticle } from "../../types/archive";
import { getStoredLaws } from "../../lib/gmLawStorage";

export function Laws() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [laws, setLaws] = useState<LawArticle[]>([]);
  const [query, setQuery] = useState(searchParams.get("q") ?? "");

  useEffect(() => {
    setLaws(getStoredLaws());
  }, []);

  useEffect(() => {
    setQuery(searchParams.get("q") ?? "");
  }, [searchParams]);

  const filteredLaws = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return laws;

    return laws.filter((law) => {
      return [
        law.book,
        law.chapter,
        law.articleNumber,
        law.title,
        ...law.tags,
        ...law.clauses.map((clause) => clause.number),
        ...law.clauses.map((clause) => clause.content),
      ]
        .join(" ")
        .toLowerCase()
        .includes(trimmed);
    });
  }, [laws, query]);

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <main className="rounded-[2rem] border border-white/70 bg-white/85 p-6 shadow-[0_20px_60px_rgba(15,23,42,0.10)] sm:p-8">
          <header className="mb-8">
            <h1 className="text-3xl font-semibold text-slate-900">법률 목록</h1>
            <p className="mt-2 text-slate-600">
              편, 장, 조 번호, 제목, 항 내용으로 검색할 수 있습니다.
            </p>
          </header>

          <section className="mb-6">
            <div className="relative">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                type="text"
                placeholder="법률 검색"
                className="h-12 w-full rounded-2xl border border-slate-300 bg-white pl-12 pr-4 text-sm outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-200"
              />
            </div>
          </section>

          <section className="space-y-3">
            {filteredLaws.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-5 py-8 text-center text-slate-500">
                검색 결과가 없습니다.
              </div>
            ) : (
              filteredLaws.map((law) => (
                <button
                  key={law.id}
                  type="button"
                  onClick={() => navigate(`/laws/${law.id}`)}
                  className="w-full rounded-2xl border border-slate-200 bg-white px-5 py-4 text-left shadow-sm transition hover:bg-slate-50"
                >
                  <div className="text-xl font-semibold text-slate-900">
                    {law.articleNumber} {law.title}
                  </div>
                  <div className="mt-1 text-sm text-slate-600">
                    {law.book} · {law.chapter}
                  </div>
                  <div className="mt-2 text-sm text-slate-500">
                    항 수: {law.clauses.length}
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