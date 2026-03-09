import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { Trash2 } from "lucide-react";
import type { LawArticle } from "../../../types/archive";
import {
  getStoredLawById,
  splitCommaValues,
  updateStoredLaw,
} from "../../../lib/gmLawStorage";

type ClauseInput = {
  number: string;
  content: string;
};

export function GMLawEdit() {
  const navigate = useNavigate();
  const { id = "" } = useParams();

  const [book, setBook] = useState("");
  const [chapter, setChapter] = useState("");
  const [articleNumber, setArticleNumber] = useState("");
  const [title, setTitle] = useState("");
  const [tags, setTags] = useState("");
  const [clauses, setClauses] = useState<ClauseInput[]>([]);

  useEffect(() => {
    const law = getStoredLawById(id);
    if (!law) return;

    setBook(law.book);
    setChapter(law.chapter);
    setArticleNumber(law.articleNumber);
    setTitle(law.title);
    setTags(law.tags.join(", "));
    setClauses(
      law.clauses.map((clause, index) => ({
        number: `${index + 1}항`,
        content: clause.content,
      })),
    );
  }, [id]);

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

  const removeClause = (index: number) => {
    setClauses((prev) => {
      const next = prev.filter((_, i) => i !== index);
      return next.map((clause, i) => ({
        ...clause,
        number: `${i + 1}항`,
      }));
    });
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!articleNumber.trim() || !title.trim()) {
      alert("조 번호와 제목은 필수입니다.");
      return;
    }

    const nextLaw: LawArticle = {
      id,
      book: book.trim(),
      chapter: chapter.trim(),
      articleNumber: articleNumber.trim(),
      title: title.trim(),
      clauses: clauses
        .map((clause, index) => ({
          number: `${index + 1}항`,
          content: clause.content.trim(),
        }))
        .filter((clause) => clause.content),
      tags: splitCommaValues(tags),
      updatedAt: new Date().toISOString(),
    };

    updateStoredLaw(id, nextLaw);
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

            <h1 className="text-3xl font-semibold text-slate-900">법률 수정</h1>
            <p className="mt-2 text-slate-600">
              기존 법률 조문을 수정합니다.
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
              <input value={articleNumber} onChange={(e) => setArticleNumber(e.target.value)} className={inputClassName} />
            </Field>

            <Field label="조 제목 *">
              <input value={title} onChange={(e) => setTitle(e.target.value)} className={inputClassName} />
            </Field>

            <section className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <div className="flex items-center justify-between gap-4">
                <h2 className="text-xl font-semibold text-slate-900">항 편집</h2>

                <button
                  type="button"
                  onClick={addClause}
                  className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm text-slate-700 transition hover:bg-slate-50"
                >
                  + 항 추가
                </button>
              </div>

              <div className="mt-5 space-y-4">
                {clauses.map((clause, index) => (
                  <div
                    key={index}
                    className="rounded-2xl border border-slate-200 bg-white p-4"
                  >
                    <div className="mb-3 flex items-center justify-between gap-4">
                      <div className="text-sm font-medium text-slate-700">
                        {index + 1}항
                      </div>

                      {clauses.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeClause(index)}
                          className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-sm text-rose-700 transition hover:bg-rose-100"
                        >
                          <Trash2 className="h-4 w-4" />
                          삭제
                        </button>
                      )}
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
            </section>

            <Field label="태그 (쉼표 구분)">
              <input value={tags} onChange={(e) => setTags(e.target.value)} className={inputClassName} />
            </Field>

            <div className="flex justify-end">
              <button
                type="submit"
                className="rounded-2xl bg-sky-900 px-5 py-3 text-white transition hover:bg-sky-800"
              >
                수정 저장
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