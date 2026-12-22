import { ChevronRight } from 'lucide-react';
import type { RoutePath } from '../../types/campus';

interface BreadcrumbItem {
  label: string;
  href?: RoutePath;
}

interface PageHeroProps {
  breadcrumbs: BreadcrumbItem[];
  title: string;
  description: string;
  onNavigate: (path: RoutePath) => void;
  primaryAction?: {
    label: string;
    path: RoutePath;
  };
  secondaryAction?: {
    label: string;
    path: RoutePath;
  };
}

export function PageHero({
  breadcrumbs,
  title,
  description,
  onNavigate,
  primaryAction,
  secondaryAction,
}: PageHeroProps) {
  return (
    <section className="border-b border-[#1E4682] bg-[#173B72] text-white">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 lg:py-16">
        <nav aria-label="Breadcrumb" className="mb-5">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-white/75">
            {breadcrumbs.map((item, idx) => {
              const isLast = idx === breadcrumbs.length - 1;
              return (
                <li key={item.label} className="inline-flex items-center gap-1.5">
                  {idx > 0 && (
                    <ChevronRight className="h-3.5 w-3.5 text-white/45" aria-hidden="true" />
                  )}
                  {item.href && !isLast ? (
                    <a
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(item.href!);
                      }}
                      className="hover:text-[#F4A62A] whitespace-nowrap"
                    >
                      {item.label}
                    </a>
                  ) : (
                    <span
                      className={isLast ? 'text-[#F4A62A] whitespace-nowrap' : 'whitespace-nowrap'}
                      aria-current={isLast ? 'page' : undefined}
                    >
                      {item.label}
                    </span>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>

        <div className="max-w-3xl">
          <h1 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] font-bold leading-[1.12] tracking-tight text-white">
            {title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
            {description}
          </p>

          {(primaryAction || secondaryAction) && (
            <div className="mt-7 flex flex-wrap items-center gap-3">
              {primaryAction && (
                <a
                  href={primaryAction.path}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(primaryAction.path);
                  }}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#F4A62A] px-6 py-2.5 text-sm font-semibold text-[#172033] hover:bg-[#e5981f] whitespace-nowrap shrink-0"
                >
                  {primaryAction.label}
                </a>
              )}
              {secondaryAction && (
                <a
                  href={secondaryAction.path}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(secondaryAction.path);
                  }}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-white/30 px-6 py-2.5 text-sm font-semibold text-white hover:border-white hover:bg-white/10 whitespace-nowrap shrink-0"
                >
                  {secondaryAction.label}
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
