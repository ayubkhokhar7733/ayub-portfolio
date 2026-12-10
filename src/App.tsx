import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProjectsSection } from './components/ProjectsSection';
import { AiWorkflowSection } from './components/AiWorkflowSection';
import { ExperienceSection } from './components/ExperienceSection';
import { SkillsAndServices } from './components/SkillsAndServices';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export function App() {
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 transition-colors dark:bg-obsidian dark:text-zinc-100">
      <Navbar darkMode={darkMode} onToggleTheme={() => setDarkMode((v) => !v)} />
      <main>
        <Hero />
        <ProjectsSection />
        <AiWorkflowSection />
        <ExperienceSection />
        <SkillsAndServices />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
