/* ============================================================
   Footer - Community-Craft Pedagogy Design
   Dark brown footer with warm accents
   ============================================================ */
import { Video } from "lucide-react";

const footerLinks = [
  { href: "#about", label: "사업 소개" },
  { href: "#results", label: "참여 상점 영상" },
  { href: "#howto", label: "숏폼 만드는 순서" },
  { href: "#ideas", label: "영상 아이디어" },
  { href: "#youtube-art", label: "채널아트 도구" },
  { href: "#resources", label: "복습 자료" },
  { href: "#people", label: "함께하는 사람들" },
  { href: "#faq", label: "자주 묻는 질문" },
  { href: "#contact", label: "참여 안내" },
];

export default function Footer() {
  return (
    <footer
      className="py-10"
      style={{ background: "oklch(0.18 0.04 55)", color: "oklch(0.72 0.03 60)" }}
    >
      <div className="container">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <span
              className="w-9 h-9 rounded-lg flex items-center justify-center"
              style={{ background: "oklch(0.42 0.12 145)" }}
            >
              <Video className="w-4 h-4 text-white" />
            </span>
            <div>
              <p
                className="font-bold text-sm text-white"
                style={{ fontFamily: "'Noto Serif KR', serif" }}
              >
                구매탄시장 AI 숏폼 지원 프로젝트
              </p>
              <p className="text-xs mt-0.5">매탄1동 × 주민자치회 × 구매탄시장상인회 × 삼일공업고등학교</p>
            </div>
          </div>

          {/* Links */}
          <div className="flex flex-wrap gap-3 text-xs">
            {footerLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector(link.href)?.scrollIntoView({ behavior: "smooth" });
                }}
                className="hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <div
          className="mt-8 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs"
          style={{ borderTop: "1px solid oklch(0.30 0.03 55)" }}
        >
          <p>© 2025 매탄1동 행정복지센터. 구매탄시장 AI 숏폼 지원 프로젝트.</p>
          <p style={{ color: "oklch(0.55 0.03 60)" }}>
            수원시 영통구 매탄1동 | 031-5191-8610
          </p>
        </div>
      </div>
    </footer>
  );
}
