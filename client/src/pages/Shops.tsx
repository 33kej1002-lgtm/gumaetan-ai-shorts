/* ============================================================
   Shops - 구매탄시장 유튜브 채널 모음
   Community-Craft Pedagogy Design
   Colors: Cream White / Warm Beige / Warm Green / Orange Accent
   Fonts: Noto Serif KR (headings) + Noto Sans KR (body)
   ============================================================ */
import { useState } from "react";
import { Link } from "wouter";
import { Youtube, Phone, Search, ArrowLeft, ExternalLink } from "lucide-react";

interface Shop {
  no: number;
  name: string;
  owner: string;
  phone: string;
  category: string;
  youtubeUrl: string;
}

const ALL_SHOPS: Shop[] = [
  { no: 1,  name: "황금족발",       owner: "김영순", phone: "031-217-7877", category: "족발",       youtubeUrl: "https://www.youtube.com/@%EA%B9%80%EA%B4%91%EC%8B%9D-x9f" },
  { no: 2,  name: "경북닭집",       owner: "이현욱", phone: "031-215-3600", category: "의류",       youtubeUrl: "https://www.youtube.com/@%EC%A0%84%EA%B5%AD%ED%83%9D%EB%B0%B0%EA%B0%80%EB%8A%A5-y4p" },
  { no: 3,  name: "울엄마만두",     owner: "안현숙", phone: "031-216-8837", category: "만두",       youtubeUrl: "https://www.youtube.com/@%EA%B5%AC%EB%A7%A4%ED%83%84%EC%8B%9C%EC%9E%A5%EC%86%90%EB%A7%8C%EB%91%90-g4y3p" },
  { no: 4,  name: "경기마트",       owner: "박성복", phone: "031-214-2426", category: "마트",       youtubeUrl: "https://www.youtube.com/@%EB%B0%95%EC%9D%80%EC%A7%80-z9y" },
  { no: 5,  name: "나단청과",       owner: "임가람", phone: "031-211-6248", category: "과일",       youtubeUrl: "https://www.youtube.com/@%EC%B0%A8%ED%98%84%EC%98%A5-r9z" },
  { no: 6,  name: "엄마손반찬",     owner: "정대희", phone: "031-217-7524", category: "반찬",       youtubeUrl: "https://www.youtube.com/@%EC%A0%95%EB%8C%80%ED%9D%AC-b6t" },
  { no: 7,  name: "초록목장",       owner: "황동주", phone: "031-215-9557", category: "정육",       youtubeUrl: "https://www.youtube.com/@%EC%B4%88%EB%A1%9D%EB%AA%A9%EC%9E%A5" },
  { no: 8,  name: "효원만두분식",   owner: "김동관", phone: "010-2328-8809", category: "잡곡",      youtubeUrl: "https://www.youtube.com/@효원만두분식8809/shorts" },
  { no: 9,  name: "맛있는과일",     owner: "장길희", phone: "031-217-3993", category: "과일",       youtubeUrl: "https://www.youtube.com/@%EA%B5%AC%EB%A7%A4%ED%83%84%EC%8B%9C%EC%9E%A5%EB%A7%9B%EC%9E%88%EB%8A%94%EA%B3%BC%EC%9D%BC" },
  { no: 10, name: "도담만두",       owner: "김정수", phone: "031-214-7529", category: "만두",       youtubeUrl: "https://www.youtube.com/@%EA%B9%80%EC%A0%95%EC%88%98-s3t" },
  { no: 11, name: "동대문곱창",     owner: "이상민", phone: "031-215-9128", category: "떡갈비",     youtubeUrl: "https://www.youtube.com/@%EA%B5%AC%EB%A7%A4%ED%83%84%EC%8B%9C%EC%9E%A5%EB%8F%99%EB%8C%80%EB%AC%B8%EA%B3%B1%EC%B0%BD" },
  { no: 12, name: "연화건강원",     owner: "김이열", phone: "031-215-2075", category: "건강원",     youtubeUrl: "https://www.youtube.com/@%EA%B9%80%EC%9D%B4%EC%97%B4-c2d" },
  { no: 13, name: "아주조은젓갈",   owner: "박혜숙", phone: "031-212-7746", category: "젓갈",       youtubeUrl: "https://www.youtube.com/@%EC%95%84%EC%A3%BC%EC%A1%B0%EC%9D%80%EC%A0%93%EA%B0%88-5g5" },
  { no: 14, name: "땅스부대찌개",   owner: "정보영", phone: "031-212-4764", category: "부대찌개",   youtubeUrl: "https://www.youtube.com/@%EB%95%85%EC%8A%A4-4764" },
  { no: 15, name: "강원닭집",       owner: "최용선", phone: "031-215-9919", category: "닭",         youtubeUrl: "https://www.youtube.com/@%EA%B5%AC%EB%A7%A4%ED%83%84%EC%8B%9C%EC%9E%A5%EA%B0%95%EC%9B%90%EB%8B%AD%EC%A7%91" },
  { no: 16, name: "오늘은 분식",    owner: "이현미", phone: "031-212-3849", category: "분식",       youtubeUrl: "https://www.youtube.com/@minsungmom88/shorts" },
  { no: 17, name: "수정건해",       owner: "정문헌", phone: "031-215-7372", category: "건어물",     youtubeUrl: "https://www.youtube.com/@%EA%B5%AC%EB%A7%A4%ED%83%84%EC%8B%9C%EC%9E%A5%EC%88%98%EC%A0%95%EA%B1%B4%ED%95%B4" },
  { no: 18, name: "영아네",         owner: "도정혜", phone: "010-7193-3903", category: "일반음식",  youtubeUrl: "https://www.youtube.com/@%EA%B5%AC%EB%A7%A4%ED%83%84%EC%8B%9C%EC%9E%A5%EC%98%81%EC%95%84%EB%84%A4" },
  { no: 19, name: "홍앤족",         owner: "곽진숙", phone: "031-213-0883", category: "홍어·족발",  youtubeUrl: "https://www.youtube.com/@%ED%99%8D%EC%95%A4%EC%A1%B1" },
  { no: 20, name: "효정분식",       owner: "김효정", phone: "031-216-2135", category: "분식",       youtubeUrl: "https://www.youtube.com/@%ED%9A%A8%EC%A0%95%EB%B6%84%EC%8B%9D" },
  { no: 21, name: "대성칼국수",     owner: "안상근", phone: "010-5270-2427", category: "칼국수",    youtubeUrl: "https://www.youtube.com/@%EC%95%88%EB%8C%80%EA%B4%91-z7w" },
  { no: 22, name: "매탄반찬",       owner: "안옥희", phone: "010-9007-9096", category: "반찬",      youtubeUrl: "https://www.youtube.com/@%EB%A7%A4%ED%83%84%EB%B0%98%EC%B0%AC" },
  { no: 23, name: "매탄손만두",     owner: "윤지윤", phone: "031-215-3193", category: "만두",       youtubeUrl: "https://www.youtube.com/@%EB%A7%A4%ED%83%84%EC%86%90%EB%A7%8C%EB%91%90" },
  { no: 24, name: "모모정육점",       owner: "민경선", phone: "010-3177-3273", category: "정육점",   youtubeUrl: "https://www.youtube.com/@%EA%B5%AC%EB%A7%A4%ED%83%84%EC%8B%9C%EC%9E%A5-o5g/shorts" },
  { no: 25, name: "구매탄시장상인회", owner: "안상근", phone: "031-211-3936", category: "상인회",   youtubeUrl: "https://www.youtube.com/@%EA%B5%AC%EB%A7%A4%ED%83%84%EC%8B%9C%EC%9E%A5%EC%83%81%EC%9D%B8%ED%9A%8C" },
];

