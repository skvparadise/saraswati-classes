import { ArrowRight, MapPin } from 'lucide-react';
import type { RoutePath } from '../types/campus';
import { BRANCHES, CAMPUS_IMAGES } from '../data/campusData';
import { PageHero } from '../components/ui/PageHero';
import { SectionHeading } from '../components/ui/SectionHeading';
import { SmartImage } from '../components/ui/SmartImage';
import { PlaceholderNotice } from '../components/ui/PlaceholderNotice';

interface BranchesPageProps {
  onNavigate: (path: RoutePath) => void;
}

export function BranchesPage({ onNavigate }: BranchesPageProps) {
  return (
    <div>
      <PageHero
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Branches' }]}
        title="Our Three Campus Branches"
        description="Led by the main branch in Belaganj, Gaya, Bihar, with connected campuses serving students across Khizersarai and Chakand."
        onNavigate={onNavigate}
        primaryAction={{ label: 'Admission Enquiry', path: '/admission' }}
        secondaryAction={{ label: 'Contact Desk', path: '/contact' }}
      />

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <PlaceholderNotice
          title="Contact & Address Placeholders"
          description="Official street landmarks, phone numbers, email addresses, and office timings are intentionally marked as pending verification. Do not call or visit placeholder numbers."
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {BRANCHES.map((branch) => (
            <article
              key={branch.id}
              className={`flex flex-col rounded-xl border bg-white p-7 ${
                branch.isMain ? 'border-[#2459A6]' : 'border-[#DCE3EE]'
              }`}
            >
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-[#2459A6]">{branch.role}</span>
                <span className="text-[#68768E]">Sample Fields</span>
              </div>

              <h2 className="mt-2.5 flex items-center gap-2 font-display text-2xl font-bold text-[#172033]">
                <MapPin className="h-5 w-5 text-[#F4A62A]" aria-hidden="true" />
                {branch.name}
              </h2>
              <p className="mt-1 text-sm text-[#4C5A72]">{branch.region}</p>

              <dl className="mt-6 space-y-3 border-y border-[#EFF3F9] py-5 text-sm">
                <div>
                  <dt className="text-xs font-medium text-[#68768E]">Classes & Streams</dt>
                  <dd className="mt-0.5 font-semibold text-[#172033]">
                    {branch.classesOffered.join(' · ')} — {branch.streamsOffered.join(' & ')}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-[#68768E]">Address</dt>
                  <dd className="mt-0.5 text-[#4C5A72]">{branch.addressPlaceholder}</dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-[#68768E]">Phone</dt>
                  <dd className="mt-0.5 text-[#4C5A72]">{branch.phonePlaceholder}</dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-[#68768E]">Email</dt>
                  <dd className="mt-0.5 text-[#4C5A72]">{branch.emailPlaceholder}</dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-[#68768E]">Office Hours</dt>
                  <dd className="mt-0.5 text-[#4C5A72]">{branch.hoursPlaceholder}</dd>
                </div>
              </dl>

              <ul className="mt-5 flex-1 space-y-1.5 text-sm text-[#36445C]">
                {branch.highlights.map((item) => (
                  <li key={item}>· {item}</li>
                ))}
              </ul>

              <a
                href="/admission"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/admission');
                }}
                className="mt-6 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#173B72] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#2459A6]"
              >
                Enquire for {branch.name}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-[#DCE3EE] bg-white py-16">
        <div className="mx-auto grid max-w-6xl items-stretch gap-10 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SmartImage
              src={CAMPUS_IMAGES.heroCampus}
              alt="Concept view of Belaganj Main Branch campus"
              aspectClassName="aspect-[16/10] lg:h-full"
              containerClassName="rounded-xl border border-[#DCE3EE]"
              fallbackLabel="Belaganj Main Branch Concept"
            />
          </div>
          <div className="flex flex-col justify-center lg:col-span-6">
            <SectionHeading
              kicker="Coordinated Regional Network"
              title="One academic standard across Belaganj, Khizersarai, and Chakand."
              description="Academic planning, curriculum milestones, and smart classroom frameworks are aligned from the Belaganj main branch so students receive consistent preparation regardless of location."
            />
          </div>
        </div>
      </section>
    </div>
  );
}
