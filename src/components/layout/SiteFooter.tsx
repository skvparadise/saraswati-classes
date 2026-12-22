import type { RoutePath } from '../../types/campus';
import { INSTITUTE_META } from '../../data/campusData';

interface SiteFooterProps {
  onNavigate: (path: RoutePath) => void;
}

const ACADEMIC_LINKS: { label: string; path: RoutePath }[] = [
  { label: 'Courses Overview', path: '/courses' },
  { label: 'Class 11th', path: '/class-11' },
  { label: 'Class 12th', path: '/class-12' },
  { label: 'Arts Stream', path: '/arts' },
  { label: 'Science Stream', path: '/science' },
];

const CAMPUS_LINKS: { label: string; path: RoutePath }[] = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  { label: 'Faculty', path: '/faculty' },
  { label: 'Branches', path: '/branches' },
  { label: 'Results', path: '/results' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Admission', path: '/admission' },
  { label: 'Contact', path: '/contact' },
];

export function SiteFooter({ onNavigate }: SiteFooterProps) {
  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: RoutePath) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="border-t border-[#1E4682] bg-[#173B72] text-white">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <a
              href="/"
              onClick={(e) => handleLink(e, '/')}
              className="font-display text-xl font-bold tracking-tight text-white hover:text-[#F4A62A]"
            >
              {INSTITUTE_META.shortName}
            </a>
            <p className="mt-1 text-sm font-medium text-[#F4A62A]">
              {INSTITUTE_META.tagline}
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/80">
              Higher secondary Class 11th and Class 12th programs across Arts and Science
              streams. Main branch in {INSTITUTE_META.mainBranchLabel}, with branch campuses
              in {INSTITUTE_META.otherBranchesLabel}.
            </p>
            <p className="mt-4 max-w-sm text-xs leading-relaxed text-white/65">
              Note: This public frontend uses clearly labelled sample placeholders for
              unverified phone numbers, addresses, fees, faculty names, results, and
              testimonials.
            </p>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-semibold text-white">Academics</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              {ACADEMIC_LINKS.map((item) => (
                <li key={item.path}>
                  <a
                    href={item.path}
                    onClick={(e) => handleLink(e, item.path)}
                    className="hover:text-[#F4A62A]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-semibold text-white">Institute</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              {CAMPUS_LINKS.map((item) => (
                <li key={item.path}>
                  <a
                    href={item.path}
                    onClick={(e) => handleLink(e, item.path)}
                    className="hover:text-[#F4A62A]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white">Branches</h3>
            <ul className="mt-4 space-y-3 text-sm text-white/80">
              <li>
                <span className="block font-semibold text-white">Belaganj (Main Branch)</span>
                <span className="text-xs text-white/70">Gaya, Bihar, India</span>
              </li>
              <li>
                <span className="block font-semibold text-white">Khizersarai Branch</span>
                <span className="text-xs text-white/70">Gaya, Bihar, India</span>
              </li>
              <li>
                <span className="block font-semibold text-white">Chakand Branch</span>
                <span className="text-xs text-white/70">Gaya, Bihar, India</span>
              </li>
            </ul>
            <a
              href="/admission"
              onClick={(e) => handleLink(e, '/admission')}
              className="mt-5 inline-flex min-h-[40px] items-center justify-center rounded-md bg-[#F4A62A] px-4 py-2 text-sm font-semibold text-[#172033] hover:bg-[#e5981f] whitespace-nowrap"
            >
              Admission Enquiry
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/15 pt-6 text-xs text-white/70 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {INSTITUTE_META.fullName}. All rights reserved.
          </p>
          <p>
            Developed by{' '}
            <span className="font-semibold text-white">{INSTITUTE_META.creditAgency}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
