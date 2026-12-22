import { ArrowRight } from 'lucide-react';
import type { RoutePath } from '../types/campus';
import { CAMPUS_IMAGES, CLASS_LEVELS, STREAMS } from '../data/campusData';
import { PageHero } from '../components/ui/PageHero';
import { SectionHeading } from '../components/ui/SectionHeading';
import { SmartImage } from '../components/ui/SmartImage';
import { PlaceholderNotice } from '../components/ui/PlaceholderNotice';

interface CoursesPageProps {
  onNavigate: (path: RoutePath) => void;
}

export function CoursesPage({ onNavigate }: CoursesPageProps) {
  const go = (e: React.MouseEvent<HTMLAnchorElement>, path: RoutePath) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div>
      <PageHero
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Courses' }]}
        title="Courses & Academic Streams"
        description="Structured higher secondary programs for Class 11th and Class 12th students across Arts and Science streams at Belaganj, Khizersarai, and Chakand."
        onNavigate={onNavigate}
        primaryAction={{ label: 'Admission Enquiry', path: '/admission' }}
      />

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <SectionHeading
          kicker="By Class Level"
          title="Two focused academic years."
          description="Choose a class level to view syllabus structure, smart classroom learning focus, and sample schedule placeholders."
        />
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {[CLASS_LEVELS.class11, CLASS_LEVELS.class12].map((level) => (
            <article
              key={level.path}
              className="flex flex-col rounded-xl border border-[#DCE3EE] bg-white p-7"
            >
              <p className="text-xs font-semibold text-[#2459A6]">{level.shortLabel}</p>
              <h2 className="mt-1.5 font-display text-2xl font-bold text-[#172033]">
                {level.title}
              </h2>
              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#4C5A72]">
                {level.overview}
              </p>
              <ul className="mt-5 space-y-2 border-t border-[#EFF3F9] pt-4 text-sm text-[#36445C]">
                {level.academicFocus.slice(0, 3).map((item) => (
                  <li key={item}>· {item}</li>
                ))}
              </ul>
              <a
                href={level.path}
                onClick={(e) => go(e, level.path)}
                className="mt-6 inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#173B72] hover:text-[#2459A6]"
              >
                View {level.title} details
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-[#DCE3EE] bg-white py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeading
            kicker="By Academic Stream"
            title="Science and Arts streams."
            description="Dedicated subject frameworks tailored for board mastery and future higher education readiness."
          />

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {[STREAMS.science, STREAMS.arts].map((stream) => (
              <article
                key={stream.key}
                className="flex flex-col overflow-hidden rounded-xl border border-[#DCE3EE] bg-[#F7F9FC]"
              >
                <SmartImage
                  src={stream.heroImage}
                  alt={stream.heroImageAlt}
                  aspectClassName="aspect-[16/9]"
                  fallbackLabel={stream.title}
                />
                <div className="flex flex-1 flex-col p-7">
                  <p className="text-xs font-medium text-[#4C5A72]">
                    Class 11th · Class 12th
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl font-bold text-[#172033]">
                    {stream.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#4C5A72]">
                    {stream.overview}
                  </p>
                  <p className="mt-4 text-xs font-medium text-[#36445C]">
                    Subjects:{' '}
                    {stream.subjects.map((subject) => subject.name).join(' · ')}
                  </p>
                  <a
                    href={stream.path}
                    onClick={(e) => go(e, stream.path)}
                    className="mt-6 inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#173B72] hover:text-[#2459A6]"
                  >
                    Explore {stream.title}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>

          <PlaceholderNotice
            className="mt-10"
            title="Fee & Batch Information"
            description="Fee schedules, scholarship policies, exact elective combinations, and batch timings are not fabricated. Please submit an admission enquiry or visit your preferred branch office once details are published."
          />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <div className="grid items-stretch gap-8 rounded-xl border border-[#DCE3EE] bg-white p-6 sm:p-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SmartImage
              src={CAMPUS_IMAGES.smartClassroom}
              alt="Smart digital classroom concept for Class 11th and 12th"
              aspectClassName="aspect-[4/3] lg:h-full"
              containerClassName="rounded-lg"
            />
          </div>
          <div className="flex flex-col justify-center lg:col-span-7">
            <h2 className="font-display text-2xl font-bold text-[#172033]">
              Need guidance choosing between Arts and Science?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4C5A72] sm:text-base">
              Submit an enquiry indicating your preferred class level and branch. In the live
              system, counsellors at Belaganj, Khizersarai, or Chakand will connect regarding
              elective availability and academic orientation.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="/admission"
                onClick={(e) => go(e, '/admission')}
                className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#173B72] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#2459A6] whitespace-nowrap"
              >
                Open Admission Form
              </a>
              <a
                href="/branches"
                onClick={(e) => go(e, '/branches')}
                className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-[#C5D0E2] px-6 py-2.5 text-sm font-semibold text-[#173B72] hover:bg-[#EFF3F9] whitespace-nowrap"
              >
                Compare Branches
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
