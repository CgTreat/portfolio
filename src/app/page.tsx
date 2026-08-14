import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Mission from "@/components/Mission";
import Marquee from "@/components/Marquee";
import Philosophy from "@/components/Philosophy";
import Work from "@/components/Work";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import StudioHome from "@/components/studio/StudioHome";

export default function Home() {
  return (
    <>
      <div data-theme-panel="classic">
        <Nav />
        <main>
          <Hero />
          <Mission />
          <Marquee />
          <Philosophy />
          <Work />
          <Contact />
        </main>
        <Footer />
      </div>

      <StudioHome />
    </>
  );
}
