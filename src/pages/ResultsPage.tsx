import type { RoutePath } from '../types/campus';
import { RESULT_PLACEHOLDERS, TESTIMONIAL_PLACEHOLDERS } from '../data/campusData';
import { PageHero } from '../components/ui/PageHero';
import { SectionHeading } from '../components/ui/SectionHeading';
import { PlaceholderNotice } from '../components/ui/PlaceholderNotice';

interface ResultsPageProps {
  onNavigate: (path: RoutePath) => void;
}

export function ResultsPage({ onNavigate }: ResultsPageProps) {
  return (
    <div>
      <PageHero
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Results' }]}
        title="Results & Academic Achievements"
        description="A transparent results archive designed for officially verified Class 12th board highlights and student recognitions across Science and Arts streams."
        onNavigate={onNavigate}
        primaryAction={{ label: 'Admission Enquiry', path: '/admission' }}
        secondaryAction={{ label: 'Explore Courses', path: '/courses' }}
      />

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <PlaceholderNotice
          title="Zero Fabricated Results Policy"
          description="No fictional percentages, topper names, ranks, or pass-rate statistics are published on this preview. Verified board results will be entered here after official confirmation from Saraswati Classes."
        />

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {RESULT_PLACEHOLDERS.map((slot) => (
            <article
              key={slot.id}
              className="flex flex-col rounded-xl border border-[#DCE3EE] bg-white p-6"
            >
              <p className="text-xs font-medium text-[#4C5A72]">
                {slot.streamLabel} · {slot.yearPlaceholder}
              </p>
              <h2 className="mt-2 font-display text-xl font-bold text-[#172033]">
                {slot.title}
              </h2>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-[#4C5A72]">
                {slot.detail}
              </p>
              <p className="mt-5 border-t border-[#EFF3F9] pt-4 text-xs font-semibold text-[#2459A6]">
                Status: {slot.statusLabel}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-[#DCE3EE] bg-white py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeading
            kicker="Planned Merit Table"
            title="Format ready for verified board toppers"
            description="When approved student data is supplied, yearly records will populate this structured archive."
          />

          <div className="mt-8 overflow-x-auto rounded-xl border border-[#DCE3EE]">
            <table className="w-full min-w-[600px] border-collapse bg-white text-left text-sm">
              <thead>
                <tr className="border-b border-[#DCE3EE] bg-[#F7F9FC] text-xs font-semibold text-[#4C5A72]">
                  <th className="px-5 py-3.5">Academic Session</th>
                  <th className="px-5 py-3.5">Stream</th>
                  <th className="px-5 py-3.5">Student Name</th>
                  <th className="px-5 py-3.5">Branch</th>
                  <th className="px-5 py-3.5">Score / Distinction</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFF3F9] text-[#68768E]">
                <tr>
                  <td className="px-5 py-4 tabular-nums">[Pending]</td>
                  <td className="px-5 py-4">Science</td>
                  <td className="px-5 py-4">[To Be Published]</td>
                  <td className="px-5 py-4">Belaganj / Branch</td>
                  <td className="px-5 py-4 tabular-nums">[Awaiting Verification]</td>
                </tr>
                <tr>
                  <td className="px-5 py-4 tabular-nums">[Pending]</td>
                  <td className="px-5 py-4">Arts</td>
                  <td className="px-5 py-4">[To Be Published]</td>
                  <td className="px-5 py-4">Belaganj / Branch</td>
                  <td className="px-5 py-4 tabular-nums">[Awaiting Verification]</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="mt-14">
            <SectionHeading
              kicker="Testimonials"
              title="Student & parent review placeholders"
            />
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {TESTIMONIAL_PLACEHOLDERS.map((item) => (
                <article
                  key={item.id}
                  className="rounded-xl border border-[#DCE3EE] bg-[#F7F9FC] p-6"
                >
                  <p className="text-xs font-semibold text-[#2459A6]">{item.category}</p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4C5A72]">
                    {item.message}
                  </p>
                  <p className="mt-4 text-xs text-[#68768E]">
                    {item.streamContext} · {item.branchContext}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
