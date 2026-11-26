import { useEffect, useState } from 'react';
import { Minus, Plus, X } from 'lucide-react';
import { formatNaira, type FurnitureItem } from '../data/catalog';
import { ProductImage } from './ProductImage';

interface ProductModalProps {
  item: FurnitureItem | null;
  onClose: () => void;
  onAddToCart: (item: FurnitureItem, quantity: number) => void;
}

export function ProductModal({ item, onClose, onAddToCart }: ProductModalProps) {
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setQuantity(1);
  }, [item]);

  useEffect(() => {
    if (!item) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="relative grid w-full max-w-3xl grid-cols-1 overflow-hidden rounded-xl border border-[#1A1816]/10 bg-[#FAF9F6] shadow-2xl md:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-3 right-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#1A1816] shadow-sm transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-[#8C4A27]"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="aspect-[4/3] w-full bg-[#F2EFE9] md:col-span-6 md:aspect-auto md:h-full">
          <ProductImage
            src={item.image}
            alt={item.name}
            illustrationVariant={item.illustrationVariant}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-6">
          <div>
            <p className="text-xs font-semibold tracking-[0.12em] text-[#8C4A27] uppercase">
              {item.categoryLabel}
            </p>
            <h2
              id="product-modal-title"
              className="font-display mt-2 text-2xl font-semibold leading-tight text-[#1A1816] sm:text-3xl"
            >
              {item.name}
            </h2>
            <p className="mt-3 text-xl font-semibold text-[#1A1816] tabular-nums">
              {formatNaira(item.price)}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#4A443E]">
              {item.description}
            </p>

            <dl className="mt-6 space-y-3 border-t border-[#1A1816]/10 pt-5 text-sm">
              <div>
                <dt className="text-xs font-semibold tracking-wider text-[#6B6258] uppercase">
                  Dimensions
                </dt>
                <dd className="mt-0.5 text-[#1A1816]">{item.dimensions}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold tracking-wider text-[#6B6258] uppercase">
                  Materials & Finish
                </dt>
                <dd className="mt-0.5 text-[#1A1816]">{item.material}</dd>
              </div>
            </dl>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[#1A1816]/10 pt-5">
            <div className="inline-flex items-center rounded-md border border-[#1A1816]/15 bg-white">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="inline-flex h-10 w-10 items-center justify-center text-[#1A1816] transition-colors hover:bg-[#F2EFE9]"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-8 text-center text-sm font-semibold tabular-nums">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Increase quantity"
                className="inline-flex h-10 w-10 items-center justify-center text-[#1A1816] transition-colors hover:bg-[#F2EFE9]"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                onAddToCart(item, quantity);
                onClose();
              }}
              className="min-h-[42px] flex-1 rounded-md bg-[#8C4A27] px-5 py-2.5 text-sm font-semibold text-[#FAF9F6] transition-colors duration-150 hover:bg-[#70391C] whitespace-nowrap"
            >
              Add to Cart · {formatNaira(item.price * quantity)}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
