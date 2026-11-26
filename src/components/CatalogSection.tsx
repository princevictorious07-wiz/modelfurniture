import { useMemo, useState } from 'react';
import { Plus, Search } from 'lucide-react';
import {
  CATEGORIES,
  FURNITURE_ITEMS,
  formatNaira,
  type FurnitureCategory,
  type FurnitureItem,
} from '../data/catalog';
import { ProductImage } from './ProductImage';

interface CatalogSectionProps {
  onAddToCart: (item: FurnitureItem) => void;
  onSelectProduct: (item: FurnitureItem) => void;
}

export function CatalogSection({ onAddToCart, onSelectProduct }: CatalogSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<'all' | FurnitureCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return FURNITURE_ITEMS.filter((item) => {
      const matchesCategory =
        selectedCategory === 'all' || item.category === selectedCategory;
      const matchesQuery =
        query === '' ||
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.categoryLabel.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <section id="collection" className="mx-auto max-w-[1280px] px-6 py-16 lg:px-10 lg:py-20">
      {/* Section Header */}
      <div className="flex flex-col justify-between gap-6 border-b border-[#1A1816]/10 pb-8 lg:flex-row lg:items-end">
        <div>
          <p className="text-xs font-semibold tracking-[0.14em] text-[#8C4A27] uppercase">
            Curated Furniture Catalog
          </p>
          <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[#1A1816] sm:text-4xl [text-wrap:balance]">
            Signature Pieces for Every Room
          </h2>
        </div>

        {/* Search input */}
        <div className="flex items-center gap-4">
          <div className="relative w-full sm:w-72">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6B6258]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search sofa, oak, desk..."
              aria-label="Search furniture catalog"
              className="min-h-[42px] w-full rounded-md border border-[#1A1816]/15 bg-white py-2 pr-4 pl-10 text-sm text-[#1A1816] placeholder:text-[#786F65] focus:border-[#8C4A27] focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Interactive Category Filter Bar & Unboxed Count */}
      <div className="mt-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div
          role="tablist"
          aria-label="Filter furniture by room category"
          className="flex flex-wrap items-center gap-1.5 rounded-lg bg-[#F2EFE9] p-1"
        >
          {CATEGORIES.map((category) => {
            const isActive = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(category.id)}
                className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#8C4A27] ${
                  isActive
                    ? 'bg-white text-[#1A1816] shadow-xs'
                    : 'text-[#5C5349] hover:text-[#1A1816]'
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        <p className="text-sm text-[#5C5349] tabular-nums whitespace-nowrap shrink-0">
          Showing <span className="font-semibold text-[#1A1816]">{filteredItems.length}</span> of{' '}
          {FURNITURE_ITEMS.length} pieces
        </p>
      </div>

      {/* Product Grid */}
      {filteredItems.length === 0 ? (
        <div className="mt-12 rounded-lg border border-[#1A1816]/10 bg-[#F2EFE9]/60 px-6 py-14 text-center">
          <p className="text-base font-medium text-[#1A1816]">
            No pieces matched "{searchQuery}".
          </p>
          <p className="mt-1.5 text-sm text-[#5C5349]">
            Clear your search or switch back to all categories to browse our full catalog.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('all');
              setSearchQuery('');
            }}
            className="mt-5 inline-flex min-h-[40px] items-center rounded-md bg-[#1A1816] px-4 py-2 text-sm font-medium text-[#FAF9F6] transition-colors hover:bg-[#8C4A27]"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col overflow-hidden rounded-lg border border-[#1A1816]/10 bg-white transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_-10px_rgba(26,24,22,0.12)]"
            >
              {/* 4:3 Image Slot */}
              <button
                type="button"
                onClick={() => onSelectProduct(item)}
                aria-label={`View details for ${item.name}`}
                className="relative aspect-[4/3] w-full overflow-hidden bg-[#F2EFE9] text-left focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#8C4A27]"
              >
                <ProductImage
                  src={item.image}
                  alt={item.name}
                  illustrationVariant={item.illustrationVariant}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </button>

              {/* Card Content */}
              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-medium tracking-[0.1em] text-[#6B6258] uppercase">
                  {item.categoryLabel}
                </p>

                <h3 className="mt-1.5 text-lg leading-snug font-semibold text-[#1A1816]">
                  <button
                    type="button"
                    onClick={() => onSelectProduct(item)}
                    className="text-left transition-colors hover:text-[#8C4A27] focus-visible:outline-2 focus-visible:outline-[#8C4A27]"
                  >
                    {item.name}
                  </button>
                </h3>

                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#5C5349]">
                  {item.description}
                </p>

                <div className="mt-auto flex items-center justify-between gap-4 border-t border-[#1A1816]/8 pt-5 mt-5">
                  <span className="text-base font-semibold text-[#1A1816] tabular-nums">
                    {formatNaira(item.price)}
                  </span>

                  <button
                    type="button"
                    onClick={() => onAddToCart(item)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md bg-[#1A1816] px-4 py-2 text-xs font-semibold text-[#FAF9F6] transition-colors duration-150 hover:bg-[#8C4A27] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C4A27]"
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    Add to Cart
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