// 업종별 이모지 매핑
const CATEGORY_EMOJI: Record<string, string> = {
  족발: "🐷", 의류: "👗", 만두: "🥟", 마트: "🛒", 과일: "🍊",
  반찬: "🥗", 정육: "🥩", 잡곡: "🌾", 떡갈비: "🍖", 건강원: "🌿",
  젓갈: "🦐", 부대찌개: "🍲", 닭: "🍗", 분식: "🍱", 건어물: "🐟",
  일반음식: "🍽️", "홍어·족발": "🐙", 칼국수: "🍜", 상인회: "🏪",
  정육점: "🥩",
};

// 카테고리 목록 (중복 제거)
const CATEGORIES = ["전체", ...Array.from(new Set(ALL_SHOPS.map((s) => s.category)))];

// 카드 배경색 순환
const BG_COLORS = [
  { bg: "oklch(0.96 0.04 25)",  color: "oklch(0.45 0.18 25)" },
  { bg: "oklch(0.92 0.06 145)", color: "oklch(0.32 0.12 145)" },
  { bg: "oklch(0.95 0.06 42)",  color: "oklch(0.50 0.16 42)" },
  { bg: "oklch(0.93 0.04 220)", color: "oklch(0.38 0.12 220)" },
  { bg: "oklch(0.94 0.05 310)", color: "oklch(0.42 0.14 310)" },
];

