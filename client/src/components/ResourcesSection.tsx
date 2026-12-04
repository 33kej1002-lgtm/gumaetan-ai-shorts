/* ============================================================
   ResourcesSection - 학생 서포터즈 복습 자료
   Tabbed resource cards for students
   Community-Craft Pedagogy Design
   ============================================================ */
import { useState } from "react";
import { useInView } from "../hooks/useInView";
import { CheckCircle2, Circle } from "lucide-react";

const tabs = [
  { id: "greeting", label: "처음 인사 예시", emoji: "👋" },
  { id: "questions", label: "상인 인터뷰 질문", emoji: "💬" },
  { id: "checklist", label: "촬영 전 체크리스트", emoji: "✅" },
  { id: "structure", label: "15초 영상 구성", emoji: "🎬" },
  { id: "upload", label: "업로드 후 확인사항", emoji: "📤" },
];

type ContentType = "speech" | "list" | "check" | "timeline";

interface ContentItem {
  type: ContentType;
  items: string[];
}

const content: Record<string, ContentItem> = {
  greeting: {
    type: "speech",
    items: [
      "안녕하세요. 저는 삼일공업고등학교 AI 숏폼 서포터즈 ○○○입니다. 오늘 사장님 가게를 소개하는 짧은 영상을 함께 만들어보려고 왔습니다. 어렵지 않게 천천히 도와드리겠습니다.",
    ],
  },
  questions: {
    type: "list",
    items: [
      "가장 자신 있는 상품은 무엇인가요?",
      "손님들이 가장 많이 찾는 메뉴는 무엇인가요?",
      "꼭 알리고 싶은 가게의 장점은 무엇인가요?",
      "사장님이 영상에 직접 나오셔도 괜찮으신가요?",
      "오늘 촬영 가능한 상품은 무엇인가요?",
    ],
  },
  checklist: {
    type: "check",
    items: [
      "스마트폰 배터리 확인",
      "카메라 렌즈 닦기",
      "가게 간판 촬영",
      "대표 상품 가까이 촬영",
      "사장님 촬영 동의 확인",
      "손님 얼굴이 나오지 않도록 주의",
      "주변 소음 확인",
      "세로 화면으로 촬영하기",
    ],
  },
  structure: {
    type: "timeline",
    items: [
      "0~3초: 눈길 끄는 장면",
      "4~8초: 대표 상품 소개",
      "9~12초: 장점 한 문장",
      "13~15초: 가게명과 방문 유도",
    ],
  },
  upload: {
    type: "check",
    items: [
      "제목 입력",
      "설명 입력",
      "해시태그 입력",
      "공개 여부 확인",
      "링크 복사",
      "상인에게 링크 전달",
      "웹페이지 결과물 등록 요청",
    ],
  },
};

const timelineColors = [
  "oklch(0.55 0.20 25)",
  "oklch(0.65 0.18 42)",
  "oklch(0.42 0.12 145)",
  "oklch(0.55 0.20 25)",
];

