/* ============================================================
   ResultsSection - 참여 상점 영상 모음
   Card grid with shop info, YouTube links
   Community-Craft Pedagogy Design
   ============================================================ */
import { useInView } from "../hooks/useInView";
import { Youtube, Store, Quote, Phone } from "lucide-react";
import { toast } from "sonner";

interface Shop {
  name: string;
  category: string;
  product: string;
  content: string;
  quote: string;
  emoji: string;
  color: string;
  bg: string;
  youtubeChannel: string | null;
  phone: string | null;
}

const shops: Shop[] = [
  {
    name: "땅스부대찌개 매탄점",
    category: "음식점",
    product: "부대찌개",
    content: "유튜브 채널 개설, 쇼츠 영상 제작",
    quote: "이제 우리 가게도 영상으로 홍보할 수 있어요.",
    emoji: "🍲",
    color: "oklch(0.55 0.20 25)",
    bg: "oklch(0.96 0.04 25)",
    youtubeChannel: "https://www.youtube.com/@%EB%95%85%EC%8A%A4-4764/shorts",
    phone: "0312124764",
  },
  {
    name: "아주조은젓갈",
    category: "젓갈",
    product: "젓갈 3종",
    content: "대표 상품 소개 쇼츠 제작",
    quote: "손님들에게 우리 젓갈을 더 쉽게 보여줄 수 있어 좋아요.",
    emoji: "🦐",
    color: "oklch(0.42 0.12 145)",
    bg: "oklch(0.92 0.06 145)",
    youtubeChannel: "https://www.youtube.com/@%EC%95%84%EC%A3%BC%EC%A1%B0%EC%9D%80%EC%A0%93%EA%B0%88-5g5/shorts",
    phone: "0312127746",
  },
  {
    name: "효정 김밥&토스트",
    category: "분식·토스트",
    product: "김밥, 토스트",
    content: "대표 메뉴 소개 쇼츠 제작",
    quote: "우리 가게 메뉴를 짧은 영상으로 소개할 수 있어 든든합니다.",
    emoji: "🍱",
    color: "oklch(0.65 0.18 42)",
    bg: "oklch(0.95 0.06 42)",
    youtubeChannel: "https://www.youtube.com/@%ED%9A%A8%EC%A0%95%EB%B6%84%EC%8B%9D",
    phone: "0312162135",
  },
];

