import Head from "next/head";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/FooterSection";
import HeroSection from "@/components/HeroSection";
import Navbar from "@/components/Navbar";
import PortfolioHome from "@/components/PortfolioHome";
import ProfessionalJourney from "@/components/ProfessionalJourney";
import ScrollToTop from "@/components/ScrollToTop";

export default function Home() {
  return (
    <>
      <Head>
        <title>HejiDev — Full-Stack Developer</title>
        <meta
          name="description"
          content="HejiDev is a Full-Stack Developer from Nigeria specializing in React, Next.js, and TypeScript. Building production-ready web applications that scale."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content="HejiDev — Full-Stack Developer" />
        <meta
          property="og:description"
          content="Building production-ready web products with React, Next.js, and TypeScript."
        />
        <meta property="og:type" content="website" />
      </Head>

      <div className="flex min-h-screen flex-col bg-background">
        <Navbar />
        <main className="flex-1">
          <HeroSection imageUrl="/dev1.png" />
          <AboutSection />
          <ProfessionalJourney />
          <PortfolioHome />
          <ContactSection />
          <CTASection />
        </main>
        <ScrollToTop />
        <Footer />
      </div>
    </>
  );
}
