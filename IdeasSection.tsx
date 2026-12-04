/* ============================================================
   IdeasSection - 우리 가게 영상 아이디어
   업종별 숏폼 아이디어 카드 + 예시 대본 토글
   Community-Craft Pedagogy Design
   ============================================================ */
import { useState } from "react";
import { useInView } from "../hooks/useInView";
import { ChevronDown, ChevronUp } from "lucide-react";

const ideas = [
  {
    emoji: "🥟",
    category: "만두집",
    idea: "김이 모락모락 나는 고기만두 15초 소개",
    script: '"매일 아침 직접 빚는 고기만두! 뜨끈뜨끈한 한 봉지, 지금 바로 드세요."',
    color: "oklch(0.65 0.18 42)",
    bg: "oklch(0.95 0.06 42)",
  },
  {
    emoji: "🦐",
    category: "젓갈집",
    idea: "밥도둑 젓갈 3종 추천",
    script: '"밥 한 공기 뚝딱! 오늘의 밥도둑 젓갈 3종 추천합니다."',
    color: "oklch(0.42 0.12 145)",
    bg: "oklch(0.92 0.06 145)",
  },
  {
    emoji: "🥩",
    category: "정육점",
    idea: "오늘 들어온 신선한 고기 소개",
    script: '"오늘 아침 직접 받아온 신선한 고기! 오늘만 특가입니다."',
    color: "oklch(0.55 0.20 25)",
    bg: "oklch(0.96 0.04 25)",
  },
  {
    emoji: "🥗",
    category: "반찬가게",
    idea: "오늘의 집밥 반찬 라인업 소개",
    script: '"오늘 저녁 뭐 드실지 고민이세요? 오늘의 집밥 반찬 세트 추천!"',
    color: "oklch(0.42 0.12 145)",
    bg: "oklch(0.92 0.06 145)",
  },
  {
    emoji: "🍎",
    category: "과일가게",
    idea: "제철 과일 고르는 법",
    script: '"맛있는 사과 고르는 비법! 이렇게 생긴 사과가 제일 달아요."',
    color: "oklch(0.55 0.20 25)",
    bg: "oklch(0.96 0.04 25)",
  },
  {
    emoji: "🍱",
    category: "분식집",
    idea: "튀김 소리와 김밥 비주얼로 끌어당기는 영상",
    script: '"바삭바삭~ 이 소리 들리세요? 지금 막 나온 튀김이에요!"',
    color: "oklch(0.65 0.18 42)",
    bg: "oklch(0.95 0.06 42)",
  },
  {
    emoji: "🥪",
    category: "김밥·토스트집",
    idea: "김밥 말리는 장면과 토스트 굽는 소리로 만드는 15초 메뉴 소개",
    script: '"직접 말아드리는 신선한 김밥과 바삭한 토스트! 아침을 든든하게 시작하세요."',
    color: "oklch(0.42 0.12 145)",
    bg: "oklch(0.92 0.06 145)",
  },
  {
    emoji: "☕",
    category: "카페",
    idea: "시그니처 음료 제조 과정 보여주기",
    script: '"우리 카페 시그니처 음료 제조 과정 공개! 한 잔에 담긴 정성을 느껴보세요."',
    color: "oklch(0.55 0.20 25)",
    bg: "oklch(0.96 0.04 25)",
  },
  {
    emoji: "💇",
    category: "미용실",
    idea: "Before & After 스타일 변화 보여주기",
    script: '"Before & After! 15분 만에 이렇게 달라졌어요. 예약은 DM으로 주세요."',
    color: "oklch(0.65 0.18 42)",
    bg: "oklch(0.95 0.06 42)",
  },
];

export default function IdeasSection() {
  const { ref, inView } = useInView();
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <section id="ideas" className="py-20 md:py-28" style={{ background: "oklch(0.94 0.025 80)" }}>
      <div className="container">
        <div className="flex justify-center mb-4">
          <span
            className="section-badge"
            style={{ background: "oklch(0.88 0.06 145)", color: "oklch(0.28 0.10 145)" }}
          >
            💡 우리 가게 영상 아이디어
          </span>
        </div>
        <div className="text-center mb-12">
          <h2
            className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4"
            style={{ fontFamily: "'Noto Serif KR', serif", color: "oklch(0.22 0.04 55)" }}
          >
            우리 가게는 어떤 영상을<br />
            <span style={{ color: "oklch(0.65 0.18 42)" }}>만들 수 있을까요?</span>
          </h2>
          <p className="text-base max-w-lg mx-auto" style={{ color: "oklch(0.38 0.04 55)" }}>
            업종별 숏폼 아이디어와 예시 대본을 참고해 우리 가게만의 영상을 만들어보세요.
          </p>
        </div>

        <div
          ref={ref}
          className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 transition-all duration-700 ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {ideas.map((idea, i) => (
            <div
              key={i}
              className="rounded-2xl overflow-hidden shadow-sm transition-all duration-200"
              style={{
                background: "white",
                border: `1.5px solid ${openIdx === i ? idea.color : "oklch(0.88 0.02 75)"}`,
                transitionDelay: `${i * 40}ms`,
              }}
            >
              {/* Header */}
              <div className="p-4 flex items-center gap-3" style={{ background: idea.bg }}>
                <span className="text-2xl">{idea.emoji}</span>
                <div className="flex-1">
                  <p className="font-bold text-sm" style={{ color: idea.color, fontFamily: "'Noto Serif KR', serif" }}>
                    {idea.category}
                  </p>
                  <p className="text-xs mt-0.5 leading-snug" style={{ color: "oklch(0.38 0.04 55)" }}>
                    {idea.idea}
                  </p>
                </div>
              </div>

              {/* Script toggle */}
              <div className="p-3">
                <button
                  onClick={() => setOpenIdx(openIdx === i ? null : i)}
                  className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-xs font-semibold transition-all duration-150"
                  style={{
                    background: openIdx === i ? idea.color : "oklch(0.94 0.025 80)",
                    color: openIdx === i ? "white" : "oklch(0.38 0.04 55)",
                  }}
                >
                  <span>예시 대본 보기</span>
                  {openIdx === i ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                </button>

                {openIdx === i && (
                  <div
                    className="mt-2 p-3 rounded-xl text-sm leading-relaxed italic"
                    style={{
                      background: "oklch(0.94 0.025 80)",
                      color: "oklch(0.28 0.04 55)",
                      borderLeft: `3px solid ${idea.color}`,
                    }}
                  >
                    {idea.script}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