export default function ResultsSection() {
  const { ref, inView } = useInView();

  const handleYoutube = (url: string | null, shopName: string) => {
    if (url) {
      window.open(url, "_blank", "noopener,noreferrer");
    } else {
      toast.info(`${shopName} 채널`, {
        description: "사업이 진행되면서 곧 업데이트될 예정입니다.",
        duration: 3000,
      });
    }
  };

  const handlePhone = (phone: string | null, shopName: string) => {
    if (phone) {
      window.location.href = `tel:${phone}`;
    } else {
      toast.info(`${shopName} 전화번호`, {
        description: "전화번호가 곧 등록될 예정입니다.",
        duration: 3000,
      });
    }
  };

  return (
    <section
      id="results"
      className="py-20 md:py-28"
      style={{ background: "oklch(0.94 0.025 80)" }}
    >
      <div className="container">
        <div className="flex justify-center mb-4">
          <span
            className="section-badge"
            style={{ background: "oklch(0.65 0.18 42)", color: "white" }}
          >
            🎬 참여 상점 영상 모음
          </span>
        </div>
        <div className="text-center mb-12">
          <h2
            className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4"
            style={{ fontFamily: "'Noto Serif KR', serif", color: "oklch(0.22 0.04 55)" }}
          >
            구매탄시장 상인들이 직접 만든<br />
            <span style={{ color: "oklch(0.42 0.12 145)" }}>유튜브 채널 & 숏폼 영상</span>
          </h2>
          <p className="text-base max-w-lg mx-auto" style={{ color: "oklch(0.38 0.04 55)" }}>
            상인들이 직접 만든 유튜브 채널과 숏폼 영상을 한곳에서 만나보세요.
            사업이 진행되면서 결과물이 하나씩 채워집니다.
          </p>
        </div>

        <div
          ref={ref}
          className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 transition-all duration-700 ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {shops.map((shop, i) => (
            <div
              key={i}
              className="flex flex-col rounded-2xl overflow-hidden shadow-sm hover:-translate-y-1 hover:shadow-md transition-all duration-200"
              style={{
                background: "white",
                border: "1.5px solid oklch(0.88 0.02 75)",
                transitionDelay: `${i * 60}ms`,
              }}
            >
              {/* Card header */}
              <div className="p-5 flex items-start gap-3" style={{ background: shop.bg }}>
                <span className="text-3xl">{shop.emoji}</span>
                <div>
                  <p className="font-extrabold text-lg leading-snug" style={{ fontFamily: "'Noto Serif KR', serif", color: shop.color, letterSpacing: "-0.01em" }}>
                    {shop.name}
                  </p>
                  <span className="inline-block mt-1 px-2 py-0.5 rounded-full text-xs font-medium" style={{ background: "white", color: shop.color }}>
                    {shop.category}
                  </span>
                </div>
              </div>

              {/* Card body */}
              <div className="p-4 flex-1 space-y-3">
                {/* 대표 상품 */}
                <div className="flex items-center gap-1.5">
                  <Store className="w-3.5 h-3.5 flex-shrink-0" style={{ color: "oklch(0.52 0.04 60)" }} />
                  <p className="text-xs" style={{ color: "oklch(0.52 0.04 60)" }}>
                    대표 상품: <span className="font-medium" style={{ color: "oklch(0.22 0.04 55)" }}>{shop.product}</span>
                  </p>
                </div>

                {/* 제작 콘텐츠 */}
                <div
                  className="px-3 py-2 rounded-lg text-xs"
                  style={{ background: "oklch(0.94 0.025 80)", color: "oklch(0.38 0.04 55)" }}
                >
                  📹 {shop.content}
                </div>

                {/* 상인 한마디 */}
                <div
                  className="flex items-start gap-2 p-3 rounded-xl"
                  style={{ background: `${shop.bg}`, borderLeft: `3px solid ${shop.color}` }}
                >
                  <Quote className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" style={{ color: shop.color }} />
                  <p className="text-xs italic leading-relaxed" style={{ color: "oklch(0.28 0.04 55)" }}>
                    {shop.quote}
                  </p>
                </div>

                {/* Status */}
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full" style={{ background: shop.youtubeChannel ? "oklch(0.42 0.12 145)" : "oklch(0.65 0.18 42)", animation: shop.youtubeChannel ? "none" : "pulse 2s infinite" }} />
                  <span className="text-xs font-medium" style={{ color: shop.youtubeChannel ? "oklch(0.28 0.10 145)" : "oklch(0.42 0.12 145)" }}>
                    {shop.youtubeChannel ? "영상 공개 중" : "준비중 — 곧 업데이트됩니다"}
                  </span>
                </div>
              </div>

              {/* Card footer */}
              <div className="px-4 pb-4 flex gap-2">
                {/* 유튜브 채널 보기 */}
                <button
                  className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-lg text-xs font-semibold transition-all duration-150 active:scale-95"
                  style={{
                    background: "oklch(0.55 0.20 25 / 0.1)",
                    color: "oklch(0.55 0.20 25)",
                    border: "1px solid oklch(0.55 0.20 25 / 0.3)",
                  }}
                  onClick={() => handleYoutube(shop.youtubeChannel, shop.name)}
                >
                  <Youtube className="w-3.5 h-3.5" />
                  유튜브 채널 보기
                </button>
                {/* 전화로 주문하기 */}
                <button
                  className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-lg text-xs font-semibold transition-all duration-150 active:scale-95"
                  style={{
                    background: "oklch(0.42 0.12 145 / 0.1)",
                    color: "oklch(0.42 0.12 145)",
                    border: "1px solid oklch(0.42 0.12 145 / 0.3)",
                  }}
                  onClick={() => handlePhone(shop.phone, shop.name)}
                >
                  <Phone className="w-3.5 h-3.5" />
                  전화로 주문하기
                </button>
              </div>
            </div>
          ))}

          {/* Add more card */}
          <div
            className="flex flex-col items-center justify-center rounded-2xl p-8 text-center"
            style={{
              background: "white",
              border: "2px dashed oklch(0.88 0.06 145)",
              minHeight: "280px",
            }}
          >
            <p className="text-3xl mb-3">➕</p>
            <p className="font-bold text-sm mb-1" style={{ color: "oklch(0.22 0.04 55)", fontFamily: "'Noto Serif KR', serif" }}>
              우리 가게도 참여할 수 있어요
            </p>
            <p className="text-xs mb-4 leading-relaxed" style={{ color: "oklch(0.52 0.04 60)" }}>
              구매탄시장 상인이라면<br />누구나 신청 가능합니다
            </p>
            <button
              onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-white transition-all duration-150 active:scale-95"
              style={{ background: "oklch(0.42 0.12 145)" }}
            >
              참여 신청하기
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
