import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router";
import {
  Bookmark,
  Building2,
  ChevronRight,
  Clock3,
  FileSearch,
  Gavel,
  Search,
  ShieldUser,
} from "lucide-react";
import logo from "../../assets/4c955a3ee0d2f77fd3b722c45182255b097c2d13.png";
type MenuItem = {
  id: number;
  label: string;
  description: string;
  path: string;
  accent: string;
  Icon: typeof ShieldUser;
};

type RecentItem = {
  id: number;
  title: string;
  category: string;
  time: string;
  accent: string;
  Icon: typeof ShieldUser;
  path: string;
};

export function Home() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");

  const menuItems = useMemo<MenuItem[]>(
    () => [
      {
        id: 1,
        label: "개인정보",
        description: "인물 · 신상 기록 · 관계",
        path: "/personal-info",
        accent: "bg-sky-500/70",
        Icon: ShieldUser,
      },
      {
        id: 2,
        label: "조직도",
        description: "부서 · 체계 · 소속 정보",
        path: "/organization",
        accent: "bg-emerald-500/70",
        Icon: Building2,
      },
      {
        id: 3,
        label: "법률",
        description: "규정 · 조항 · 판정 기준",
        path: "/law",
        accent: "bg-amber-600/70",
        Icon: Gavel,
      },
      {
        id: 4,
        label: "상세검색",
        description: "통합 탐색 · 키워드 조회",
        path: "/search",
        accent: "bg-violet-500/70",
        Icon: FileSearch,
      },
    ],
    [],
  );

  const fallbackRecentItems = useMemo<RecentItem[]>(
  () => [
    {
      id: 1,
      title: "박태랑 · 인물 정보",
      category: "개인정보",
      time: "2시간 전",
      accent: "bg-sky-100 text-sky-700",
      Icon: ShieldUser,
      path: "/personal-info",
    },
    {
      id: 2,
      title: "형사2팀 · 부서 정보",
      category: "조직도",
      time: "어제",
      accent: "bg-emerald-100 text-emerald-700",
      Icon: Building2,
      path: "/organization",
    },
    {
      id: 3,
      title: "귀전 개체 관리 조항 7조",
      category: "법률",
      time: "3일 전",
      accent: "bg-amber-100 text-amber-700",
      Icon: Gavel,
      path: "/law",
    },
    {
      id: 4,
      title: "서유진 · 인물 정보",
      category: "개인정보",
      time: "5일 전",
      accent: "bg-sky-100 text-sky-700",
      Icon: ShieldUser,
      path: "/personal-info",
    },
  ],
  [],
);

const [recentItems, setRecentItems] = useState<RecentItem[]>(fallbackRecentItems);
const submitSearch = () => {
  const trimmed = searchQuery.trim();
  if (!trimmed) {
    navigate("/characters");
    return;
  }
  navigate(`/characters?q=${encodeURIComponent(trimmed)}`);
};

  const quickKeywords = ["주요 인물", "수사 조직", "주요 법률 조항"];
