import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { HERO_IMAGE_PATH } from '../data/catalog';

const SHOWROOM_PILLARS = [
  {
    label: 'Timber & Craft',
    detail: 'Solid Nigerian Mahogany & Teak',
  },
  {
    label: 'Curated Catalog',
    detail: '15 Signature Home & Office Pieces',
  },
  {
    label: 'Nationwide Dispatch',
    detail: 'Flat ₦15,000 Insured Delivery',
  },
  {
    label: 'Direct Concierge',
    detail: 'Showroom Visits & WhatsApp Orders',
  },
];

export function Hero() {
  const [heroImgError, setHeroImgError] = useState(false);

  return (
    <section id="top" className="border-b border-[#1A1816]/10 bg-[#FAF9F6]">
      <div className="mx-auto max-w-[1280px] px-6 py-10 lg:px-10 lg:py-14">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left editorial column */}
          <div className="flex flex-col justify-between lg:col-span-5 lg:py-4">
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] text-[#8C4A27] uppercase">
                Prince Globe Furniture Showroom
              </p>
              <h1 className="font-display mt-4 text-[clamp(2.5rem,4.2vw,3.85rem)] leading-[1.06] font-semibold tracking-tight text-[#1A1816] [text-wrap:balance]">
                Architectural furniture built for enduring Nigerian homes.
              </h1>
              <p className="mt-5 max-w-[52ch] text-base leading-relaxed text-[#4A443E]">
                Handcrafted mahogany suites, tailored velvet upholstery, and solid teak storage designed with quiet proportion and delivered nationwide from our Lagos showroom.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-5 pt-2">
              <a
                href="#collection"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#8C4A27] px-6 py-3 text-sm font-semibold text-[#FAF9F6] transition-colors duration-150 hover:bg-[#70391C] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C4A27]"
              >
                Explore Collection
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#consultation"
                className="inline-flex min-h-[44px] items-center px-2 py-2 text-sm font-medium text-[#1A1816] underline decoration-[#1A1816]/30 underline-offset-4 transition-colors duration-150 hover:text-[#8C4A27] hover:decoration-[#8C4A27] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C4A27]"
              >
                Book Showroom Consultation
              </a>
            </div>
          </div>

          {/* Right hero photography */}
          <div className="lg:col-span-7">
            <div className="aspect-[16/10] w-full overflow-hidden rounded-lg border border-[#1A1816]/10 bg-[#EAE4DA] lg:h-full lg:min-h-[440px]">
              {!heroImgError ? (
                <img
                  src={HERO_IMAGE_PATH}
                  alt="Prince Globe Furniture sunlit showroom featuring velvet seating and a solid mahogany coffee table"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#EFEAE1] to-[#DFD5C5] p-8 text-center">
                  <p className="font-display text-3xl font-medium text-[#1A1816]">
                    Prince Globe Showroom
                  </p>
                  <p className="mt-2 text-sm text-[#5C5349]">
                    Solid Mahogany · Velvet Upholstery · Architectural Timber
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Full-width 4-column assurance strip */}
        <div
          id="showroom"
          className="mt-10 grid grid-cols-1 gap-6 border-t border-[#1A1816]/10 pt-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8"
        >
          {SHOWROOM_PILLARS.map((item) => (
            <div key={item.label}>
              <p className="text-xs font-semibold tracking-[0.12em] text-[#6B6258] uppercase">
                {item.label}
              </p>
              <p className="mt-1.5 text-sm font-medium text-[#1A1816]">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
