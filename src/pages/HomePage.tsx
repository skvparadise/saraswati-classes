import { ArrowRight, MapPin } from 'lucide-react';
import type { RoutePath } from '../types/campus';
import {
  BRANCHES,
  CAMPUS_IMAGES,
  FACULTY_PLACEHOLDERS,
  HERO_SUMMARY_STRIP,
  INSTITUTE_META,
  RESULT_PLACEHOLDERS,
  TESTIMONIAL_PLACEHOLDERS,
  WHY_CHOOSE_POINTS,
} from '../data/campusData';
import { SmartImage } from '../components/ui/SmartImage';
import { SectionHeading } from '../components/ui/SectionHeading';
import { PlaceholderNotice } from '../components/ui/PlaceholderNotice';

interface HomePageProps {
  onNavigate: (path: RoutePath) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const go = (e: React.MouseEvent<HTMLAnchorElement>, path: RoutePath) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div>
      <section className="border-b border-[#1E4682] bg-[#173B72] text-white">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 lg:py-16">
          <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-sm font-semibold tracking-wide text-[#F4A62A]">
                Smart Digital Campus · Belaganj, Gaya, Bihar
              </p>
              <h1 className="mt-3 font-display text-[clamp(2.2rem,4vw,3.45rem)] font-bold leading-[1.08] tracking-tight text-white">
                Saraswati Classes
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
                Structured Class 11th and Class 12th education in Arts and Science streams.
                Anchored at our Belaganj main branch with connected campuses in Khizersarai
                and Chakand.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <a
                  href="/admission"
                  onClick={(e) => go(e, '/admission')}
                  className="inline-flex min-h-[48px] items-center justify-center rounded-md bg-[#F4A62A] px-6 py-3 text-sm font-semibold text-[#172033] hover:bg-[#e5981f] whitespace-nowrap shrink-0"
                >
                  Admission Open
                </a>
                <a
                  href="/courses"
                  onClick={(e) => go(e, '/courses')}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md border border-white/30 px-6 py-3 text-sm font-semibold text-white hover:border-white hover:bg-white/10 whitespace-nowrap shrink-0"
                >
                  Explore Courses
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
              <p className="mt-6 text-xs text-white/70">
                Sample frontend preview — official contacts, faculty names, fees, and board
                results are marked pending verification.
              </p>
            </div>

            <div className="lg:col-span-6">
              <SmartImage
                src={CAMPUS_IMAGES.heroCampus}
                alt="Architectural concept of a modern white and navy Saraswati Classes Smart Digital Campus building in morning light"
                priority
                aspectClassName="aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[360px]"
                containerClassName="rounded-xl border border-white/15"
                fallbackLabel="Saraswati Classes – Smart Digital Campus"
              />
            </div>
          </div>

          <div className="mt-10 grid gap-px overflow-hidden rounded-xl border border-white/15 bg-white/15 sm:grid-cols-2 lg:grid-cols-4">
            {HERO_SUMMARY_STRIP.map((item) => (
              <div key={item.label} className="bg-[#143363] px-5 py-4">
                <p className="text-xs font-medium text-white/70">{item.label}</p>
                <p className="mt-1 font-display text-lg font-bold text-white tabular-nums">
                  {item.value}
                </p>
                <p className="mt-0.5 text-xs text-white/70">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <SmartImage
              src={CAMPUS_IMAGES.smartClassroom}
              alt="Representative modern smart digital classroom interior with interactive teaching panel and oak seating"
              aspectClassName="aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[340px]"
              containerClassName="rounded-xl border border-[#DCE3EE]"
              fallbackLabel="Smart Digital Classroom Concept"
            />
          </div>

          <div className="flex flex-col justify-center lg:col-span-6">
            <SectionHeading
              kicker="About the Institute"
              title="Focused higher secondary learning for Gaya district students."
              description="Saraswati Classes – Smart Digital Campus brings disciplined classroom instruction together with visual digital teaching methods for Class 11th and Class 12th learners."
            />
            <p className="mt-4 text-sm leading-relaxed text-[#4C5A72] sm:text-base">
              With our main branch in <strong className="font-semibold text-[#172033]">Belaganj, Gaya, Bihar</strong> and
              regional branches in <strong className="font-semibold text-[#172033]">Khizersarai</strong> and{' '}
              <strong className="font-semibold text-[#172033]">Chakand</strong>, our focus is
              consistent syllabus pacing, strong conceptual clarity across Arts and Science,
              and respectful academic guidance for students and parents.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-6 border-t border-[#DCE3EE] pt-5 text-sm">
              <a
                href="/about"
                onClick={(e) => go(e, '/about')}
                className="inline-flex min-h-[40px] items-center gap-1.5 font-semibold text-[#173B72] hover:text-[#2459A6]"
              >
                Read more about us
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="/branches"
                onClick={(e) => go(e, '/branches')}
                className="inline-flex min-h-[40px] items-center font-medium text-[#4C5A72] hover:text-[#173B72]"
              >
                View all 3 branches
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-[#DCE3EE] bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              kicker="Courses and Streams"
              title="Higher secondary programs structured by class and stream."
              description="Explore dedicated pathways for Class 11th foundation learning, Class 12th board preparation, Science, and Arts."
            />
            <a
              href="/courses"
              onClick={(e) => go(e, '/courses')}
              className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#173B72] hover:text-[#2459A6] whitespace-nowrap shrink-0"
            >
              All courses overview
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <article className="flex flex-col overflow-hidden rounded-xl border border-[#DCE3EE] bg-[#F7F9FC]">
              <SmartImage
                src={CAMPUS_IMAGES.scienceLab}
                alt="Higher secondary Science laboratory with glass apparatus and microscope"
                aspectClassName="aspect-[16/9]"
                fallbackLabel="Science Stream Laboratory"
              />
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <p className="text-xs font-medium text-[#4C5A72]">
                  Class 11th · Class 12th
                </p>
                <h3 className="mt-1.5 font-display text-2xl font-bold text-[#172033]">
                  Science Stream
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#4C5A72]">
                  Physics, Chemistry, Mathematics, Biology, and Language subjects taught with
                  concept-first derivations, visual digital walkthroughs, and structured
                  numerical practice.
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-5 border-t border-[#DCE3EE] pt-4 text-sm font-semibold">
                  <a
                    href="/science"
                    onClick={(e) => go(e, '/science')}
                    className="inline-flex items-center gap-1 text-[#173B72] hover:text-[#2459A6]"
                  >
                    Science curriculum
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href="/admission"
                    onClick={(e) => go(e, '/admission')}
                    className="text-[#4C5A72] hover:text-[#173B72]"
                  >
                    Enquire now
                  </a>
                </div>
              </div>
            </article>

            <article className="flex flex-col overflow-hidden rounded-xl border border-[#DCE3EE] bg-[#F7F9FC]">
              <SmartImage
                src={CAMPUS_IMAGES.libraryArts}
                alt="Serene library reading hall with oak shelves representing Arts and Humanities study"
                aspectClassName="aspect-[16/9]"
                fallbackLabel="Arts & Humanities Reading Room"
              />
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <p className="text-xs font-medium text-[#4C5A72]">
                  Class 11th · Class 12th
                </p>
                <h3 className="mt-1.5 font-display text-2xl font-bold text-[#172033]">
                  Arts Stream
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#4C5A72]">
                  History, Political Science, Geography, Social Science electives, and
                  Languages focused on analytical reading, timeline/map clarity, and strong
                  board answer writing.
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-5 border-t border-[#DCE3EE] pt-4 text-sm font-semibold">
                  <a
                    href="/arts"
                    onClick={(e) => go(e, '/arts')}
                    className="inline-flex items-center gap-1 text-[#173B72] hover:text-[#2459A6]"
                  >
                    Arts curriculum
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href="/admission"
                    onClick={(e) => go(e, '/admission')}
                    className="text-[#4C5A72] hover:text-[#173B72]"
                  >
                    Enquire now
                  </a>
                </div>
              </div>
            </article>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <a
              href="/class-11"
              onClick={(e) => go(e, '/class-11')}
              className="group flex items-start justify-between gap-4 rounded-xl border border-[#DCE3EE] bg-white p-6 hover:border-[#2459A6]"
            >
              <div>
                <p className="text-xs font-medium text-[#2459A6]">Foundation Year</p>
                <h3 className="mt-1 font-display text-xl font-bold text-[#172033] group-hover:text-[#173B72]">
                  Class 11th Program
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4C5A72]">
                  Build deep subject fundamentals across Arts and Science after Class 10th.
                </p>
              </div>
              <ArrowRight
                className="mt-1 h-5 w-5 shrink-0 text-[#68768E] group-hover:translate-x-0.5 group-hover:text-[#173B72]"
                aria-hidden="true"
              />
            </a>

            <a
              href="/class-12"
              onClick={(e) => go(e, '/class-12')}
              className="group flex items-start justify-between gap-4 rounded-xl border border-[#DCE3EE] bg-white p-6 hover:border-[#2459A6]"
            >
              <div>
                <p className="text-xs font-medium text-[#2459A6]">Board Preparation Year</p>
                <h3 className="mt-1 font-display text-xl font-bold text-[#172033] group-hover:text-[#173B72]">
                  Class 12th Program
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4C5A72]">
                  Complete syllabus delivery, revision cycles, and answer-writing readiness.
                </p>
              </div>
              <ArrowRight
                className="mt-1 h-5 w-5 shrink-0 text-[#68768E] group-hover:translate-x-0.5 group-hover:text-[#173B72]"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading
              kicker="Why Choose Us"
              title="Structured academics built for consistent student progress."
              description="Every decision across classrooms, syllabus pacing, and branch coordination serves clear understanding."
            />
          </div>

          <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:col-span-8">
            {WHY_CHOOSE_POINTS.map((point) => (
              <div key={point.index} className="border-t border-[#DCE3EE] pt-5">
                <p className="font-mono text-xs font-medium text-[#2459A6] tabular-nums">
                  {point.index}.
                </p>
                <h3 className="mt-2 font-display text-lg font-bold text-[#172033]">
                  {point.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4C5A72]">
                  {point.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-[#DCE3EE] bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              kicker="Faculty Directory"
              title="Subject specialists across Science, Arts, and Languages."
              description="Official educator names, photographs, and qualifications will be published once verified by the institute."
            />
            <a
              href="/faculty"
              onClick={(e) => go(e, '/faculty')}
              className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#173B72] hover:text-[#2459A6] whitespace-nowrap shrink-0"
            >
              View all faculty slots
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {FACULTY_PLACEHOLDERS.slice(0, 4).map((member) => (
              <article
                key={member.id}
                className="flex flex-col rounded-xl border border-[#DCE3EE] bg-[#F7F9FC] p-5"
              >
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#173B72] font-display text-sm font-bold text-[#F4A62A]"
                  aria-hidden="true"
                >
                  {member.initials}
                </div>
                <p className="mt-4 text-xs font-medium text-[#2459A6]">
                  {member.department} · Sample Slot
                </p>
                <h3 className="mt-1 font-display text-base font-bold leading-snug text-[#172033]">
                  {member.roleTitle}
                </h3>
                <p className="mt-2 text-xs text-[#4C5A72]">{member.subjectArea}</p>
                <p className="mt-4 border-t border-[#DCE3EE] pt-3 text-xs text-[#68768E]">
                  {member.qualificationPlaceholder}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            kicker="Campus Network"
            title="Three branches serving Gaya, Bihar."
            description="Unified academic planning led by Belaganj Main Branch, accessible to students in Khizersarai and Chakand."
          />
          <a
            href="/branches"
            onClick={(e) => go(e, '/branches')}
            className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#173B72] hover:text-[#2459A6] whitespace-nowrap shrink-0"
          >
            Branch details
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {BRANCHES.map((branch) => (
            <article
              key={branch.id}
              className="flex flex-col rounded-xl border border-[#DCE3EE] bg-white p-6"
            >
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-[#2459A6]">{branch.role}</span>
                <span className="text-[#68768E]">Sample Info</span>
              </div>
              <h3 className="mt-2 flex items-center gap-2 font-display text-xl font-bold text-[#172033]">
                <MapPin className="h-4 w-4 text-[#F4A62A]" aria-hidden="true" />
                {branch.name}
              </h3>
              <p className="mt-1 text-sm text-[#4C5A72]">{branch.region}</p>
              <dl className="mt-5 space-y-2 border-t border-[#EFF3F9] pt-4 text-xs text-[#4C5A72]">
                <div>
                  <dt className="font-medium text-[#172033]">Courses</dt>
                  <dd>Class 11th & 12th · Arts & Science</dd>
                </div>
                <div>
                  <dt className="font-medium text-[#172033]">Address</dt>
                  <dd className="text-[#68768E]">{branch.addressPlaceholder}</dd>
                </div>
                <div>
                  <dt className="font-medium text-[#172033]">Phone</dt>
                  <dd className="text-[#68768E]">{branch.phonePlaceholder}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-[#DCE3EE] bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <SectionHeading
                kicker="Achievements & Results"
                title="Verified results will be published transparently."
                description="No unverified topper scores or percentages are fabricated. Below is the structured archive ready for official board records."
              />
              <div className="mt-6 space-y-4">
                {RESULT_PLACEHOLDERS.map((slot) => (
                  <article
                    key={slot.id}
                    className="rounded-xl border border-[#DCE3EE] bg-[#F7F9FC] p-5"
                  >
                    <p className="text-xs font-medium text-[#4C5A72]">
                      {slot.streamLabel} · {slot.yearPlaceholder} ·{' '}
                      <span className="font-semibold text-[#2459A6]">{slot.statusLabel}</span>
                    </p>
                    <h3 className="mt-1.5 font-display text-base font-bold text-[#172033]">
                      {slot.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#4C5A72]">
                      {slot.detail}
                    </p>
                  </article>
                ))}
              </div>
              <a
                href="/results"
                onClick={(e) => go(e, '/results')}
                className="mt-6 inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#173B72] hover:text-[#2459A6]"
              >
                Open results page
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <div className="lg:col-span-6">
              <SectionHeading
                kicker="Student & Parent Voices"
                title="Testimonial placeholders."
                description="Authentic feedback from verified students and guardians will replace these clearly marked spaces."
              />
              <div className="mt-6 space-y-4">
                {TESTIMONIAL_PLACEHOLDERS.map((item) => (
                  <article
                    key={item.id}
                    className="rounded-xl border border-[#DCE3EE] bg-[#F7F9FC] p-5"
                  >
                    <p className="text-xs font-semibold text-[#2459A6]">{item.category}</p>
                    <p className="mt-2 text-sm leading-relaxed text-[#4C5A72]">
                      {item.message}
                    </p>
                    <p className="mt-3 text-xs text-[#68768E]">
                      {item.streamContext} · {item.branchContext}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>

          <PlaceholderNotice
            className="mt-10"
            title="Verification Commitment"
            description={INSTITUTE_META.sampleNotice}
          />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
        <div className="rounded-2xl bg-[#173B72] px-6 py-12 text-white sm:px-10 lg:flex lg:items-center lg:justify-between lg:gap-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#F4A62A]">
              Admission Enquiry
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.6rem,2.8vw,2.25rem)] font-bold leading-tight text-white">
              Ready to enquire about Class 11th or Class 12th admissions?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/80 sm:text-base">
              Choose Science or Arts across Belaganj (Main Branch), Khizersarai, or Chakand.
              Try the validated frontend admission enquiry form — no payment or account required.
            </p>
          </div>
          <div className="mt-7 flex flex-wrap items-center gap-3 lg:mt-0 lg:shrink-0">
            <a
              href="/admission"
              onClick={(e) => go(e, '/admission')}
              className="inline-flex min-h-[48px] items-center justify-center rounded-md bg-[#F4A62A] px-6 py-3 text-sm font-semibold text-[#172033] hover:bg-[#e5981f] whitespace-nowrap"
            >
              Admission Open
            </a>
            <a
              href="/contact"
              onClick={(e) => go(e, '/contact')}
              className="inline-flex min-h-[48px] items-center justify-center rounded-md border border-white/30 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10 whitespace-nowrap"
            >
              Contact Desk
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
