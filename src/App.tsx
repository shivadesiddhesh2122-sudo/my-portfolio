import { MotionConfig } from 'framer-motion';
import { Navbar } from '@/src/components/Navbar';
import { Hero } from '@/src/components/Hero';
import { About } from '@/src/components/About';
import { Skills } from '@/src/components/Skills';
import { Projects } from '@/src/components/Projects';
import { Experience } from '@/src/components/Experience';
import { Education } from '@/src/components/Education';
import { GitHubSection } from '@/src/components/GitHubSection';
import { LinkedInSection } from '@/src/components/LinkedInSection';
import { Contact } from '@/src/components/Contact';
import { portfolioConfig } from '@/src/data/portfolio';
import { Footer } from '@/src/components/Footer';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen overflow-x-hidden bg-[#09090b] text-zinc-100">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-blue-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        <Navbar />

        <main id="main-content">
          <Hero />
          <About />
          <Skills />
          <Projects />
          {portfolioConfig.experience.length > 0 && <Experience />}
          <Education />
          <GitHubSection />
          <LinkedInSection />
          <Contact />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
