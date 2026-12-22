import { ArrowRight } from 'lucide-react';
import type { ClassLevelInfo, RoutePath } from '../types/campus';
import { CAMPUS_IMAGES } from '../data/campusData';
import { PageHero } from '../components/ui/PageHero';
import { SectionHeading } from '../components/ui/SectionHeading';
import { SmartImage } from '../components/ui/SmartImage';
import { PlaceholderNotice } from '../components/ui/PlaceholderNotice';

interface ClassLevelPageProps {
  level: ClassLevelInfo;
  onNavigate: (path: RoutePath) => void;
}

export function ClassLevelPage({ level, onNavigate }: ClassLevelPageProps) {
  const go = (e: React.MouseEvent<HTMLAnchorElement>, path: RoutePath) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div>
      <PageHero
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Courses', href: '/courses' },
          { label: level.title },
        ]}
        title={`${level.title} — ${level.shortLabel}`}
        description={level.headline}
        onNavigate={onNavigate}
        primaryAction={{ label: 'Enquire for ' + level.title, path: '/admission' }}
        secondaryAction={{ label: 'All Courses', path: '/courses' }}
      />

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <div className="grid items-stretch gap-10 lg:grid-cols-12">
          <div className="flex flex-col justify-center lg:col-span-6">
            <SectionHeading
              kicker="Program Overview"
              title={`Structured learning across Arts & Science for ${level.title}.`}
              description={level.overview}
            />
            <ul className="mt-6 space-y-2.5 border-t border-[#DCE3EE] pt-5 text-sm text-[#36445C]">
              {level.academicFocus.map((item) => (
                <li key={item} className="leading-relaxed">
                  · {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <SmartImage
              src={CAMPUS_IMAGES.smartClassroom}
              alt={`${level.title} smart digital classroom preview`}
              aspectClassName="aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[320px]"
              containerClassName="rounded-xl border border-[#DCE3EE]"
              fallbackLabel={`${level.title} Classroom Concept`}
            />
          </div>
        </div>
      </section>

      <section className="border-y border-[#DCE3EE] bg-white py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeading
            kicker="Curriculum Design"
            title="Four pillars of the academic year."
          />
          <div className="mt-8 grid gap-x-8 gap-y-8 sm:grid-cols-2">
            {level.structurePoints.map((item) => (
              <div key={item.index} className="border-t border-[#DCE3EE] pt-5">
                <p className="font-mono text-xs font-medium text-[#2459A6] tabular-nums">
                  {item.index}.
                </p>
                <h3 className="mt-2 font-display text-lg font-bold text-[#172033]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4C5A72]">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <div className="grid gap-6 md:grid-cols-2">
          <article className="rounded-xl border border-[#DCE3EE] bg-white p-6">
            <p className="text-xs font-semibold text-[#2459A6]">Streams Available</p>
            <h2 className="mt-1.5 font-display text-xl font-bold text-[#172033]">
              Choose your {level.title} stream
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#4C5A72]">
              Explore detailed subject areas, digital support, and academic pathways for both
              Science and Arts streams.
            </p>
            <div className="mt-5 flex flex-wrap gap-5 text-sm font-semibold">
              <a
                href="/science"
                onClick={(e) => go(e, '/science')}
                className="inline-flex items-center gap-1 text-[#173B72] hover:text-[#2459A6]"
              >
                Science Stream
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="/arts"
                onClick={(e) => go(e, '/arts')}
                className="inline-flex items-center gap-1 text-[#173B72] hover:text-[#2459A6]"
              >
                Arts Stream
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </article>

          <article className="rounded-xl border border-[#DCE3EE] bg-white p-6">
            <p className="text-xs font-semibold text-[#2459A6]">
              Batch & Fee Details (Placeholder)
            </p>
            <h2 className="mt-1.5 font-display text-xl font-bold text-[#172033]">
              Official schedule pending verification
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-[#4C5A72]">
              <li>· {level.schedulePlaceholder}</li>
              <li>· {level.feePlaceholder}</li>
              <li>· {level.eligibilityPlaceholder}</li>
            </ul>
          </article>
        </div>

        <PlaceholderNotice
          className="mt-8"
          title="No Invented Fees or Timings"
          description="Exact fee structures, seat capacities, and morning/evening batch timings are pending official publication by Saraswati Classes."
        />
      </section>
    </div>
  );
}