export default function ResourcesSection() {
  const { ref, inView } = useInView();
  const [activeTab, setActiveTab] = useState("greeting");
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  const toggleCheck = (key: string) => {
    setChecked((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const current = content[activeTab];

  return (
    <section
      id="resources"
      className="py-20 md:py-28"
      style={{ background: "oklch(0.94 0.025 80)" }}
    >
      <div className="container">
        <div className="flex justify-center mb-4">
          <span
            className="section-badge"
            style={{ background: "oklch(0.42 0.12 145)", color: "white" }}
          >
            🎓 학생 서포터즈 복습 자료
          </span>
        </div>
        <div className="text-center mb-10">
          <h2
            className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4"
            style={{ fontFamily: "'Noto Serif KR', serif", color: "oklch(0.22 0.04 55)" }}
          >
            학생 서포터즈<br />
            <span style={{ color: "oklch(0.42 0.12 145)" }}>복습 자료</span>
          </h2>
          <p className="text-base max-w-lg mx-auto" style={{ color: "oklch(0.38 0.04 55)" }}>
            상인을 만나기 전, 이 자료를 꼭 다시 한번 확인하세요.
            현장에서 바로 참고할 수 있는 실전 체크리스트입니다.
          </p>
        </div>

        <div
          ref={ref}
          className={`max-w-3xl mx-auto transition-all duration-700 ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {/* Tabs */}
          <div className="flex flex-wrap gap-2 mb-6">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium transition-all duration-150 active:scale-95"
                style={{
                  background: activeTab === tab.id ? "oklch(0.42 0.12 145)" : "white",
                  color: activeTab === tab.id ? "white" : "oklch(0.38 0.04 55)",
                  border: `1.5px solid ${activeTab === tab.id ? "oklch(0.42 0.12 145)" : "oklch(0.88 0.02 75)"}`,
                }}
              >
                <span>{tab.emoji}</span>
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Content */}
          <div
            className="rounded-2xl p-6 shadow-sm"
            style={{ background: "white", border: "1.5px solid oklch(0.88 0.02 75)" }}
          >
            <h3
              className="font-bold text-base mb-5"
              style={{ fontFamily: "'Noto Serif KR', serif", color: "oklch(0.22 0.04 55)" }}
            >
              {tabs.find((t) => t.id === activeTab)?.emoji}{" "}
              {tabs.find((t) => t.id === activeTab)?.label}
            </h3>

            <div className="space-y-3">
              {current.items.map((item, i) => {
                const key = `${activeTab}-${i}`;

                if (current.type === "speech") {
                  return (
                    <div
                      key={key}
                      className="p-5 rounded-xl leading-relaxed"
                      style={{
                        background: "oklch(0.92 0.06 145 / 0.25)",
                        borderLeft: "4px solid oklch(0.42 0.12 145)",
                        color: "oklch(0.22 0.04 55)",
                        fontSize: "0.9375rem",
                      }}
                    >
                      <p className="font-medium mb-2 text-xs" style={{ color: "oklch(0.42 0.12 145)" }}>
                        💬 처음 만났을 때 이렇게 인사해보세요
                      </p>
                      {item}
                    </div>
                  );
                }

                if (current.type === "check") {
                  return (
                    <button
                      key={key}
                      onClick={() => toggleCheck(key)}
                      className="w-full flex items-start gap-3 text-left p-3 rounded-xl transition-all duration-150 hover:bg-[oklch(0.94_0.025_80)]"
                    >
                      {checked[key] ? (
                        <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: "oklch(0.42 0.12 145)" }} />
                      ) : (
                        <Circle className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: "oklch(0.72 0.04 60)" }} />
                      )}
                      <span
                        className="text-sm leading-relaxed"
                        style={{
                          color: checked[key] ? "oklch(0.52 0.04 60)" : "oklch(0.22 0.04 55)",
                          textDecoration: checked[key] ? "line-through" : "none",
                        }}
                      >
                        {item}
                      </span>
                    </button>
                  );
                }

                if (current.type === "timeline") {
                  const [time, ...rest] = item.split(": ");
                  return (
                    <div key={key} className="flex items-start gap-3">
                      <div
                        className="w-16 flex-shrink-0 px-2 py-1 rounded-lg text-center text-xs font-bold"
                        style={{ background: timelineColors[i] + "20", color: timelineColors[i] }}
                      >
                        {time}
                      </div>
                      <div
                        className="flex-1 py-1 px-3 rounded-lg text-sm"
                        style={{ background: "oklch(0.94 0.025 80)", color: "oklch(0.22 0.04 55)" }}
                      >
                        {rest.join(": ")}
                      </div>
                    </div>
                  );
                }

                // list
                return (
                  <div key={key} className="flex items-start gap-3">
                    <span
                      className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5"
                      style={{ background: "oklch(0.88 0.06 145)", color: "oklch(0.28 0.10 145)" }}
                    >
                      {i + 1}
                    </span>
                    <p className="text-sm leading-relaxed" style={{ color: "oklch(0.22 0.04 55)" }}>
                      {item}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
