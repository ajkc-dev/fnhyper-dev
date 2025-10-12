'use client';

import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { testimonials, type Testimonial } from '@/app/data/testimonials';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Autoplay from "embla-carousel-autoplay"

function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  const logo = PlaceHolderImages.find((img) => img.id === testimonial.logoId);

  return (
    <Card className="h-full bg-secondary/50 border-0">
      <CardContent className="p-8 flex flex-col justify-between h-full">
        <blockquote className="text-lg text-foreground mb-6 leading-relaxed">
          “{testimonial.quote}”
        </blockquote>
        <div className="flex items-center gap-4 mt-auto">
          {logo && (
            <div className="w-[120px] h-[40px] flex items-center">
              <Image
                src={logo.imageUrl}
                alt={logo.description}
                data-ai-hint={logo.imageHint}
                width={120}
                height={40}
                className="object-contain grayscale opacity-60"
              />
            </div>
          )}
          <div className="border-l pl-4">
            <p className="font-semibold text-primary">{testimonial.author}</p>
            <p className="text-sm text-muted-foreground">{testimonial.title}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 md:py-28 bg-background">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="font-headline text-3xl md:text-4xl font-bold">Trusted by Industry Leaders</h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            See how enterprise businesses are leveraging FnHyper AI to innovate and grow.
          </p>
        </div>
        <Carousel
          plugins={[Autoplay({ delay: 5000, stopOnInteraction: true })]}
          opts={{
            align: 'start',
            loop: true,
          }}
          className="w-full max-w-6xl mx-auto"
        >
          <CarouselContent className="-ml-4">
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index} className="pl-4 md:basis-1/2">
                <div className="h-full">
                  <TestimonialCard testimonial={testimonial} />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="hidden md:block">
            <CarouselPrevious />
            <CarouselNext />
          </div>
        </Carousel>
      </div>
    </section>
  );
}
