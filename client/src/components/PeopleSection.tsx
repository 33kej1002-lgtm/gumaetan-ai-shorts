/* ============================================================
   PeopleSection - 함께 만드는 구매탄시장 디지털 홍보
   4 participant cards with warm styling
   Community-Craft Pedagogy Design
   ============================================================ */
import { useInView } from "../hooks/useInView";

const people = [
  {
    emoji: "🏛️",
    name: "매탄1동",
    role: "사업 기획과 현장 연결",
    desc: "주민 생활과 가장 가까운 행정 단위에서 사업을 기획하고 상인과 학생을 연결합니다.",
    color: "oklch(0.42 0.12 145)",
    bg: "oklch(0.92 0.06 145)",
  },
  {
    emoji: "🤝",
    name: "매탄1동주민자치회",
    role: "주민 참여와 지역 확산 지원",
    desc: "지역 주민의 참여를 이끌고 사업이 지역 전체로 확산될 수 있도록 지원합니다.",
    color: "oklch(0.65 0.18 42)",
    bg: "oklch(0.95 0.06 42)",
  },
  {
    emoji: "🏪",
    name: "구매탄시장상인회",
    role: "참여 상점 모집과 현장 협력",
    desc: "구매탄시장 상인들이 적극적으로 참여할 수 있도록 모집하고 현장에서 협력합니다.",
    color: "oklch(0.55 0.20 25)",
    bg: "oklch(0.96 0.04 25)",
  },
  {
    emoji: "🎓",
    name: "삼일공업고등학교\n학생 서포터즈",
    role: "상인 1:1 매칭, 유튜브 채널 개설과 숏폼 제작 지원",
    desc: "학생 서포터즈가 상인과 1:1로 매칭되어 유튜브 채널 개설부터 숏폼 제작까지 직접 도와드립니다.",
    color: "oklch(0.42 0.12 145)",
    bg: "oklch(0.92 0.06 145)",
  },
];

export default function PeopleSection() {
  const { ref, inView } = useInView();

  return (
    <section id="people" className="py-20 md:py-28" style={{ background: "oklch(0.94 0.025 80)" }}>
      <div className="container">
        <div className="flex justify-center mb-4">
          <span
            className="section-badge"
            style={{ background: "oklch(0.88 0.06 145)", color: "oklch(0.28 0.10 145)" }}
          >
            🤝 함께하는 사람들
          </span>
        </div>
        <div className="text-center mb-12">
          <h2
            className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4"
            style={{ fontFamily: "'Noto Serif KR', serif", color: "oklch(0.22 0.04 55)" }}
          >
            함께 만드는<br />
            <span style={{ color: "oklch(0.42 0.12 145)" }}>구매탄시장 디지털 홍보</span>
          </h2>
          <p
            className="text-base max-w-lg mx-auto font-medium"
            style={{ color: "oklch(0.65 0.18 42)", fontFamily: "'Noto Serif KR', serif" }}
          >
            "학생은 배우고, 상인은 알리고, 시장은 살아납니다."
          </p>
        </div>

        <div
          ref={ref}
          className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 transition-all duration-700 ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {people.map((p, i) => (
            <div
              key={i}
              className="flex flex-col rounded-2xl overflow-hidden shadow-sm hover:-translate-y-1 hover:shadow-md transition-all duration-200"
              style={{
                background: "white",
                border: "1.5px solid oklch(0.88 0.02 75)",
                transitionDelay: `${i * 60}ms`,
              }}
            >
              {/* Header */}
              <div className="p-5 text-center" style={{ background: p.bg }}>
                <span className="text-4xl block mb-2">{p.emoji}</span>
                <p
                  className="font-bold text-sm leading-snug whitespace-pre-line"
                  style={{ fontFamily: "'Noto Serif KR', serif", color: p.color }}
                >
                  {p.name}
                </p>
              </div>

              {/* Body */}
              <div className="p-4 flex-1">
                <div
                  className="inline-block px-2 py-1 rounded-lg text-xs font-semibold mb-3 leading-snug"
                  style={{ background: p.bg, color: p.color }}
                >
                  {p.role}
                </div>
                <p className="text-xs leading-relaxed" style={{ color: "oklch(0.38 0.04 55)" }}>
                  {p.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Matching flow */}
        <div
          className="mt-10 p-6 rounded-2xl"
          style={{ background: "oklch(0.42 0.12 145)", color: "white" }}
        >
          <p className="text-center font-semibold text-sm mb-4 opacity-80">학생 서포터즈 매칭 과정</p>
          <div className="flex flex-wrap justify-center items-center gap-2 text-sm font-medium">
            {["학생 교육 이수", "→", "상인과 1:1 매칭", "→", "가게 방문", "→", "유튜브 채널 개설", "→", "숏폼 제작 & 업로드"].map((step, i) => (
              <span
                key={i}
                className={step === "→" ? "opacity-50" : "px-3 py-1.5 rounded-lg"}
                style={step !== "→" ? { background: "oklch(0.98 0.008 85 / 0.15)" } : {}}
              >
                {step}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
