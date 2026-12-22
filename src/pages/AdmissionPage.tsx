import type { RoutePath } from '../types/campus';
import { PageHero } from '../components/ui/PageHero';
import { PlaceholderNotice } from '../components/ui/PlaceholderNotice';
import { AdmissionEnquiryForm } from '../components/forms/AdmissionEnquiryForm';

interface AdmissionPageProps {
  onNavigate: (path: RoutePath) => void;
}

const ADMISSION_STEPS = [
  {
    index: '01',
    title: 'Submit Frontend Enquiry',
    detail:
      'Choose Class 11th or Class 12th, select Science or Arts stream, and pick Belaganj, Khizersarai, or Chakand branch.',
  },
  {
    index: '02',
    title: 'Branch Counselling (Live Process)',
    detail:
      'Once connected to backend offices, staff confirm elective combinations, batch timings, and official fee details.',
  },
  {
    index: '03',
    title: 'Document Verification',
    detail:
      'Official enrollment formalities and document submission are handled directly at the selected campus office.',
  },
] as const;

export function AdmissionPage({ onNavigate }: AdmissionPageProps) {
  return (
    <div>
      <PageHero
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Admission' }]}
        title="Admission Enquiry — Class 11th & 12th"
        description="Begin your admission enquiry for Science or Arts streams across Belaganj (Main Branch), Khizersarai, and Chakand."
        onNavigate={onNavigate}
        secondaryAction={{ label: 'Explore Courses', path: '/courses' }}
      />

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <AdmissionEnquiryForm />
          </div>

          <aside className="space-y-6 lg:col-span-5">
            <div className="rounded-xl border border-[#DCE3EE] bg-white p-6 sm:p-7">
              <p className="text-xs font-semibold text-[#2459A6]">Admission Process</p>
              <h2 className="mt-1.5 font-display text-xl font-bold text-[#172033]">
                How enrolment works
              </h2>
              <ol className="mt-5 space-y-5">
                {ADMISSION_STEPS.map((step) => (
                  <li key={step.index} className="border-t border-[#EFF3F9] pt-4 first:border-t-0 first:pt-0">
                    <p className="font-mono text-xs font-medium text-[#2459A6] tabular-nums">
                      {step.index}.
                    </p>
                    <h3 className="mt-1 font-display text-base font-bold text-[#172033]">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#4C5A72]">
                      {step.detail}
                    </p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="rounded-xl border border-[#DCE3EE] bg-white p-6">
              <h3 className="font-display text-base font-bold text-[#172033]">
                Fee & Document Information (Sample Notice)
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-[#4C5A72]">
                <li>· Fee structure: To be officially announced per branch and stream.</li>
                <li>· Required documents: Official checklist confirmed by branch office.</li>
                <li>· No online payment gateway is active on this frontend website.</li>
              </ul>
            </div>

            <PlaceholderNotice
              title="Frontend-Only Form"
              description="This enquiry form validates inputs cleanly in your browser and shows a demo confirmation without storing personal data on a backend database."
            />
          </aside>
        </div>
      </section>
    </div>
  );
}
