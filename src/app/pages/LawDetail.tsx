import { useParams } from "react-router";
import { getStoredLawById } from "../../lib/gmLawStorage";

export function LawDetail() {
  const { id = "" } = useParams();
  const law = getStoredLawById(id);

  if (!law) {
    return (
      <div className="min-h-screen bg-slate-100 p-8">
        <div className="mx-auto max-w-4xl rounded-2xl border border-slate-200 bg-white p-6">
          해당 법률을 찾을 수 없습니다.
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <main className="rounded-[2rem] border border-white/70 bg-white/85 p-6 shadow-[0_20px_60px_rgba(15,23,42,0.10)] sm:p-8">
          <header className="mb-8">
            <div className="text-sm text-slate-500">
              {law.book} · {law.chapter}
            </div>
            <h1 className="mt-2 text-3xl font-semibold text-slate-900">
              {law.articleNumber} {law.title}
            </h1>
          </header>

          <section className="space-y-4">
            {law.clauses.map((clause) => (
              <div
                key={clause.number}
                className="rounded-2xl border border-slate-200 bg-white p-5"
              >
                <div className="text-base font-semibold text-slate-900">
                  - {clause.number}
                </div>
                <p className="mt-3 whitespace-pre-wrap text-base leading-8 text-slate-700">
                  {clause.content}
                </p>
              </div>
            ))}
          </section>
        </main>
      </div>
    </div>
  );
}