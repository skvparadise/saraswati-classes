import { MapPin } from 'lucide-react';
import type { RoutePath } from '../types/campus';
import { BRANCHES, INSTITUTE_META } from '../data/campusData';
import { PageHero } from '../components/ui/PageHero';
import { PlaceholderNotice } from '../components/ui/PlaceholderNotice';
import { ContactEnquiryForm } from '../components/forms/ContactEnquiryForm';

interface ContactPageProps {
  onNavigate: (path: RoutePath) => void;
}

export function ContactPage({ onNavigate }: ContactPageProps) {
  return (
    <div>
      <PageHero
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Contact' }]}
        title="Contact Saraswati Classes"
        description="Branch enquiry overview for Belaganj (Main Branch), Khizersarai, and Chakand in Gaya, Bihar."
        onNavigate={onNavigate}
        secondaryAction={{ label: 'Admission Form', path: '/admission' }}
      />

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ContactEnquiryForm />
          </div>

          <aside className="space-y-5 lg:col-span-5">
            <h2 className="font-display text-xl font-bold text-[#172033]">
              Branch Enquiry Desks
            </h2>

            {BRANCHES.map((branch) => (
              <article
                key={branch.id}
                className="rounded-xl border border-[#DCE3EE] bg-white p-5"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#2459A6]">{branch.role}</span>
                  <span className="text-[#68768E]">Placeholder</span>
                </div>
                <h3 className="mt-1.5 flex items-center gap-1.5 font-display text-lg font-bold text-[#172033]">
                  <MapPin className="h-4 w-4 text-[#F4A62A]" aria-hidden="true" />
                  {branch.name}, {branch.region}
                </h3>
                <dl className="mt-3 space-y-1 text-xs text-[#4C5A72]">
                  <div>
                    <dt className="inline font-medium text-[#172033]">Address: </dt>
                    <dd className="inline">{branch.addressPlaceholder}</dd>
                  </div>
                  <div>
                    <dt className="inline font-medium text-[#172033]">Phone: </dt>
                    <dd className="inline">{branch.phonePlaceholder}</dd>
                  </div>
                  <div>
                    <dt className="inline font-medium text-[#172033]">Email: </dt>
                    <dd className="inline">{branch.emailPlaceholder}</dd>
                  </div>
                  <div>
                    <dt className="inline font-medium text-[#172033]">Hours: </dt>
                    <dd className="inline">{branch.hoursPlaceholder}</dd>
                  </div>
                </dl>
              </article>
            ))}

            <PlaceholderNotice
              title="Contact Details Pending"
              description={`Official phone numbers and emails are intentionally left blank until verified. Website developed by ${INSTITUTE_META.creditAgency}.`}
            />
          </aside>
        </div>
      </section>
    </div>
  );
}
