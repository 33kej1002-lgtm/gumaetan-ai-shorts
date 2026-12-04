/* ============================================================
   Navbar - Community-Craft Pedagogy Design
   Warm green primary, cream background, serif brand name
   ============================================================ */
import { useState, useEffect } from "react";
import { Menu, X, Video } from "lucide-react";
import { Link } from "wouter";

const navLinks = [
  { href: "#about", label: "사업 소개" },
  { href: "#results", label: "참여 상점 영상" },
  { href: "#howto", label: "숏폼 만드는 순서" },
  { href: "#ideas", label: "영상 아이디어" },
  { href: "#resources", label: "복습 자료" },
  { href: "#people", label: "함께하는 사람들" },
  { href: "#faq", label: "자주 묻는 질문" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-sm shadow-sm border-b border-[oklch(0.88_0.02_75)]"
          : "bg-transparent"
      }`}
    >
      <div className="container">
        <div className="flex items-center justify-between h-16">
          {/* Brand */}
          <a
            href="#top"
            onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}
            className="flex items-center gap-2 group"
          >
            <span className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ background: "oklch(0.42 0.12 145)" }}>
              <Video className="w-4 h-4 text-white" />
            </span>
            <span
              className="font-bold text-sm leading-tight hidden sm:block"
              style={{ fontFamily: "'Noto Serif KR', serif", color: "oklch(0.22 0.04 55)" }}
            >
              구매탄시장<br />
              <span style={{ color: "oklch(0.42 0.12 145)" }}>AI 숏폼 프로젝트</span>
            </span>
            <span
              className="font-bold text-sm sm:hidden"
              style={{ fontFamily: "'Noto Serif KR', serif", color: "oklch(0.42 0.12 145)" }}
            >
              구매탄시장
            </span>
          </a>

          {/* 마을리빙랩 배지 - 브랜드 바로 오른쪽 */}
          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="px-3 py-1.5 text-sm font-medium rounded-lg transition-all duration-150 hover:bg-[oklch(0.88_0.06_145)] hover:text-[oklch(0.28_0.10_145)] whitespace-nowrap"
                style={{ color: "oklch(0.35 0.04 55)" }}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* CTA + Mobile toggle */}
          <div className="flex items-center gap-2">
            <Link asChild href="/shops">
              <a
                className="hidden md:inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-semibold transition-all duration-150 active:scale-95"
                style={{ background: "oklch(0.92 0.06 145)", color: "oklch(0.28 0.12 145)" }}
              >
                📺 채널 모음
              </a>
            </Link>
            <a
              href="#contact"
              onClick={(e) => { e.preventDefault(); handleNavClick("#contact"); }}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold text-white transition-all duration-150 active:scale-95"
              style={{ background: "oklch(0.65 0.18 42)" }}
            >
              우리 가게도 참여하기
            </a>
            <button
              onClick={() => setOpen(!open)}
              className="lg:hidden p-2 rounded-lg transition-colors hover:bg-[oklch(0.94_0.025_80)]"
              aria-label="메뉴 열기"
            >
              {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden bg-white border-t border-[oklch(0.88_0.02_75)] shadow-lg">
          <div className="container py-3 flex flex-col gap-1">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="text-left px-4 py-2.5 rounded-lg text-sm font-medium transition-colors hover:bg-[oklch(0.94_0.025_80)]"
                style={{ color: "oklch(0.22 0.04 55)" }}
              >
                {link.label}
              </button>
            ))}
            <Link asChild href="/shops">
              <a
                className="px-4 py-2.5 rounded-lg text-sm font-semibold text-center block"
                style={{ background: "oklch(0.92 0.06 145)", color: "oklch(0.28 0.12 145)" }}
                onClick={() => setOpen(false)}
              >
                📺 채널 모음 보기
              </a>
            </Link>
            <a
              href="#contact"
              onClick={(e) => { e.preventDefault(); handleNavClick("#contact"); }}
              className="mt-1 px-4 py-2.5 rounded-lg text-sm font-semibold text-white text-center"
              style={{ background: "oklch(0.65 0.18 42)" }}
            >
              우리 가게도 참여하기
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
