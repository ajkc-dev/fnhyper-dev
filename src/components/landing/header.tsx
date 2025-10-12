import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Bot } from 'lucide-react';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg mr-6">
          <Bot className="h-6 w-6 text-primary" />
          <span className="font-headline tracking-tight">FnHyper</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          <Link href="/#products" className="text-muted-foreground transition-colors hover:text-foreground">
            Products
          </Link>
          <Link href="/#testimonials" className="text-muted-foreground transition-colors hover:text-foreground">
            Customers
          </Link>
          <Link href="/blog" className="text-muted-foreground transition-colors hover:text-foreground">
            Blog
          </Link>
        </nav>
        <div className="ml-auto">
          <Button asChild>
            <Link href="#consultation">Request a Consultation</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
