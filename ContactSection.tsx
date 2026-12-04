/* ============================================================
   ContactSection - 문의 및 참여 안내
   Green CTA section with 3 buttons
   Community-Craft Pedagogy Design
   ============================================================ */
import { useInView } from "../hooks/useInView";
import { Phone, MapPin, Clock, ChevronRight, ExternalLink } from "lucide-react";
import { toast } from "sonner";

const PHONE_IMG = new URL("../../../media/hero-phone.webp", import.meta.url).href;
const TOOL_URL = "https://youtube-art.netlify.app";

export default function ContactSection() {
  const { ref, inView } = useInView();

  const handleParticipate = () => {
    toast.success("참여 문의", {
      description: "매탄1동 행정복지센터 031-5191-8610으로 연락해 주세요! 평일 09:00~18:00",
      duration: 5000,
    });
  };

  const handleRegister = () => {
    toast.success("결과물 등록 요청", {
      description: "매탄1동 행정복지센터 031-5191-8610으로 연락해 주세요! 평일 09:00~18:00",
      duration: 5000,
    });
  };

  return (
    <section
      id="contact"
      className="py-20 md:py-28"
      style={{ background: "oklch(0.42 0.12 145)" }}
    >
      <div className="container">
        <div
          ref={ref}
          className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center transition-all duration-700 ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {/* Text */}
          <div>
            <div
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-semibold mb-6"
              style={{ background: "oklch(0.98 0.008 85 / 0.15)", color: "white" }}
            >
              📞 문의 및 참여 안내
            </div>
            <h2
              className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 text-white leading-tight"
              style={{ fontFamily: "'Noto Serif KR', serif" }}
            >
              우리 가게도<br />
              <span style={{ color: "oklch(0.93 0.07 42)" }}>숏폼 홍보를 시작해 보세요</span>
            </h2>
            <p className="text-base text-white/85 mb-8 leading-relaxed">
              매탄1동은 구매탄시장 상인분들이 스마트폰으로 우리 가게를 직접 알릴 수 있도록
              찾아가는 1:1 숏폼 제작 지원을 함께합니다.
            </p>

            {/* Info cards */}
            <div className="space-y-3 mb-8">
              {[
                { icon: MapPin, label: "위치", value: "수원시 영통구 매탄1동 행정복지센터" },
                { icon: Phone, label: "전화", value: "031-5191-8610 (매탄1동 행정복지센터)" },
                { icon: Clock, label: "운영시간", value: "평일 09:00 ~ 18:00" },
              ].map((info, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 p-3 rounded-xl"
                  style={{ background: "oklch(0.98 0.008 85 / 0.1)" }}
                >
                  <span
                    className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: "oklch(0.98 0.008 85 / 0.2)" }}
                  >
                    <info.icon className="w-4 h-4 text-white" />
                  </span>
                  <div>
                    <p className="text-xs text-white/60">{info.label}</p>
                    <p className="text-sm font-medium text-white">{info.value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA Buttons - 3개 */}
            <div className="flex flex-col gap-3">
              <button
                className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold transition-all duration-150 hover:brightness-110 active:scale-95"
                style={{ background: "oklch(0.65 0.18 42)", color: "white", fontSize: "0.9375rem" }}
                onClick={handleParticipate}
              >
                🏪 우리 가게도 참여하기
                <ChevronRight className="w-4 h-4" />
              </button>
              <button
                className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold transition-all duration-150 active:scale-95"
                style={{
                  background: "oklch(0.98 0.008 85 / 0.15)",
                  color: "white",
                  border: "1.5px solid oklch(0.98 0.008 85 / 0.4)",
                  fontSize: "0.9375rem",
                }}
                onClick={handleRegister}
              >
                📋 결과물 등록 요청하기
              </button>
              <a
                href={TOOL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold transition-all duration-150 hover:brightness-110 active:scale-95"
                style={{
                  background: "oklch(0.98 0.008 85 / 0.15)",
                  color: "white",
                  border: "1.5px solid oklch(0.98 0.008 85 / 0.4)",
                  fontSize: "0.9375rem",
                }}
              >
                <ExternalLink className="w-4 h-4" />
                🎨 프롬프트 생성기 열기
              </a>
            </div>
          </div>

          {/* Phone image */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              <div
                className="absolute -bottom-4 -right-4 w-48 h-48 rounded-full"
                style={{ background: "oklch(0.98 0.008 85 / 0.08)" }}
              />
              <img
                src={PHONE_IMG}
                alt="스마트폰으로 숏폼 촬영하는 모습"
                className="relative z-10 rounded-2xl shadow-2xl"
                style={{ maxHeight: "420px", objectFit: "cover" }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
