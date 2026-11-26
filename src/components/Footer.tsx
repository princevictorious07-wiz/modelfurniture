import { WHATSAPP_DISPLAY, WHATSAPP_E164 } from '../data/catalog';

export function Footer() {
  return (
    <footer className="border-t border-[#1A1816]/10 bg-[#FAF9F6]">
      <div className="mx-auto flex max-w-[1280px] flex-col justify-between gap-6 px-6 py-10 sm:flex-row sm:items-center lg:px-10">
        <div>
          <p className="font-display text-xl font-semibold text-[#1A1816]">
            Prince Globe Furniture
          </p>
          <p className="mt-1 text-xs text-[#5C5349]">
            Handcrafted mahogany, teak, and tailored upholstery · Lagos & Nationwide Delivery
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-sm text-[#4A443E]">
          <a href="#collection" className="hover:text-[#1A1816] hover:underline underline-offset-4">
            Collection
          </a>
          <a href="#consultation" className="hover:text-[#1A1816] hover:underline underline-offset-4">
            Consultation
          </a>
          <a href="#contact" className="hover:text-[#1A1816] hover:underline underline-offset-4">
            Contact
          </a>
          <a
            href={`https://wa.me/${WHATSAPP_E164}`}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-[#8C4A27] hover:underline underline-offset-4 tabular-nums"
          >
            WhatsApp: {WHATSAPP_DISPLAY}
          </a>
        </div>
      </div>
      <div className="border-t border-[#1A1816]/8 px-6 py-4 text-center text-xs text-[#6B6258] lg:px-10">
        © {new Date().getFullYear()} Prince Globe Furniture. All rights reserved.
      </div>
    </footer>
  );
}
