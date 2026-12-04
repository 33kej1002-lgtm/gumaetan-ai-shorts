/* ============================================================
   YoutubeArtSection - 유튜브 채널아트·프로필 만들기 도구 소개
   Community-Craft Pedagogy Design
   ============================================================ */
import { useInView } from "../hooks/useInView";
import { ExternalLink, Palette, Image, Youtube } from "lucide-react";

const TOOL_URL = "https://youtube-art.netlify.app";

const features = [
  {
    icon: Youtube,
    title: "채널아트 프롬프트",
    desc: "유튜브 배너 이미지 제작에 활용할 수 있는 프롬프트를 자동으로 생성합니다.",
    color: "oklch(0.55 0.20 25)",
    bg: "oklch(0.96 0.04 25)",
  },
  {
    icon: Image,
    title: "프로필 이미지 프롬프트",
    desc: "가게 이름이 잘 보이는 프로필 이미지 제작용 프롬프트를 만들어줍니다.",
    color: "oklch(0.42 0.12 145)",
    bg: "oklch(0.92 0.06 145)",
  },
  {
    icon: Palette,
    title: "가게 이름만 입력하면 완성",
    desc: "복잡한 디자인 지식 없이 가게 이름만 입력하면 바로 활용할 수 있습니다.",
    color: "oklch(0.65 0.18 42)",
    bg: "oklch(0.95 0.06 42)",
  },
];

export default function YoutubeArtSection() {
  const { ref, inView } = useInView();

  return (
    <section
      id="youtube-art"
      className="py-20 md:py-28"
      style={{ background: "oklch(0.985 0.008 85)" }}
    >
      <div className="container">
        <div className="flex justify-center mb-4">
          <span
            className="section-badge"
            style={{ background: "oklch(0.55 0.20 25 / 0.15)", color: "oklch(0.45 0.18 25)" }}
          >
            🎨 채널 꾸미기 도구
          </span>
        </div>
        <div className="text-center mb-12">
          <h2
            className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4"
            style={{ fontFamily: "'Noto Serif KR', serif", color: "oklch(0.22 0.04 55)" }}
          >
            유튜브 채널아트와 프로필도<br />
            <span style={{ color: "oklch(0.55 0.20 25)" }}>쉽게 준비하세요</span>
          </h2>
          <p className="text-base max-w-xl mx-auto leading-relaxed" style={{ color: "oklch(0.38 0.04 55)" }}>
            유튜브 채널을 만들었다면, 우리 가게 이름이 잘 보이는 채널아트와 프로필 이미지도 필요합니다.
            아래 도구를 활용하면 가게 이름만 입력해도 유튜브 배너와 프로필 이미지 제작용 프롬프트를 쉽게 만들 수 있습니다.
          </p>
        </div>

        <div
          ref={ref}
          className={`max-w-3xl mx-auto transition-all duration-700 ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {/* Main tool card */}
          <div
            className="rounded-2xl overflow-hidden shadow-md mb-8"
            style={{ border: "1.5px solid oklch(0.88 0.02 75)" }}
          >
            {/* Card header */}
            <div
              className="p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4"
              style={{ background: "linear-gradient(135deg, oklch(0.55 0.20 25 / 0.08) 0%, oklch(0.42 0.12 145 / 0.08) 100%)" }}
            >
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0"
                style={{ background: "oklch(0.55 0.20 25)" }}
              >
                <Youtube className="w-7 h-7 text-white" />
              </div>
              <div className="flex-1">
                <h3
                  className="font-bold text-lg mb-1"
                  style={{ fontFamily: "'Noto Serif KR', serif", color: "oklch(0.22 0.04 55)" }}
                >
                  유튜브 배너·프로필 프롬프트 생성기
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: "oklch(0.38 0.04 55)" }}>
                  가게 이름을 입력하면 유튜브 채널아트와 프로필 이미지 제작에 활용할 수 있는 프롬프트를 자동으로 만들어주는 도구입니다.
                </p>
              </div>
            </div>

            {/* Features */}
            <div className="p-5 bg-white grid grid-cols-1 sm:grid-cols-3 gap-4 border-t" style={{ borderColor: "oklch(0.88 0.02 75)" }}>
              {features.map((f, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 p-3 rounded-xl"
                  style={{ background: f.bg }}
                >
                  <span
                    className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: "white" }}
                  >
                    <f.icon className="w-4 h-4" style={{ color: f.color }} />
                  </span>
                  <div>
                    <p className="font-semibold text-xs mb-0.5" style={{ color: "oklch(0.22 0.04 55)" }}>
                      {f.title}
                    </p>
                    <p className="text-xs leading-relaxed" style={{ color: "oklch(0.38 0.04 55)" }}>
                      {f.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div
              className="px-5 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 border-t"
              style={{ background: "oklch(0.94 0.025 80)", borderColor: "oklch(0.88 0.02 75)" }}
            >
              <p className="text-sm" style={{ color: "oklch(0.38 0.04 55)" }}>
                상인분들이 우리 가게 유튜브 채널을 더 보기 좋게 꾸밀 때 활용하세요.
              </p>
              <a
                href={TOOL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white transition-all duration-150 hover:brightness-110 active:scale-95 flex-shrink-0"
                style={{ background: "oklch(0.55 0.20 25)" }}
              >
                <ExternalLink className="w-4 h-4" />
                프롬프트 생성기 열기
              </a>
            </div>
          </div>

          {/* Usage tip */}
          <div
            className="p-5 rounded-2xl flex items-start gap-3"
            style={{ background: "oklch(0.95 0.06 42 / 0.5)", border: "1.5px solid oklch(0.88 0.06 42)" }}
          >
            <span className="text-2xl flex-shrink-0">📌</span>
            <div>
              <p className="font-bold text-sm mb-1" style={{ color: "oklch(0.22 0.04 55)" }}>
                이렇게 활용하세요
              </p>
              <ol className="text-sm leading-relaxed space-y-1" style={{ color: "oklch(0.38 0.04 55)" }}>
                <li>1. 프롬프트 생성기에서 가게 이름을 입력합니다.</li>
                <li>2. 생성된 프롬프트를 복사합니다.</li>
                <li>3. AI 이미지 생성 도구(예: Canva AI, Adobe Firefly)에 붙여넣기합니다.</li>
                <li>4. 생성된 이미지를 유튜브 채널에 업로드합니다.</li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
