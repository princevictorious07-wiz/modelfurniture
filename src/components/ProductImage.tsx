import { useState } from 'react';
import type { IllustrationVariant } from '../data/catalog';
import { FurnitureIllustration } from './FurnitureIllustration';

interface ProductImageProps {
  src: string | null;
  alt: string;
  illustrationVariant: IllustrationVariant;
  className?: string;
}

export function ProductImage({
  src,
  alt,
  illustrationVariant,
  className = 'h-full w-full object-cover',
}: ProductImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return <FurnitureIllustration variant={illustrationVariant} title={alt} />;
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
      loading="lazy"
    />
  );
}
