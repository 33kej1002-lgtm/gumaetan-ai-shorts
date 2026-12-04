/* ============================================================
   HeroSection - Community-Craft Pedagogy Design
   Full-bleed image with warm overlay, serif headline
   ============================================================ */
import { ChevronDown } from "lucide-react";
import { Link } from "wouter";

const HERO_IMG = new URL("../../../media/hero-market.webp", import.meta.url).href;

export default function HeroSection() {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="top"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${HERO_IMG})` }}
      />
      {/* Warm overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.15 0.05 55 / 0.72) 0%, oklch(0.22 0.08 145 / 0.55) 100%)",
        }}
      />

      {/* Content */}
      <div className="container relative z-10 py-24 pt-32">
        <div className="max-w-2xl">
          {/* Badge */}
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-semibold mb-6 animate-fade-in"
            style={{
              background: "oklch(0.65 0.18 42 / 0.9)",
              color: "white",
              backdropFilter: "blur(4px)",
            }}
          >
            <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
            매탄1동 × 주민자치회 × 구매탄시장상인회 × 삼일공업고등학교
          </div>

          {/* 마을리빙랩 배지 */}
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-semibold mb-6 animate-fade-in"
            style={{
              background: "oklch(0.95 0.04 260 / 0.92)",
              color: "oklch(0.25 0.12 260)",
              backdropFilter: "blur(4px)",
            }}
          >
            🏙️ 2026 수원시도시재단 마을리빙랩사업
          </div>

          {/* Main headline */}
          <h1
            className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight mb-4 text-white animate-fade-up"
            style={{ fontFamily: "'Noto Serif KR', serif", animationDelay: "0.1s", opacity: 0 }}
          >
            AI를 몰라도,<br />
            <span style={{ color: "oklch(0.93 0.07 42)" }}>우리 가게 홍보 영상은</span><br />
            만들 수 있습니다
          </h1>

          {/* Sub headline */}
          <p
            className="text-base sm:text-lg text-white/90 mb-8 leading-relaxed animate-fade-up"
            style={{ animationDelay: "0.2s", opacity: 0 }}
          >
            매탄1동이 구매탄시장 상인과 함께하는<br className="hidden sm:block" />
            찾아가는 1:1 숏폼 제작 지원
          </p>

          {/* CTA Buttons */}
          <div
            className="flex flex-col sm:flex-row gap-3 animate-fade-up"
            style={{ animationDelay: "0.3s", opacity: 0 }}
          >
            <Link asChild href="/shops">
              <a
                className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-white transition-all duration-150 active:scale-95 hover:brightness-110"
                style={{ background: "oklch(0.42 0.12 145)", fontSize: "0.9375rem" }}
              >
                🎬 참여 상점 영상 보기
              </a>
            </Link>
            <button
              onClick={() => scrollTo("#howto")}
              className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold transition-all duration-150 active:scale-95 hover:brightness-110"
              style={{
                background: "white",
                color: "oklch(0.22 0.04 55)",
                fontSize: "0.9375rem",
              }}
            >
              📱 숏폼 만드는 법 보기
            </button>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={() => scrollTo("#about")}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 text-white/70 hover:text-white transition-colors"
        aria-label="아래로 스크롤"
      >
        <span className="text-xs font-medium">더 알아보기</span>
        <ChevronDown className="w-5 h-5 animate-bounce" />
      </button>
    </section>
  );
}
