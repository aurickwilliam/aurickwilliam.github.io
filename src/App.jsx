import { useEffect, useState } from "react";
import About from "./components/About";
import Certificates from "./components/Certificates";
import Contact from "./components/Contact";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import ProjectDetail from "./components/ProjectDetail";
import Projects from "./components/Projects";
import Resume from "./components/Resume";
import Skills from "./components/Skills";
import { Icon } from "./components/ui";
import { profile, projects } from "./data/portfolio";
import { useScrollProgress } from "./hooks";

function getProjectSlugFromHash() {
  const match = window.location.hash.match(/^#\/projects\/([^/?#]+)/);
  return match ? decodeURIComponent(match[1]) : null;
}

function CursorGlow() {
  useEffect(() => {
    const onMove = (e) => {
      document.documentElement.style.setProperty("--mx", `${e.clientX}px`);
      document.documentElement.style.setProperty("--my", `${e.clientY}px`);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);
  return (
    <div
      className="cursor-glow pointer-events-none fixed inset-0 z-0"
      aria-hidden="true"
    />
  );
}

function BackToTop() {
  const { progress } = useScrollProgress();
  const show = progress > 0.15;

  return (
    <a
      href="#home"
      aria-label="Back to top"
      className={`fixed right-4 bottom-4 z-30 print:hidden rounded-full border border-zinc-200 bg-white/80 p-3 shadow-lg backdrop-blur transition duration-300 hover:-translate-y-1 sm:right-6 sm:bottom-6 dark:border-zinc-800 dark:bg-zinc-900/80 ${
        show ? "opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <Icon name="arrowUp" />
    </a>
  );
}

export default function App() {
  const [projectSlug, setProjectSlug] = useState(getProjectSlugFromHash);

  useEffect(() => {
    const onHashChange = () => {
      const nextSlug = getProjectSlugFromHash();
      setProjectSlug(nextSlug);
      if (nextSlug) {
        window.scrollTo({ top: 0, behavior: "instant" });
      } else {
        const targetId = window.location.hash.replace(/^#/, "");
        if (targetId) {
          requestAnimationFrame(() => {
            document.getElementById(targetId)?.scrollIntoView();
          });
        }
      }
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const activeProject = projectSlug
    ? projects.find((p) => p.slug === projectSlug) || null
    : null;

  return (
    <>
      <CursorGlow />
      <Navbar isProjectPage={!!activeProject} />
      {activeProject ? (
        <main className="relative z-10 min-h-[calc(100vh-5.5rem)]">
          <ProjectDetail
            project={activeProject}
            seed={projects.indexOf(activeProject)}
          />
        </main>
      ) : (
        /* In print, sections are regrouped into landscape pages:
           intro + about | skills + certificates | projects | resume + contact */
        <main className="relative z-10 print:flex print:flex-col">
          <Hero />
          <div className="border-t border-zinc-100 dark:border-zinc-900" />
          <About />
          <div className="print:break-before-page">
            <Skills />
          </div>
          <div className="print:order-2 print:break-before-page">
            <Projects />
          </div>
          <div className="print:order-1">
            <Certificates />
          </div>
          <div className="print:order-3 print:break-before-page">
            <Resume />
          </div>
          <div className="print:hidden">
            <Contact />
          </div>
        </main>
      )}
      <footer className="relative z-10 print:hidden border-t border-zinc-200 py-8 dark:border-zinc-800">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 text-sm text-zinc-500 sm:flex-row sm:px-6">
          <p>
            © {new Date().getFullYear()} {profile.name}
          </p>
          <p className="font-mono text-xs">Built with React, Vite & Tailwind</p>
        </div>
      </footer>
      <BackToTop />
    </>
  );
}
