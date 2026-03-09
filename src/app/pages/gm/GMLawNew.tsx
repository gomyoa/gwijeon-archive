import { useState } from "react";
import { useNavigate } from "react-router";
import type { LawArticle } from "../../../types/archive";
import { addStoredLaw, makeLawId, splitCommaValues } from "../../../lib/gmLawStorage";

type ClauseInput = {
  number: string;
  content: string;
};

export function GMLawNew() {
  const navigate = useNavigate();

  const [book, setBook] = useState("");
  const [chapter, setChapter] = useState("");
  const [articleNumber, setArticleNumber] = useState("");
  const [title, setTitle] = useState("");
  const [tags, setTags] = useState("");
  const [clauses, setClauses] = useState<ClauseInput[]>([
    { number: "1항", content: "" },
    { number: "2항", content: "" },
  ]);

  const updateClause = (index: number, key: keyof ClauseInput, value: string) => {
    setClauses((prev) =>
      prev.map((clause, i) => (i === index ? { ...clause, [key]: value } : clause)),
    );
  };

  const addClause = () => {
    setClauses((prev) => [
      ...prev,
      { number: `${prev.length + 1}항`, content: "" },
    ]);
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!articleNumber.trim() || !title.trim()) {
      alert("조 번호와 제목은 필수입니다.");
      return;
    }

    const law: LawArticle = {
      id: makeLawId(articleNumber, title),
      book: book.trim(),
      chapter: chapter.trim(),
      articleNumber: articleNumber.trim(),
      title: title.trim(),
      clauses: clauses
        .map((clause) => ({
          number: clause.number.trim(),
          content: clause.content.trim(),
        }))
        .filter((clause) => clause.content),
      tags: splitCommaValues(tags),
      updatedAt: new Date().toISOString(),
    };

    addStoredLaw(law);
    navigate("/gm/laws");
  };

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <main className="rounded-[2rem] border border-white/70 bg-white/85 p-6 shadow-[0_20px_60px_rgba(15,23,42,0.10)] sm:p-8">
          <header className="mb-8">
            <button
              type="button"
              onClick={() => navigate("/gm/laws")}
              className="mb-4 inline-flex rounded-xl bg-slate-100 px-4 py-2 text-sm text-slate-700 transition hover:bg-slate-200"
            >
              법률 관리로
            </button>

            <h1 className="text-3xl font-semibold text-slate-900">새 법률 추가</h1>
            <p className="mt-2 text-slate-600">
              편 / 장 / 조 / 항 구조로 법률을 입력합니다.
            </p>
          </header>

          <form onSubmit={submit} className="space-y-6">
            <Field label="편">
              <input value={book} onChange={(e) => setBook(e.target.value)} className={inputClassName} />
            </Field>

            <Field label="장">
              <input value={chapter} onChange={(e) => setChapter(e.target.value)} className={inputClassName} />
            </Field>

            <Field label="조 번호 *">
              <input
                value={articleNumber}
                onChange={(e) => setArticleNumber(e.target.value)}
                placeholder="제 1조"
                className={inputClassName}
              />
            </Field>

            <Field label="조 제목 *">
              <input value={title} onChange={(e) => setTitle(e.target.value)} className={inputClassName} />
            </Field>

            <section className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <h2 className="text-xl font-semibold text-slate-900">항</h2>

              <div className="mt-4 space-y-4">
                {clauses.map((clause, index) => (
                  <div key={index} className="rounded-2xl border border-slate-200 bg-white p-4">
                    <div className="mb-3 text-sm font-medium text-slate-700">
                      {clause.number}
                    </div>
                    <textarea
                      value={clause.content}
                      onChange={(e) => updateClause(index, "content", e.target.value)}
                      rows={4}
                      className={textareaClassName}
                    />
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={addClause}
                className="mt-4 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm text-slate-700 transition hover:bg-slate-50"
              >
                + 항 추가
              </button>
            </section>

            <Field label="태그 (쉼표 구분)">
              <input
                value={tags}
                onChange={(e) => setTags(e.target.value)}
                placeholder="총칙, 귀전, 판별"
                className={inputClassName}
              />
            </Field>

            <div className="flex justify-end">
              <button
                type="submit"
                className="rounded-2xl bg-sky-900 px-5 py-3 text-white transition hover:bg-sky-800"
              >
                저장
              </button>
            </div>
          </form>
        </main>
      </div>
    </div>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <div className="mb-2 text-sm font-medium text-slate-700">{label}</div>
      {children}
    </label>
  );
}

const inputClassName =
  "h-12 w-full rounded-2xl border border-slate-300 bg-white px-4 text-sm outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-200";

const textareaClassName =
  "w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-200";