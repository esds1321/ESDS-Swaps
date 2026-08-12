import Hero from "@/app/features/Component/landing/Hero";
import Features from "@/app/features/Component/landing/Features";
import SupportedChains from "@/app/features/Component/landing/SupportedChains";
import HowItWorks from "@/app/features/Component/landing/HowItWorks"
import AIAgency from "@/app/features/Component/landing/AIAgency";
import Statistics from "@/app/features/Component/landing/Statistics";
import FAQ from "@/app/features/Component/landing/FAQ";
import Footer from "@/app/features/Component/landing/Footer";
import LandingNavbar from "@/app/features/Component/landing/LandingNavbar";
import type { Metadata } from "next";

export default function Home() {
  return (
    <>
    <LandingNavbar />
      <Hero />
      <Features />
      <SupportedChains />
      <HowItWorks />
      <AIAgency />
      <Statistics />
      <FAQ />
      <Footer />
      <meta/>
    </>
  );
}