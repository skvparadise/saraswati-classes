import { ArrowRight } from 'lucide-react';
import type { RoutePath } from '../types/campus';
import { CAMPUS_IMAGES, INSTITUTE_META, WHY_CHOOSE_POINTS } from '../data/campusData';
import { PageHero } from '../components/ui/PageHero';
import { SectionHeading } from '../components/ui/SectionHeading';
import { SmartImage } from '../components/ui/SmartImage';
import { PlaceholderNotice } from '../components/ui/PlaceholderNotice';

interface AboutPageProps {
  onNavigate: (path: RoutePath) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div>
      <PageHero
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'About Us' }]}
        title="About Saraswati Classes – Smart Digital Campus"
        description="Dedicated to structured Class 11th and Class 12th education in Arts and Science across Belaganj (Main Branch), Khizersarai, and Chakand in Gaya, Bihar."
        onNavigate={onNavigate}
        primaryAction={{ label: 'Explore Courses', path: '/courses' }}
        secondaryAction={{ label: 'Admission Enquiry', path: '/admission' }}
      />

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <div className="grid items-stretch gap-10 lg:grid-cols-12">
          <div className="flex flex-col justify-center lg:col-span-6">
            <SectionHeading
              kicker="Our Academic Purpose"
              title="Connecting disciplined classroom teaching with digital clarity."
            />
            <p className="mt-4 text-base leading-relaxed text-[#4C5A72]">
              Saraswati Classes – Smart Digital Campus is structured to serve higher secondary
              students preparing for Class 11th foundations and Class 12th board examinations.
              Our academic design prioritizes clean concept explanation, regular revision,
              and respectful mentorship across both Arts and Science streams.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#4C5A72]">
              Anchored in Belaganj, Gaya, Bihar, the institute extends consistent academic
              standards to learners in Khizersarai and Chakand so families have reliable
              local access to senior secondary preparation.
            </p>
          </div>
          <div className="lg:col-span-6">
            <SmartImage
              src={CAMPUS_IMAGES.seminarHall}
              alt="Representative modern academic seminar hall with tiered seating"
              aspectClassName="aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[340px]"
              containerClassName="rounded-xl border border-[#DCE3EE]"
              fallbackLabel="Campus Seminar Hall Preview"
            />
          </div>
        </div>
      </section>

      <section className="border-y border-[#DCE3EE] bg-white py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            <article className="rounded-xl border border-[#DCE3EE] bg-[#F7F9FC] p-7">
              <p className="text-xs font-semibold text-[#2459A6]">Vision</p>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#172033]">
                Accessible, modern higher secondary education in Gaya.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4C5A72]">
                To foster an organized, technology-supported campus environment where students
                from Belaganj, Khizersarai, and Chakand build academic confidence, analytical
                thinking, and clear communication skills.
              </p>
            </article>
            <article className="rounded-xl border border-[#DCE3EE] bg-[#F7F9FC] p-7">
              <p className="text-xs font-semibold text-[#2459A6]">Mission</p>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#172033]">
                Concept mastery before rote memorization.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4C5A72]">
                To deliver structured syllabus planning for Class 11th and Class 12th across
                Science and Arts streams, combining smart digital visual aids with disciplined
                written practice and transparent family communication.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <SectionHeading
          kicker="Academic Pillars"
          title="How the Smart Digital Campus supports students."
        />
        <div className="mt-8 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE_POINTS.map((point) => (
            <div key={point.index} className="border-t border-[#DCE3EE] pt-5">
              <p className="font-mono text-xs font-medium text-[#2459A6] tabular-nums">
                {point.index}.
              </p>
              <h3 className="mt-2 font-display text-lg font-bold text-[#172033]">
                {point.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4C5A72]">{point.description}</p>
            </div>
          ))}
        </div>

        <PlaceholderNotice
          className="mt-12"
          title="Institute History & Leadership"
          description="Establishment year, leadership message, and official registration details are intentionally omitted until verified by Saraswati Classes. Project crafted by SKv PARADISE – Hi-Tech Creative Agency."
        />

        <div className="mt-8 flex flex-wrap items-center gap-4 text-sm font-semibold">
          <a
            href="/faculty"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/faculty');
            }}
            className="inline-flex min-h-[40px] items-center gap-1.5 text-[#173B72] hover:text-[#2459A6]"
          >
            View Faculty Directory
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <span className="text-[#C5D0E2]" aria-hidden="true">·</span>
          <a
            href="/branches"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/branches');
            }}
            className="inline-flex min-h-[40px] items-center gap-1.5 text-[#4C5A72] hover:text-[#173B72]"
          >
            Explore Our Branches ({INSTITUTE_META.otherBranchesLabel})
          </a>
        </div>
      </section>
    </div>
  );
}
