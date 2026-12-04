/* ============================================================
   Home - 구매탄시장 AI 숏폼 지원 프로젝트
   Design: Community-Craft Pedagogy
   Colors: Cream White / Warm Beige / Warm Green / Orange Accent
   Fonts: Noto Serif KR (headings) + Noto Sans KR (body)

   섹션 순서 (요청 반영):
   1. Hero
   2. About (사업 소개)
   3. Results (참여 상점 영상 모음)
   4. HowTo (숏폼 만드는 순서)
   5. Ideas (영상 아이디어)
   6. YoutubeArt (채널아트 도구)
   7. Resources (학생 복습 자료)
   8. People (함께하는 사람들)
   9. FAQ
   10. Contact
   ============================================================ */
import Navbar from "@/components/Navbar";
import ScrollProgress from "@/components/ScrollProgress";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ResultsSection from "@/components/ResultsSection";
import HowToSection from "@/components/HowToSection";
import IdeasSection from "@/components/IdeasSection";
import YoutubeArtSection from "@/components/YoutubeArtSection";
import ResourcesSection from "@/components/ResourcesSection";
import PeopleSection from "@/components/PeopleSection";
import FaqSection from "@/components/FaqSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <ScrollProgress />
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ResultsSection />
        <HowToSection />
        <IdeasSection />
        <YoutubeArtSection />
        <ResourcesSection />
        <PeopleSection />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
