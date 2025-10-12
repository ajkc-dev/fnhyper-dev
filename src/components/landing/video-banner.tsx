'use client';

import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function VideoBanner() {
  const bannerImage = PlaceHolderImages.find((img) => img.id === 'video-banner-bg');

  return (
    <section className="relative h-64 md:h-96 w-full overflow-hidden">
      {bannerImage ? (
        <Image
          src={bannerImage.imageUrl}
          alt={bannerImage.description}
          data-ai-hint={bannerImage.imageHint}
          fill
          className="object-cover"
          priority
        />
      ) : (
        <div className="w-full h-full bg-secondary" />
      )}
      <div className="absolute inset-0 bg-black/50" />
      <div className="relative h-full flex flex-col items-center justify-center text-center text-white p-4">
        <h2 className="text-3xl md:text-5xl font-bold font-headline">See FnHyper AI in Action</h2>
        <p className="mt-2 text-lg md:text-xl max-w-2xl">
          A quick overview of our powerful enterprise AI platform.
        </p>
      </div>
    </section>
  );
}
