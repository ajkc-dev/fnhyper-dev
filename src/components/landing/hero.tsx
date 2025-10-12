'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { fetchHeadline } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  const [headline, setHeadline] = useState('');
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    async function getHeadline() {
      setLoading(true);
      const result = await fetchHeadline();
      if (result.error) {
        toast({
          variant: 'destructive',
          title: 'AI Error',
          description: result.error,
        });
        setHeadline('Unlock Enterprise AI at Scale');
      } else if (result.headline) {
        setHeadline(result.headline);
      }
      setLoading(false);
    }
    getHeadline();
  }, [toast]);

  return (
    <section id="consultation" className="relative bg-background py-20 md:py-32">
      <div className="container text-center">
        <div className="max-w-4xl mx-auto">
          {loading ? (
            <div className="flex flex-col items-center gap-4">
              <Skeleton className="h-16 w-full" />
              <Skeleton className="h-16 w-4/5" />
            </div>
          ) : (
            <h1 className="font-headline text-4xl md:text-6xl font-bold text-foreground leading-tight tracking-tighter">
              {headline}
            </h1>
          )}
          <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            FnHyper AI provides enterprise-grade AI cloud services to accelerate your digital transformation. Unlock powerful insights and automate complex processes with our secure and scalable platform.
          </p>
          <div className="mt-8">
            <Button size="lg" className="font-semibold bg-accent text-accent-foreground hover:bg-accent/90 shadow-lg shadow-accent/20 transition-all hover:shadow-accent/30 hover:scale-105">
              Request a Consultation
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
