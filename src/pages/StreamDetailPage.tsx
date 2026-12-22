import { ArrowRight } from 'lucide-react';
import type { RoutePath, StreamInfo } from '../types/campus';
import { PageHero } from '../components/ui/PageHero';
import { SectionHeading } from '../components/ui/SectionHeading';
import { SmartImage } from '../components/ui/SmartImage';
import { PlaceholderNotice } from '../components/ui/PlaceholderNotice';

interface StreamDetailPageProps {
  stream: StreamInfo;
  onNavigate: (path: RoutePath) => void;
}

export function StreamDetailPage({ stream, onNavigate }: StreamDetailPageProps) {
  const otherStreamPath: RoutePath = stream.key === 'science' ? '/arts' : '/science';
  const otherStreamLabel = stream.key === 'science' ? 'Explore Arts Stream' : 'Explore Science Stream';

  return (
    <div>
      <PageHero
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Courses', href: '/courses' },
          { label: stream.title },
        ]}
        title={stream.title}
        description={stream.headline}
        onNavigate={onNavigate}
        primaryAction={{ label: 'Enquire for ' + stream.title, path: '/admission' }}
        secondaryAction={{ label: otherStreamLabel, path: otherStreamPath }}
      />

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <div className="grid items-stretch gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SmartImage
              src={stream.heroImage}
              alt={stream.heroImageAlt}
              aspectClassName="aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[340px]"
              containerClassName="rounded-xl border border-[#DCE3EE]"
              fallbackLabel={stream.title}
            />
          </div>
          <div className="flex flex-col justify-center lg:col-span-6">
            <SectionHeading
              kicker="Stream Overview"
              title={`Class 11th & 12th ${stream.title}`}
              description={stream.overview}
            />
            <div className="mt-6 border-t border-[#DCE3EE] pt-5">
              <p className="text-xs font-semibold text-[#2459A6]">Campus Support</p>
              <ul className="mt-2.5 space-y-2 text-sm text-[#36445C]">
                {stream.campusSupport.map((item) => (
                  <li key={item}>· {item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-[#DCE3EE] bg-white py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeading
            kicker="Subject Structure"
            title="Core, elective, and language subjects."
            description="Final elective combinations should be confirmed at Belaganj, Khizersarai, or Chakand branch desks."
          />

          <div className="mt-8 overflow-x-auto rounded-xl border border-[#DCE3EE]">
            <table className="w-full min-w-[640px] border-collapse bg-white text-left text-sm">
              <thead>
                <tr className="border-b border-[#DCE3EE] bg-[#F7F9FC] text-xs font-semibold text-[#4C5A72]">
                  <th className="px-5 py-3.5">Subject</th>
                  <th className="px-5 py-3.5">Group</th>
                  <th className="px-5 py-3.5">Focus Summary</th>
                  <th className="px-5 py-3.5">Digital Classroom Support</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFF3F9]">
                {stream.subjects.map((subject) => (
                  <tr key={subject.name} className="hover:bg-[#F7F9FC]">
                    <td className="px-5 py-4 font-display font-semibold text-[#172033]">
                      {subject.name}
                    </td>
                    <td className="px-5 py-4 text-xs font-medium text-[#2459A6] whitespace-nowrap">
                      {subject.category}
                    </td>
                    <td className="px-5 py-4 text-[#4C5A72]">{subject.summary}</td>
                    <td className="px-5 py-4 text-[#4C5A72]">{subject.digitalFocus}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading kicker="Teaching Approach" title="How subjects are taught." />
            <div className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2">
              {stream.methodology.map((item) => (
                <div key={item.index} className="border-t border-[#DCE3EE] pt-4">
                  <p className="font-mono text-xs font-medium text-[#2459A6] tabular-nums">
                    {item.index}.
                  </p>
                  <h3 className="mt-1.5 font-display text-base font-bold text-[#172033]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#4C5A72]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-xl border border-[#DCE3EE] bg-white p-6 sm:p-7">
              <p className="text-xs font-semibold text-[#2459A6]">Academic Pathways</p>
              <h3 className="mt-1.5 font-display text-xl font-bold text-[#172033]">
                Higher study directions
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#36445C]">
                {stream.pathways.map((pathway) => (
                  <li key={pathway}>· {pathway}</li>
                ))}
              </ul>
              <a
                href="/admission"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/admission');
                }}
                className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-[#173B72] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#2459A6]"
              >
                Enquire for {stream.title}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <PlaceholderNotice
          className="mt-10"
          title="Curriculum Verification Notice"
          description="Subject listings above are general higher secondary stream guides. Official board codes, optional subjects, laboratory schedules, and fees should be confirmed directly with the branch office."
        />
      </section>
    </div>
  );
}
