import { useCallback, useEffect, useState } from 'react';
import type { RoutePath } from './types/campus';
import { getRouteMeta, normalizeRoutePath } from './utils/navigation';
import { CLASS_LEVELS, STREAMS } from './data/campusData';
import { SiteHeader } from './components/layout/SiteHeader';
import { SiteFooter } from './components/layout/SiteFooter';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { CoursesPage } from './pages/CoursesPage';
import { ClassLevelPage } from './pages/ClassLevelPage';
import { StreamDetailPage } from './pages/StreamDetailPage';
import { FacultyPage } from './pages/FacultyPage';
import { BranchesPage } from './pages/BranchesPage';
import { ResultsPage } from './pages/ResultsPage';
import { GalleryPage } from './pages/GalleryPage';
import { AdmissionPage } from './pages/AdmissionPage';
import { ContactPage } from './pages/ContactPage';

export default function App() {
  const [currentPath, setCurrentPath] = useState<RoutePath>(() =>
    normalizeRoutePath(window.location.pathname),
  );

  const navigate = useCallback((nextPath: RoutePath) => {
    const normalized = normalizeRoutePath(nextPath);
    if (window.location.pathname !== normalized) {
      window.history.pushState({ path: normalized }, '', normalized);
    }
    setCurrentPath(normalized);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    function handlePopState() {
      setCurrentPath(normalizeRoutePath(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const meta = getRouteMeta(currentPath);
    document.title = meta.pageTitle;
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) {
      descTag.setAttribute('content', meta.description);
    }
  }, [currentPath]);

  const renderPage = () => {
    switch (currentPath) {
      case '/about':
        return <AboutPage onNavigate={navigate} />;
      case '/courses':
        return <CoursesPage onNavigate={navigate} />;
      case '/class-11':
        return <ClassLevelPage level={CLASS_LEVELS.class11} onNavigate={navigate} />;
      case '/class-12':
        return <ClassLevelPage level={CLASS_LEVELS.class12} onNavigate={navigate} />;
      case '/arts':
        return <StreamDetailPage stream={STREAMS.arts} onNavigate={navigate} />;
      case '/science':
        return <StreamDetailPage stream={STREAMS.science} onNavigate={navigate} />;
      case '/faculty':
        return <FacultyPage onNavigate={navigate} />;
      case '/branches':
        return <BranchesPage onNavigate={navigate} />;
      case '/results':
        return <ResultsPage onNavigate={navigate} />;
      case '/gallery':
        return <GalleryPage onNavigate={navigate} />;
      case '/admission':
        return <AdmissionPage onNavigate={navigate} />;
      case '/contact':
        return <ContactPage onNavigate={navigate} />;
      case '/':
      default:
        return <HomePage onNavigate={navigate} />;
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F7F9FC] text-[#172033]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-[#173B72] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <SiteHeader currentPath={currentPath} onNavigate={navigate} />

      <main id="main-content" className="flex-1">
        {renderPage()}
      </main>

      <SiteFooter onNavigate={navigate} />
    </div>
  );
}
