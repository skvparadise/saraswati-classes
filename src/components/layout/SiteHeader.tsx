import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import type { RoutePath } from '../../types/campus';
import { isRouteInGroup } from '../../utils/navigation';

interface SiteHeaderProps {
  currentPath: RoutePath;
  onNavigate: (path: RoutePath) => void;
}

const COURSE_LINKS: { label: string; path: RoutePath; detail: string }[] = [
  { label: 'Courses Overview', path: '/courses', detail: 'Classes & stream pathways' },
  { label: 'Class 11th', path: '/class-11', detail: 'Foundation year program' },
  { label: 'Class 12th', path: '/class-12', detail: 'Board preparation program' },
  { label: 'Arts Stream', path: '/arts', detail: 'Humanities & social sciences' },
  { label: 'Science Stream', path: '/science', detail: 'Physics, Chemistry, Maths & Bio' },
];

const CAMPUS_LINKS: { label: string; path: RoutePath; detail: string }[] = [
  { label: 'Results', path: '/results', detail: 'Verified outcome placeholders' },
  { label: 'Gallery', path: '/gallery', detail: 'Campus concept gallery' },
  { label: 'Contact', path: '/contact', detail: 'Branch enquiry desk' },
];

const MOBILE_GROUPS: { title: string; links: { label: string; path: RoutePath }[] }[] = [
  {
    title: 'Institute',
    links: [
      { label: 'Home', path: '/' },
      { label: 'About Us', path: '/about' },
      { label: 'Faculty', path: '/faculty' },
      { label: 'Branches', path: '/branches' },
    ],
  },
  {
    title: 'Academics & Streams',
    links: [
      { label: 'Courses Overview', path: '/courses' },
      { label: 'Class 11th', path: '/class-11' },
      { label: 'Class 12th', path: '/class-12' },
      { label: 'Arts', path: '/arts' },
      { label: 'Science', path: '/science' },
    ],
  },
  {
    title: 'Campus & Enquiries',
    links: [
      { label: 'Results', path: '/results' },
      { label: 'Gallery', path: '/gallery' },
      { label: 'Admission', path: '/admission' },
      { label: 'Contact', path: '/contact' },
    ],
  },
];

