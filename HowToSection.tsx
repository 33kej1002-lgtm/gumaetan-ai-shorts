/* ============================================================
   HowToSection - 우리 가게 숏폼 만드는 순서
   6-step timeline with warm styling
   Community-Craft Pedagogy Design
   ============================================================ */
import { useInView } from "../hooks/useInView";

const steps = [
  {
    step: "1단계",
    title: "우리 가게 대표 상품 정하기",
    desc: "가장 자신 있는 메뉴나 상품 하나를 고릅니다.",
    emoji: "🛒",
    color: "oklch(0.42 0.12 145)",
    bg: "oklch(0.92 0.06 145)",
  },
  {
    step: "2단계",
    title: "15초 영상 대본 만들기",
    desc: "첫 장면, 상품 소개, 장점, 가게명을 짧게 정리합니다.",
    emoji: "📝",
    color: "oklch(0.65 0.18 42)",
    bg: "oklch(0.95 0.06 42)",
  },
  {
    step: "3단계",
    title: "스마트폰으로 촬영하기",
    desc: "간판, 대표 상품, 사장님 한마디를 촬영합니다.",
    emoji: "📱",
    color: "oklch(0.55 0.20 25)",
    bg: "oklch(0.96 0.04 25)",
  },
  {
    step: "4단계",
    title: "CapCut으로 편집하기",
    desc: "불필요한 부분을 자르고, 자막과 음악을 넣습니다.",
    emoji: "✂️",
    color: "oklch(0.42 0.12 145)",
    bg: "oklch(0.92 0.06 145)",
  },
  {
    step: "5단계",
    title: "유튜브 쇼츠로 업로드하기",
    desc: "제목, 설명, 해시태그를 넣고 공개합니다.",
    emoji: "▶️",
    color: "oklch(0.65 0.18 42)",
    bg: "oklch(0.95 0.06 42)",
  },
  {
    step: "6단계",
    title: "링크 공유하고 홍보하기",
    desc: "웹페이지, 카카오톡, SNS에 링크를 공유합니다.",
    emoji: "📣",
    color: "oklch(0.55 0.20 25)",
    bg: "oklch(0.96 0.04 25)",
  },
];

export default function HowToSection() {
  const { ref, inView } = useInView();

  return (
    <section id="howto" className="py-20 md:py-28" style={{ background: "oklch(0.985 0.008 85)" }}>
      <div className="container">
        <div className="flex justify-center mb-4">
          <span
            className="section-badge"
            style={{ background: "oklch(0.42 0.12 145)", color: "white" }}
          >
            📋 숏폼 만드는 순서
          </span>
        </div>
        <div className="text-center mb-12">
          <h2
            className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4"
            style={{ fontFamily: "'Noto Serif KR', serif", color: "oklch(0.22 0.04 55)" }}
          >
            우리 가게 숏폼<br />
            <span style={{ color: "oklch(0.42 0.12 145)" }}>만드는 순서</span>
          </h2>
          <p className="text-base max-w-lg mx-auto" style={{ color: "oklch(0.38 0.04 55)" }}>
            스마트폰 하나로 6단계만 따라 하면 우리 가게 홍보 영상이 완성됩니다.
          </p>
        </div>

        <div
          ref={ref}
          className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 transition-all duration-700 ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {steps.map((step, i) => (
            <div
              key={i}
              className="relative rounded-2xl overflow-hidden shadow-sm hover:-translate-y-1 hover:shadow-md transition-all duration-200"
              style={{
                background: "white",
                border: "1.5px solid oklch(0.88 0.02 75)",
                transitionDelay: `${i * 60}ms`,
              }}
            >
              {/* Step number badge */}
              <div
                className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold"
                style={{ background: step.color, color: "white" }}
              >
                {i + 1}
              </div>

              {/* Header */}
              <div className="p-5 pb-4" style={{ background: step.bg }}>
                <span className="text-3xl mb-2 block">{step.emoji}</span>
                <p
                  className="text-xs font-semibold mb-1"
                  style={{ color: step.color }}
                >
                  {step.step}
                </p>
                <p
                  className="font-bold text-sm leading-snug"
                  style={{ fontFamily: "'Noto Serif KR', serif", color: "oklch(0.22 0.04 55)" }}
                >
                  {step.title}
                </p>
              </div>

              {/* Body */}
              <div className="p-4">
                <p className="text-sm leading-relaxed" style={{ color: "oklch(0.38 0.04 55)" }}>
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom tip */}
        <div
          className="mt-10 p-5 rounded-2xl flex items-start gap-3"
          style={{ background: "oklch(0.92 0.06 145 / 0.3)", border: "1.5px solid oklch(0.88 0.06 145)" }}
        >
          <span className="text-2xl flex-shrink-0">💡</span>
          <div>
            <p className="font-bold text-sm mb-1" style={{ color: "oklch(0.22 0.04 55)" }}>
              처음이라 걱정되시나요?
            </p>
            <p className="text-sm leading-relaxed" style={{ color: "oklch(0.38 0.04 55)" }}>
              삼일공업고등학교 학생 서포터즈가 1:1로 옆에서 함께 도와드립니다. 스마트폰 사용만 가능하면 충분합니다.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
