import { useNavigate } from "react-router";
import { ChevronRight, ShieldUser } from "lucide-react";

export function GMHome() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <main className="rounded-[2rem] border border-white/70 bg-white/85 p-6 shadow-[0_20px_60px_rgba(15,23,42,0.10)] sm:p-8 lg:p-10">
          <h1 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            GM 관리 화면
          </h1>
          <p className="mt-3 text-slate-600">
            귀전경찰 데이터 입력 및 수정용 페이지
          </p>

          <section className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
            <button
              type="button"
              onClick={() => navigate("/gm/characters")}
              className="group rounded-[1.5rem] border border-slate-200 bg-white p-6 text-left shadow-sm transition hover:-translate-y-0.5 hover:bg-slate-50"
            >
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-700">
                <ShieldUser className="h-7 w-7" />
              </div>

              <div className="text-2xl font-semibold text-slate-900">
                인물 관리
              </div>

              <div className="mt-3 text-base leading-7 text-slate-600">
                인물 정보 등록, 수정, 삭제
              </div>

              <div className="mt-6 flex justify-end">
                <ChevronRight className="h-6 w-6 text-slate-700 transition group-hover:translate-x-1" />
              </div>
            </button>
          </section>
        </main>
      </div>
    </div>
  );
}