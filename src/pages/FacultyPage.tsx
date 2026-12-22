import { useState } from 'react';
import type { FacultyPlaceholder, RoutePath } from '../types/campus';
import { FACULTY_PLACEHOLDERS } from '../data/campusData';
import { PageHero } from '../components/ui/PageHero';
import { SectionHeading } from '../components/ui/SectionHeading';
import { PlaceholderNotice } from '../components/ui/PlaceholderNotice';

interface FacultyPageProps {
  onNavigate: (path: RoutePath) => void;
}

type DepartmentFilter = 'All' | FacultyPlaceholder['department'];

const DEPARTMENTS: DepartmentFilter[] = [
  'All',
  'Science',
  'Arts',
  'Languages',
  'Academic Coordination',
];

export function FacultyPage({ onNavigate }: FacultyPageProps) {
  const [selectedDept, setSelectedDept] = useState<DepartmentFilter>('All');

  const visibleFaculty =
    selectedDept === 'All'
      ? FACULTY_PLACEHOLDERS
      : FACULTY_PLACEHOLDERS.filter((item) => item.department === selectedDept);

  return (
    <div>
      <PageHero
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Faculty' }]}
        title="Faculty & Academic Departments"
        description="Structured department slots across Science, Arts, Languages, and academic coordination. No faculty names are fabricated — official educator profiles will appear here once verified."
        onNavigate={onNavigate}
        primaryAction={{ label: 'Admission Enquiry', path: '/admission' }}
      />

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <PlaceholderNotice
          title="Sample Faculty Placeholders"
          description="To preserve accuracy and trust, no fictional teacher names, degrees, years of experience, or stock portraits are shown. Each card below reserves a verified department slot awaiting official details from Saraswati Classes."
        />

        <div className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            kicker="Department Structure"
            title="Filter academic role placeholders"
          />

          <div
            role="group"
            aria-label="Filter faculty by department"
            className="flex flex-wrap items-center gap-1 rounded-lg bg-[#EFF3F9] p-1"
          >
            {DEPARTMENTS.map((dept) => {
              const active = selectedDept === dept;
              return (
                <button
                  key={dept}
                  type="button"
                  onClick={() => setSelectedDept(dept)}
                  aria-pressed={active}
                  className={`min-h-[38px] rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap ${
                    active
                      ? 'bg-white text-[#173B72] shadow-sm'
                      : 'text-[#4C5A72] hover:text-[#172033]'
                  }`}
                >
                  {dept}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {visibleFaculty.map((member) => (
            <article
              key={member.id}
              className="flex flex-col rounded-xl border border-[#DCE3EE] bg-white p-6"
            >
              <div
                className="flex h-14 w-14 items-center justify-center rounded-lg bg-[#173B72] font-display text-base font-bold text-[#F4A62A]"
                aria-hidden="true"
              >
                {member.initials}
              </div>
              <p className="mt-4 text-xs font-semibold text-[#2459A6]">
                {member.department} · Placeholder
              </p>
              <h2 className="mt-1 font-display text-base font-bold leading-snug text-[#172033]">
                {member.roleTitle}
              </h2>
              <p className="mt-1.5 text-sm text-[#4C5A72]">{member.subjectArea}</p>

              <dl className="mt-5 flex-1 space-y-2 border-t border-[#EFF3F9] pt-4 text-xs text-[#4C5A72]">
                <div>
                  <dt className="sr-only">Qualification</dt>
                  <dd>{member.qualificationPlaceholder}</dd>
                </div>
                <div>
                  <dt className="sr-only">Experience</dt>
                  <dd>{member.experiencePlaceholder}</dd>
                </div>
                <div>
                  <dt className="font-medium text-[#172033]">Branch Assignment</dt>
                  <dd>{member.branchScope}</dd>
                </div>
              </dl>

              <p className="mt-4 text-[11px] leading-relaxed text-[#68768E]">
                {member.sampleNote}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