export default function Shops() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("전체");

  const filtered = ALL_SHOPS.filter((shop) => {
    const matchSearch =
      shop.name.includes(search) ||
      shop.category.includes(search) ||
      shop.owner.includes(search);
    const matchCat = activeCategory === "전체" || shop.category === activeCategory;
    return matchSearch && matchCat;
  });

  return (
    <div className="min-h-screen" style={{ background: "oklch(0.97 0.015 75)", fontFamily: "'Noto Sans KR', sans-serif" }}>

      {/* ── 헤더 ── */}
      <header
        className="sticky top-0 z-50 shadow-sm"
        style={{ background: "white", borderBottom: "1px solid oklch(0.90 0.02 75)" }}
      >
        <div className="container py-3 flex items-center justify-between gap-4">
          <Link asChild href="/">
            <a className="flex items-center gap-2 text-sm font-medium hover:opacity-70 transition-opacity"
               style={{ color: "oklch(0.42 0.12 145)" }}>
              <ArrowLeft className="w-4 h-4" />
              메인으로
            </a>
          </Link>
          <span
            className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold whitespace-nowrap"
            style={{ background: "oklch(0.95 0.04 260)", color: "oklch(0.35 0.12 260)", border: "1px solid oklch(0.82 0.08 260)" }}
          >
            🏙️ 2026 수원시도시재단 마을리빙랩사업
          </span>
          <div className="flex items-center gap-2">
            <span className="text-lg">🏪</span>
            <span className="font-bold text-sm sm:text-base" style={{ fontFamily: "'Noto Serif KR', serif", color: "oklch(0.22 0.04 55)" }}>
              구매탄시장 유튜브 채널 모음
            </span>
          </div>
          <span className="text-xs px-2 py-1 rounded-full font-semibold"
                style={{ background: "oklch(0.92 0.06 145)", color: "oklch(0.28 0.12 145)" }}>
            {ALL_SHOPS.length}개 채널
          </span>
        </div>
      </header>

      {/* ── 히어로 배너 ── */}
      <section
        className="py-12 md:py-16 text-center"
        style={{ background: "linear-gradient(135deg, oklch(0.28 0.08 55) 0%, oklch(0.35 0.10 120) 100%)" }}
      >
        <div className="container">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-4"
               style={{ background: "oklch(0.42 0.12 145)", color: "white" }}>
            📺 구매탄시장 AI 숏폼 지원 프로젝트
          </div>
          <h1
            className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white mb-3"
            style={{ fontFamily: "'Noto Serif KR', serif", lineHeight: 1.4 }}
          >
            구매탄시장 상인들이 직접 만든<br />
            <span style={{ color: "oklch(0.82 0.15 90)" }}>유튜브 채널</span>을 만나보세요
          </h1>
          <p className="text-sm sm:text-base max-w-xl mx-auto" style={{ color: "oklch(0.80 0.03 75)" }}>
            매탄1동 × 주민자치회 × 구매탄시장상인회 × 삼일공업고등학교가 함께한<br />
            찾아가는 1:1 숏폼 제작 지원 사업의 결과물입니다.
          </p>
        </div>
      </section>

      {/* ── 검색 & 필터 ── */}
      <section className="py-6 sticky top-[57px] z-40 shadow-sm" style={{ background: "white" }}>
        <div className="container space-y-3">
          {/* 검색창 */}
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: "oklch(0.60 0.04 60)" }} />
            <input
              type="text"
              placeholder="가게 이름, 업종으로 검색..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 rounded-xl text-sm outline-none transition-all"
              style={{
                background: "oklch(0.96 0.015 75)",
                border: "1.5px solid oklch(0.88 0.03 75)",
                color: "oklch(0.22 0.04 55)",
              }}
            />
          </div>
          {/* 카테고리 필터 */}
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className="flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold transition-all duration-150 active:scale-95"
                style={
                  activeCategory === cat
                    ? { background: "oklch(0.42 0.12 145)", color: "white" }
                    : { background: "oklch(0.93 0.03 75)", color: "oklch(0.38 0.04 55)" }
                }
              >
                {cat === "전체" ? `전체 (${ALL_SHOPS.length})` : `${CATEGORY_EMOJI[cat] ?? "🏪"} ${cat}`}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── 카드 그리드 ── */}
      <main className="py-8">
        <div className="container">
          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-4xl mb-3">🔍</p>
              <p className="font-bold text-base mb-1" style={{ color: "oklch(0.22 0.04 55)" }}>검색 결과가 없습니다</p>
              <p className="text-sm" style={{ color: "oklch(0.52 0.04 60)" }}>다른 검색어나 카테고리를 선택해 보세요.</p>
            </div>
          ) : (
            <>
              <p className="text-xs mb-4" style={{ color: "oklch(0.52 0.04 60)" }}>
                총 <strong style={{ color: "oklch(0.42 0.12 145)" }}>{filtered.length}개</strong> 가게
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {filtered.map((shop, i) => {
                  const palette = BG_COLORS[i % BG_COLORS.length];
                  const emoji = CATEGORY_EMOJI[shop.category] ?? "🏪";
                  return (
                    <div
                      key={shop.no}
                      className="flex flex-col rounded-2xl overflow-hidden shadow-sm hover:-translate-y-1 hover:shadow-md transition-all duration-200"
                      style={{ background: "white", border: "1.5px solid oklch(0.90 0.02 75)" }}
                    >
                      {/* 카드 헤더 */}
                      <div className="px-4 pt-4 pb-3 flex items-center gap-3" style={{ background: palette.bg }}>
                        <span className="text-2xl">{emoji}</span>
                        <div className="min-w-0">
                          <p
                            className="font-extrabold text-base leading-tight truncate"
                            style={{ fontFamily: "'Noto Serif KR', serif", color: palette.color }}
                          >
                            {shop.name}
                          </p>
                          <span
                            className="inline-block mt-0.5 px-2 py-0.5 rounded-full text-xs font-medium"
                            style={{ background: "white", color: palette.color }}
                          >
                            {shop.category}
                          </span>
                        </div>
                      </div>

                      {/* 카드 바디 */}
                      <div className="px-4 py-3 flex-1 space-y-2">
                        <div className="flex items-center gap-1.5">
                          <Phone className="w-3 h-3 flex-shrink-0" style={{ color: "oklch(0.55 0.04 60)" }} />
                          <span className="text-xs" style={{ color: "oklch(0.38 0.04 55)" }}>{shop.phone}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs" style={{ color: "oklch(0.55 0.04 60)" }}>No.{shop.no}</span>
                          <span className="text-xs" style={{ color: "oklch(0.65 0.03 60)" }}>·</span>
                          <span className="text-xs" style={{ color: "oklch(0.55 0.04 60)" }}>{shop.owner} 사장님</span>
                        </div>
                      </div>

                      {/* 카드 푸터 */}
                      <div className="px-4 pb-4 flex gap-2">
                        <a
                          href={shop.youtubeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-semibold transition-all duration-150 active:scale-95 hover:opacity-80"
                          style={{
                            background: palette.color,
                            color: "white",
                          }}
                        >
                          <Youtube className="w-3.5 h-3.5" />
                          유튜브 채널 보기
                        </a>
                        <a
                          href={`tel:${shop.phone.replace(/-/g, "")}`}
                          className="flex items-center justify-center gap-1 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all duration-150 active:scale-95 hover:opacity-80"
                          style={{
                            background: "oklch(0.93 0.03 75)",
                            color: "oklch(0.38 0.04 55)",
                            border: "1px solid oklch(0.86 0.03 75)",
                          }}
                        >
                          <Phone className="w-3.5 h-3.5" />
                          전화
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </main>

      {/* ── 푸터 ── */}
      <footer className="py-8 mt-4" style={{ background: "oklch(0.22 0.04 55)", color: "oklch(0.65 0.03 60)" }}>
        <div className="container text-center space-y-2">
          <p className="text-sm font-semibold text-white" style={{ fontFamily: "'Noto Serif KR', serif" }}>
            구매탄시장 AI 숏폼 지원 프로젝트
          </p>
          <p className="text-xs">매탄1동 행정복지센터 × 주민자치회 × 구매탄시장상인회 × 삼일공업고등학교</p>
          <p className="text-xs">031-5191-8610 | 수원시 영통구 매탄1동 행정복지센터</p>
          <Link asChild href="/">
            <a className="inline-flex items-center gap-1.5 mt-3 text-xs hover:text-white transition-colors"
               style={{ color: "oklch(0.55 0.04 60)" }}>
              <ExternalLink className="w-3 h-3" />
              메인 페이지로 돌아가기
            </a>
          </Link>
        </div>
      </footer>
    </div>
  );
}
