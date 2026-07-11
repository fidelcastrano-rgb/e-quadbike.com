'use client';

import { useState } from 'react';
import Image from 'next/image';

interface ProductImageGalleryProps {
  title: string;
  images: string[];
}

export function ProductImageGallery({ title, images }: ProductImageGalleryProps) {
  const [activeImage, setActiveImage] = useState(images[0] || '');

  if (!images || images.length === 0) {
    return (
      <div className="relative aspect-[4/3] w-full bg-[#0d0d0d] rounded-xl overflow-hidden">
        <div className="flex items-center justify-center h-full text-gray-500">No Image</div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {/* Main Image */}
      <div className="relative aspect-[4/3] w-full bg-[#0d0d0d] rounded-xl overflow-hidden border border-white/10 group">
        <Image
          src={activeImage}
          alt={title}
          fill
          className="object-cover filter brightness-95 group-hover:scale-[1.02] transition-transform duration-500"
          priority
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="flex flex-wrap gap-2.5 sm:gap-3" role="group" aria-label="Product images selection">
          {images.map((img, idx) => (
            <button
              key={idx}
              onClick={() => setActiveImage(img)}
              className={`relative w-16 h-16 sm:w-20 sm:h-20 rounded-lg overflow-hidden border bg-[#0d0d0d] transition-all cursor-pointer ${
                activeImage === img ? 'border-blue-500 scale-95 ring-2 ring-blue-500/30' : 'border-white/10 hover:border-white/30'
              }`}
              aria-label={`View image ${idx + 1}`}
            >
              <Image
                src={img}
                alt={`${title} Thumbnail ${idx + 1}`}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 80px, 100px"
                referrerPolicy="no-referrer"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
