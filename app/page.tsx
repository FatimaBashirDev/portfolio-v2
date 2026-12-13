import Hero from "@/components/Hero";
import Specialities from "@/components/Specialities";
import WorkProcess from "@/components/WorkProcess";
import Projects from "@/components/Projects";
import Outreach from "@/components/Outreach";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import CtaBanner from "@/components/CtaBanner";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <Specialities />
        <WorkProcess />
        <Projects />
        <Outreach />
        <Experience />
        <Skills />
        <CtaBanner />
      </main>
      <Footer />
    </>
  );
}
