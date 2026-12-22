import { useEffect, useState } from 'react';
import { Expand, X } from 'lucide-react';
import type { GalleryCategory, GalleryItem, RoutePath } from '../types/campus';
import { GALLERY_ITEMS } from '../data/campusData';
import { filterGalleryItems } from '../utils/validation';
import { PageHero } from '../components/ui/PageHero';
import { SmartImage } from '../components/ui/SmartImage';
import { PlaceholderNotice } from '../components/ui/PlaceholderNotice';

interface GalleryPageProps {
  onNavigate: (path: RoutePath) => void;
}

const FILTER_TABS: { key: GalleryCategory; label: string }[] = [
  { key: 'all', label: 'All Spaces' },
  { key: 'classrooms', label: 'Smart Classrooms' },
  { key: 'laboratories', label: 'Laboratories' },
  { key: 'library', label: 'Library & Study' },
  { key: 'campus', label: 'Campus View' },
];

export function GalleryPage({ onNavigate }: GalleryPageProps) {
  const [category, setCategory] = useState<GalleryCategory>('all');
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);

  const filteredItems = filterGalleryItems(GALLERY_ITEMS, category);

  useEffect(() => {
    function handleKey(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setActiveItem(null);
      }
    }
    if (activeItem) {
      document.addEventListener('keydown', handleKey);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [activeItem]);

  return (
    <div>
      <PageHero
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Gallery' }]}
        title="Campus Gallery Preview"
        description="Representative photography showcasing the smart classroom, laboratory, reading room, and campus vision for Saraswati Classes – Smart Digital Campus."
        onNavigate={onNavigate}
        primaryAction={{ label: 'Admission Enquiry', path: '/admission' }}
      />

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <PlaceholderNotice
          title="Representative Gallery Photography"
          description="Images shown here are illustrative architectural and classroom concept visuals representing the Smart Digital Campus design direction. Actual photographs of Belaganj, Khizersarai, and Chakand branches will replace these samples once photographed."
        />

        <div
          role="group"
          aria-label="Filter gallery by category"
          className="mt-8 flex flex-wrap items-center gap-1 rounded-lg bg-[#EFF3F9] p-1 w-fit"
        >
          {FILTER_TABS.map((tab) => {
            const active = category === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                aria-pressed={active}
                onClick={() => setCategory(tab.key)}
                className={`min-h-[40px] rounded-md px-3.5 py-2 text-xs font-semibold whitespace-nowrap ${
                  active
                    ? 'bg-white text-[#173B72] shadow-sm'
                    : 'text-[#4C5A72] hover:text-[#172033]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col overflow-hidden rounded-xl border border-[#DCE3EE] bg-white"
            >
              <button
                type="button"
                onClick={() => setActiveItem(item)}
                aria-label={`View larger preview: ${item.title}`}
                className="relative block w-full overflow-hidden text-left"
              >
                <SmartImage
                  src={item.imageSrc}
                  alt={item.imageAlt}
                  aspectClassName="aspect-[4/3]"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  fallbackLabel={item.title}
                />
                <span className="absolute right-3 bottom-3 inline-flex h-9 w-9 items-center justify-center rounded-md bg-[#173B72]/90 text-white opacity-90 group-hover:opacity-100">
                  <Expand className="h-4 w-4" aria-hidden="true" />
                </span>
              </button>
              <div className="flex flex-1 flex-col p-5">
                <p className="text-xs font-medium text-[#2459A6]">
                  {item.categoryLabel} · {item.locationLabel}
                </p>
                <h2 className="mt-1 font-display text-lg font-bold text-[#172033]">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#4C5A72]">{item.caption}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#172033]/85 p-4 backdrop-blur-sm"
          onClick={() => setActiveItem(null)}
        >
          <div
            className="w-full max-w-4xl overflow-hidden rounded-xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#DCE3EE] px-5 py-3.5">
              <div>
                <p className="text-xs font-semibold text-[#2459A6]">
                  {activeItem.categoryLabel} · {activeItem.locationLabel}
                </p>
                <h3
                  id="gallery-dialog-title"
                  className="font-display text-base font-bold text-[#172033]"
                >
                  {activeItem.title}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close preview"
                onClick={() => setActiveItem(null)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#DCE3EE] text-[#172033] hover:bg-[#EFF3F9]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <SmartImage
              src={activeItem.imageSrc}
              alt={activeItem.imageAlt}
              aspectClassName="aspect-[16/10]"
              className="h-full w-full object-cover"
              fallbackLabel={activeItem.title}
            />
            <p className="px-5 py-4 text-sm leading-relaxed text-[#4C5A72]">
              {activeItem.caption}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