useEffect(() => {
  const saved = localStorage.getItem("homeRecentItems");
  if (!saved) return;

  try {
    const parsed = JSON.parse(saved) as Array<{
      id: number;
      title: string;
      category: string;
      time: string;
      accent: string;
      icon: "personal" | "organization" | "law" | "search";
      path: string;
    }>;

    const iconMap = {
      personal: ShieldUser,
      organization: Building2,
      law: Gavel,
      search: FileSearch,
    };

    setRecentItems(
      parsed.map((item) => ({
        ...item,
        Icon: iconMap[item.icon],
      })),
    );
  } catch (error) {
    console.error("최근 열람 데이터를 불러오지 못했습니다.", error);
  }
}, []);
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.95),_rgba(226,232,240,0.92)_55%,_rgba(214,223,235,0.98))] px-4 py-4 sm:px-6 sm:py-6 lg:px-8">
      <div className="mx-auto w-full max-w-6xl">
        <main className="overflow-hidden rounded-[2rem] border border-white/70 bg-white/65 shadow-[0_20px_60px_rgba(15,23,42,0.14)] backdrop-blur-sm">
          <div className="mx-auto max-w-5xl px-5 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-12">
            <header className="text-center">
              <div className="mb-5 flex justify-center">
                <div className="flex h-20 w-20 items-center justify-center rounded-full border border-slate-200/80 bg-white/90 shadow-sm sm:h-24 sm:w-24">
                  <img
                    src={logo}
                    alt="벽사경찰서 로고"
                    className="h-14 w-14 object-contain sm:h-16 sm:w-16"
                  />
                </div>
              </div>

              <h1 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
                청명시 벽사경찰서
              </h1>

              <div className="mt-4 flex items-center justify-center gap-3 text-slate-600">
                <span className="h-px w-10 bg-slate-300 sm:w-14" />
                <p className="text-base sm:text-xl">귀전경찰 정보 아카이브</p>
                <span className="h-px w-10 bg-slate-300 sm:w-14" />
              </div>
            </header>

            <section className="mt-8 sm:mt-10">
              <div className="rounded-[1.75rem] border border-slate-200/80 bg-white/90 p-2 shadow-[0_18px_40px_rgba(51,65,85,0.12)]">
                <div className="flex flex-col gap-2 sm:flex-row">
                  <div className="relative flex-1">
                    <Search className="pointer-events-none absolute left-5 top-1/2 h-6 w-6 -translate-y-1/2 text-slate-500" />
                    <input
                      value={searchQuery}
                      onChange={(event) => setSearchQuery(event.target.value)}
                      onKeyDown={(event) => {
                        if (event.key === "Enter") submitSearch();
                      }}
                      type="text"
                      placeholder="인물, 조직, 법률 등을 검색하세요"
                      className="h-16 w-full rounded-[1.4rem] border-0 bg-transparent pl-14 pr-5 text-base text-slate-900 outline-none placeholder:text-slate-500 sm:text-xl"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={submitSearch}
                    aria-label="검색"
                    className="inline-flex h-16 items-center justify-center rounded-[1.4rem] bg-sky-900 px-6 text-white transition hover:bg-sky-800 sm:w-20 sm:px-0"
                  >
                    <Search className="h-7 w-7" />
                  </button>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2 text-sm text-slate-700 sm:text-base">
                <span className="mr-1 font-medium text-slate-700">추천 검색</span>
                {quickKeywords.map((keyword) => (
                  <button
                    key={keyword}
                    type="button"
                    onClick={() => {
  setSearchQuery(keyword);
  navigate(`/characters?q=${encodeURIComponent(keyword)}`);
}}
                    className="rounded-full border border-white/80 bg-white/55 px-4 py-2 text-slate-700 shadow-sm transition hover:bg-white"
                  >
                    {keyword}
                  </button>
                ))}
              </div>
            </section>

            <section className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {menuItems.map(({ id, label, description, path, accent, Icon }) => (
              <button
              key={id}
              type="button"
              onClick={() => navigate(path)}
              className="group rounded-[1.75rem] border border-white/80 bg-white/72 p-6 text-left shadow-[0_16px_38px_rgba(51,65,85,0.10)] transition hover:-translate-y-0.5 hover:bg-white"
              >
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-50 text-slate-700 shadow-sm ring-1 ring-slate-200/70">
             <Icon className="h-8 w-8" />
             </div>

            <div className="text-2xl font-semibold tracking-tight text-slate-950">
              {label}
            </div>

            <div className="mt-3 min-h-14 text-base leading-7 text-slate-700">
              {description}
            </div>

            <div className="mt-6 flex items-center justify-between">
            <span className={`h-1.5 w-12 rounded-full ${accent}`} />
            <ChevronRight className="h-7 w-7 text-slate-800 transition group-hover:translate-x-1" />
            </div>
          </button>
        ))}
            </section>

            <section className="mt-10 border-t border-slate-200/80 pt-8">
              <div className="mb-4 flex items-center justify-between gap-4">
                <h2 className="text-2xl font-semibold text-slate-900 sm:text-3xl">최근 열람</h2>
                <button
                  type="button"
                  onClick={() => navigate("/search")}
                  className="inline-flex items-center gap-1 text-base text-slate-600 transition hover:text-slate-900"
                >
                  전체 보기
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>

              <div className="space-y-3">
                {recentItems.map(({ id, title, category, time, accent, Icon, path }) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => navigate(path)}
                    className="flex w-full flex-col gap-3 rounded-[1.35rem] border border-white/70 bg-white/78 px-5 py-4 text-left shadow-[0_10px_28px_rgba(51,65,85,0.08)] transition hover:bg-white sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex min-w-0 items-center gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-50 text-slate-700 ring-1 ring-slate-200/80">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="truncate text-lg text-slate-900 sm:text-xl">{title}</span>
                    </div>

                    <div className="flex items-center gap-3 sm:gap-4">
                      <span className={`rounded-xl px-3 py-2 text-sm font-medium ${accent}`}>
                        {category}
                      </span>
                      <span className="text-sm text-slate-500 sm:text-base">{time}</span>
                    </div>
                  </button>
                ))}
              </div>
            </section>

            <section className="mt-8 grid grid-cols-1 gap-4 border-t border-transparent pt-0 sm:grid-cols-2">
              <button
                type="button"
                className="flex items-center gap-4 rounded-[1.55rem] border border-white/80 bg-white/72 px-6 py-5 text-left shadow-[0_12px_30px_rgba(51,65,85,0.10)] transition hover:bg-white"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-50 text-slate-700 ring-1 ring-slate-200/70">
                  <Clock3 className="h-7 w-7" />
                </div>
                <span className="text-2xl font-semibold text-slate-900">최근 열람</span>
              </button>

              <button
                type="button"
                className="flex items-center gap-4 rounded-[1.55rem] border border-white/80 bg-white/72 px-6 py-5 text-left shadow-[0_12px_30px_rgba(51,65,85,0.10)] transition hover:bg-white"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-50 text-slate-700 ring-1 ring-slate-200/70">
                  <Bookmark className="h-7 w-7" />
                </div>
                <span className="text-2xl font-semibold text-slate-900">북마크</span>
              </button>
            </section>

            <footer className="mt-10 text-center text-sm text-slate-500 sm:text-base">
              © Cheongmyeong Spirit Police · 정보 아카이브 시스템
            </footer>
          </div>
        </main>
      </div>
    </div>
  );
}
