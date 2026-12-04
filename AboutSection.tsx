/* ============================================================
   AboutSection - 사업 소개
   "왜 구매탄시장에 숏폼 홍보가 필요할까요?"
   Community-Craft Pedagogy Design
   ============================================================ */
import { useInView } from "../hooks/useInView";
import { MapPin, Smartphone, Store } from "lucide-react";

const MARKET_IMG = new URL("../../../media/mou-photo.png", import.meta.url).href;

const features = [
  {
    icon: MapPin,
    title: "가게를 비우기 어려운 상인을 위해",
    desc: "교육장으로 오기 어려운 상인을 위해 현장으로 찾아갑니다.",
    color: "oklch(0.42 0.12 145)",
    bg: "oklch(0.92 0.06 145)",
  },
  {
    icon: Smartphone,
    title: "스마트폰으로 쉽게 시작",
    desc: "복잡한 장비 없이 스마트폰으로 촬영하고 편집합니다.",
    color: "oklch(0.65 0.18 42)",
    bg: "oklch(0.95 0.06 42)",
  },
  {
    icon: Store,
    title: "우리 가게 홍보 기반 만들기",
    desc: "유튜브 채널과 숏폼 영상으로 우리 가게를 알립니다.",
    color: "oklch(0.55 0.20 25)",
    bg: "oklch(0.96 0.04 25)",
  },
];

export default function AboutSection() {
  const { ref, inView } = useInView();

  return (
    <section id="about" className="py-20 md:py-28" style={{ background: "oklch(0.985 0.008 85)" }}>
      <div className="container">
        <div
          ref={ref}
          className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center transition-all duration-700 ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {/* Left: image */}
          <div className="relative rounded-2xl overflow-hidden shadow-md order-2 lg:order-1">
            <img
              src={MARKET_IMG}
              alt="구매탄시장 AI 숏폼 지원 프로젝트 업무협약식"
              className="w-full object-cover"
              style={{ height: "380px" }}
            />
            {/* Overlay quote */}
            <div
              className="absolute bottom-0 left-0 right-0 p-5"
              style={{ background: "linear-gradient(to top, oklch(0.15 0.05 55 / 0.85), transparent)" }}
            >
              <p className="text-white text-sm font-medium leading-relaxed" style={{ fontFamily: "'Noto Serif KR', serif" }}>
                "학생은 배우고, 상인은 알리고, 시장은 살아납니다."
              </p>
            </div>
          </div>

          {/* Right: text */}
          <div className="order-1 lg:order-2">
            <div className="flex justify-start mb-4">
              <span
                className="section-badge"
                style={{ background: "oklch(0.88 0.06 145)", color: "oklch(0.28 0.10 145)" }}
              >
                📢 사업 소개
              </span>
            </div>
            <h2
              className="text-2xl sm:text-3xl md:text-4xl font-bold mb-5 leading-tight"
              style={{ fontFamily: "'Noto Serif KR', serif", color: "oklch(0.22 0.04 55)" }}
            >
              왜 구매탄시장에<br />
              <span style={{ color: "oklch(0.42 0.12 145)" }}>숏폼 홍보</span>가 필요할까요?
            </h2>

            {/* 숏폼 설명 */}
            <div
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium mb-5"
              style={{ background: "oklch(0.93 0.07 42 / 0.2)", color: "oklch(0.45 0.15 42)" }}
            >
              💡 숏폼이란? 스마트폰으로 보는 15초~1분 길이의 짧은 홍보 영상입니다.
            </div>

            <div className="space-y-3 mb-8 text-sm leading-relaxed" style={{ color: "oklch(0.38 0.04 55)" }}>
              <p>손님은 줄고 있지만, 우리 가게에는 아직 들려줄 이야기가 많습니다.</p>
              <p>가게를 비우기 어려운 상인을 위해 <strong style={{ color: "oklch(0.22 0.04 55)" }}>찾아가는 1:1 방식</strong>으로 진행합니다.</p>
              <p>스마트폰만 있으면 유튜브 채널 개설, 숏폼 촬영, 편집, 업로드까지 차근차근 배울 수 있습니다.</p>
              <p>이 사업은 상인의 온라인 홍보력을 높이고, 학생에게는 <strong style={{ color: "oklch(0.22 0.04 55)" }}>지역 문제를 해결하는 살아 있는 배움의 기회</strong>를 제공합니다.</p>
            </div>

            {/* Feature cards */}
            <div className="space-y-3">
              {features.map((f, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 p-4 rounded-xl transition-all duration-150 hover:-translate-y-0.5"
                  style={{ background: f.bg, border: `1px solid ${f.color}20` }}
                >
                  <span
                    className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{ background: "white" }}
                  >
                    <f.icon className="w-4 h-4" style={{ color: f.color }} />
                  </span>
                  <div>
                    <p className="font-semibold text-sm mb-0.5" style={{ color: "oklch(0.22 0.04 55)" }}>
                      {f.title}
                    </p>
                    <p className="text-xs leading-relaxed" style={{ color: "oklch(0.38 0.04 55)" }}>
                      {f.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
