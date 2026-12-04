/* ============================================================
   FaqSection - 자주 묻는 질문
   Accordion FAQ with warm styling
   Community-Craft Pedagogy Design
   ============================================================ */
import { useState } from "react";
import { useInView } from "../hooks/useInView";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    q: "AI를 몰라도 할 수 있나요?",
    a: "네. 스마트폰 사용만 가능하면 충분합니다. 학생 서포터즈와 함께 단계별로 진행합니다.",
  },
  {
    q: "유튜브 채널이 없어도 가능한가요?",
    a: "가능합니다. 유튜브 채널 개설부터 함께 도와드립니다.",
  },
  {
    q: "스마트폰만 있어도 되나요?",
    a: "네. 별도 카메라나 장비 없이 스마트폰으로 촬영하고 편집할 수 있습니다.",
  },
  {
    q: "영상 편집을 처음 해도 가능한가요?",
    a: "가능합니다. CapCut 등 쉬운 편집 도구를 활용해 기본 편집부터 안내합니다.",
  },
  {
    q: "만든 영상은 어디에서 볼 수 있나요?",
    a: "이 웹페이지의 '참여 상점 영상 모음'에서 상점별 유튜브 채널과 쇼츠 영상 링크를 확인할 수 있습니다.",
  },
  {
    q: "유튜브 채널아트와 프로필 이미지는 어떻게 만들 수 있나요?",
    a: "페이지 안에 있는 '유튜브 배너·프로필 프롬프트 생성기'를 활용하면 가게 이름만 입력해도 이미지 제작용 프롬프트를 쉽게 만들 수 있습니다.",
  },
];

export default function FaqSection() {
  const { ref, inView } = useInView();
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="py-20 md:py-28" style={{ background: "oklch(0.985 0.008 85)" }}>
      <div className="container">
        <div className="flex justify-center mb-4">
          <span
            className="section-badge"
            style={{ background: "oklch(0.88 0.06 145)", color: "oklch(0.28 0.10 145)" }}
          >
            ❓ 자주 묻는 질문
          </span>
        </div>
        <div className="text-center mb-12">
          <h2
            className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4"
            style={{ fontFamily: "'Noto Serif KR', serif", color: "oklch(0.22 0.04 55)" }}
          >
            궁금한 점이 있으신가요?
          </h2>
          <p className="text-base max-w-lg mx-auto" style={{ color: "oklch(0.38 0.04 55)" }}>
            자주 묻는 질문들을 모았습니다. 더 궁금한 사항은 매탄1동 행정복지센터로 문의해 주세요.
          </p>
        </div>

        <div
          ref={ref}
          className={`max-w-2xl mx-auto space-y-3 transition-all duration-700 ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="rounded-2xl overflow-hidden shadow-sm transition-all duration-200"
              style={{
                background: "white",
                border: `1.5px solid ${open === i ? "oklch(0.42 0.12 145)" : "oklch(0.88 0.02 75)"}`,
              }}
            >
              <button
                className="w-full flex items-center gap-4 p-5 text-left"
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span
                  className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold"
                  style={{
                    background: open === i ? "oklch(0.42 0.12 145)" : "oklch(0.88 0.06 145)",
                    color: open === i ? "white" : "oklch(0.28 0.10 145)",
                    transition: "all 0.2s",
                  }}
                >
                  Q
                </span>
                <span className="flex-1 font-semibold text-sm" style={{ color: "oklch(0.22 0.04 55)" }}>
                  {faq.q}
                </span>
                {open === i ? (
                  <Minus className="w-4 h-4 flex-shrink-0" style={{ color: "oklch(0.42 0.12 145)" }} />
                ) : (
                  <Plus className="w-4 h-4 flex-shrink-0" style={{ color: "oklch(0.52 0.04 60)" }} />
                )}
              </button>

              {open === i && (
                <div className="px-5 pb-5 border-t" style={{ borderColor: "oklch(0.88 0.02 75)" }}>
                  <div className="flex gap-4 mt-4">
                    <span
                      className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold"
                      style={{ background: "oklch(0.93 0.07 42 / 0.4)", color: "oklch(0.45 0.15 42)" }}
                    >
                      A
                    </span>
                    <p className="text-sm leading-relaxed" style={{ color: "oklch(0.38 0.04 55)" }}>
                      {faq.a}
                    </p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