export function SiteHeader({ currentPath, onNavigate }: SiteHeaderProps) {
  const [openMenu, setOpenMenu] = useState<'courses' | 'campus' | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setOpenMenu(null);
      }
    }
    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const navigateAndClose = (path: RoutePath) => {
    setOpenMenu(null);
    setMobileOpen(false);
    onNavigate(path);
  };

  const coursesActive = isRouteInGroup(currentPath, [
    '/courses',
    '/class-11',
    '/class-12',
    '/arts',
    '/science',
  ]);
  const campusActive = isRouteInGroup(currentPath, ['/results', '/gallery', '/contact']);

  return (
    <>
      <header
        ref={headerRef}
        className="sticky top-0 z-40 border-b border-[#DCE3EE] bg-white/95 backdrop-blur-md"
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 sm:px-8 lg:h-[72px] lg:gap-8">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigateAndClose('/');
            }}
            className="font-display text-lg font-bold tracking-tight text-[#173B72] hover:text-[#2459A6] whitespace-nowrap shrink-0 sm:text-xl"
          >
            Saraswati Classes
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex lg:items-center lg:gap-7"
          >
            <a
              href="/about"
              onClick={(e) => {
                e.preventDefault();
                navigateAndClose('/about');
              }}
              aria-current={currentPath === '/about' ? 'page' : undefined}
              className={`text-sm font-medium whitespace-nowrap shrink-0 border-b-2 py-1 ${
                currentPath === '/about'
                  ? 'border-[#F4A62A] text-[#173B72]'
                  : 'border-transparent text-[#36445C] hover:border-[#C5D0E2] hover:text-[#173B72]'
              }`}
            >
              About
            </a>

            <div className="relative">
              <button
                type="button"
                aria-expanded={openMenu === 'courses'}
                aria-haspopup="true"
                onClick={() => setOpenMenu((prev) => (prev === 'courses' ? null : 'courses'))}
                className={`inline-flex items-center gap-1 border-b-2 py-1 text-sm font-medium whitespace-nowrap shrink-0 ${
                  coursesActive || openMenu === 'courses'
                    ? 'border-[#F4A62A] text-[#173B72]'
                    : 'border-transparent text-[#36445C] hover:border-[#C5D0E2] hover:text-[#173B72]'
                }`}
              >
                Courses
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    openMenu === 'courses' ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              {openMenu === 'courses' && (
                <div
                  role="menu"
                  className="absolute left-0 top-full mt-3 w-72 rounded-xl border border-[#DCE3EE] bg-white p-2 shadow-lg shadow-[#173B72]/8"
                >
                  {COURSE_LINKS.map((item) => (
                    <a
                      key={item.path}
                      href={item.path}
                      role="menuitem"
                      onClick={(e) => {
                        e.preventDefault();
                        navigateAndClose(item.path);
                      }}
                      className={`block rounded-lg px-3.5 py-2.5 ${
                        currentPath === item.path
                          ? 'bg-[#EFF3F9] text-[#173B72]'
                          : 'text-[#172033] hover:bg-[#F7F9FC]'
                      }`}
                    >
                      <span className="block text-sm font-semibold">{item.label}</span>
                      <span className="block text-xs text-[#68768E]">{item.detail}</span>
                    </a>
                  ))}
                </div>
              )}
            </div>

            <a
              href="/faculty"
              onClick={(e) => {
                e.preventDefault();
                navigateAndClose('/faculty');
              }}
              aria-current={currentPath === '/faculty' ? 'page' : undefined}
              className={`text-sm font-medium whitespace-nowrap shrink-0 border-b-2 py-1 ${
                currentPath === '/faculty'
                  ? 'border-[#F4A62A] text-[#173B72]'
                  : 'border-transparent text-[#36445C] hover:border-[#C5D0E2] hover:text-[#173B72]'
              }`}
            >
              Faculty
            </a>

            <a
              href="/branches"
              onClick={(e) => {
                e.preventDefault();
                navigateAndClose('/branches');
              }}
              aria-current={currentPath === '/branches' ? 'page' : undefined}
              className={`text-sm font-medium whitespace-nowrap shrink-0 border-b-2 py-1 ${
                currentPath === '/branches'
                  ? 'border-[#F4A62A] text-[#173B72]'
                  : 'border-transparent text-[#36445C] hover:border-[#C5D0E2] hover:text-[#173B72]'
              }`}
            >
              Branches
            </a>

            <div className="relative">
              <button
                type="button"
                aria-expanded={openMenu === 'campus'}
                aria-haspopup="true"
                onClick={() => setOpenMenu((prev) => (prev === 'campus' ? null : 'campus'))}
                className={`inline-flex items-center gap-1 border-b-2 py-1 text-sm font-medium whitespace-nowrap shrink-0 ${
                  campusActive || openMenu === 'campus'
                    ? 'border-[#F4A62A] text-[#173B72]'
                    : 'border-transparent text-[#36445C] hover:border-[#C5D0E2] hover:text-[#173B72]'
                }`}
              >
                Campus
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    openMenu === 'campus' ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              {openMenu === 'campus' && (
                <div
                  role="menu"
                  className="absolute right-0 top-full mt-3 w-64 rounded-xl border border-[#DCE3EE] bg-white p-2 shadow-lg shadow-[#173B72]/8"
                >
                  {CAMPUS_LINKS.map((item) => (
                    <a
                      key={item.path}
                      href={item.path}
                      role="menuitem"
                      onClick={(e) => {
                        e.preventDefault();
                        navigateAndClose(item.path);
                      }}
                      className={`block rounded-lg px-3.5 py-2.5 ${
                        currentPath === item.path
                          ? 'bg-[#EFF3F9] text-[#173B72]'
                          : 'text-[#172033] hover:bg-[#F7F9FC]'
                      }`}
                    >
                      <span className="block text-sm font-semibold">{item.label}</span>
                      <span className="block text-xs text-[#68768E]">{item.detail}</span>
                    </a>
                  ))}
                </div>
              )}
            </div>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href="/admission"
              onClick={(e) => {
                e.preventDefault();
                navigateAndClose('/admission');
              }}
              className="hidden sm:inline-flex min-h-[40px] items-center justify-center rounded-md bg-[#173B72] px-4 py-2 text-sm font-semibold text-white hover:bg-[#2459A6] whitespace-nowrap shrink-0"
            >
              Admission Open
            </a>

            <button
              type="button"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#DCE3EE] text-[#173B72] hover:bg-[#EFF3F9] lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
          className="fixed inset-x-0 top-16 bottom-0 z-50 overflow-y-auto border-t border-[#DCE3EE] bg-white px-5 py-6 lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="mx-auto max-w-md space-y-6 pb-8">
            {MOBILE_GROUPS.map((group) => (
              <div key={group.title}>
                <p className="mb-2 text-xs font-semibold text-[#68768E]">{group.title}</p>
                <div className="divide-y divide-[#EFF3F9] rounded-lg border border-[#DCE3EE] bg-white">
                  {group.links.map((item) => {
                    const active = currentPath === item.path;
                    return (
                      <a
                        key={item.path}
                        href={item.path}
                        onClick={(e) => {
                          e.preventDefault();
                          navigateAndClose(item.path);
                        }}
                        aria-current={active ? 'page' : undefined}
                        className={`flex min-h-[46px] items-center justify-between px-4 text-sm font-medium ${
                          active
                            ? 'bg-[#EFF3F9] font-semibold text-[#173B72]'
                            : 'text-[#172033] hover:bg-[#F7F9FC]'
                        }`}
                      >
                        <span>{item.label}</span>
                        {active && <span className="text-xs font-semibold text-[#2459A6]">Active</span>}
                      </a>
                    );
                  })}
                </div>
              </div>
            ))}

            <a
              href="/admission"
              onClick={(e) => {
                e.preventDefault();
                navigateAndClose('/admission');
              }}
              className="flex min-h-[48px] w-full items-center justify-center rounded-md bg-[#173B72] px-5 text-sm font-semibold text-white hover:bg-[#2459A6]"
            >
              Admission Open
            </a>
          </nav>
        </div>
      )}
    </>
  );
}
