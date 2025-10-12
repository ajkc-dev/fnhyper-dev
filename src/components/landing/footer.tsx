import Link from 'next/link';
import { Bot } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-secondary border-t">
      <div className="container py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <Bot className="h-6 w-6 text-primary" />
            <span className="font-headline font-bold text-lg">FnHyper</span>
          </div>
          <nav className="flex gap-4 md:gap-6 text-sm text-muted-foreground">
            <Link href="/#products" className="hover:text-foreground transition-colors">Products</Link>
            <Link href="/#testimonials" className="hover:text-foreground transition-colors">Customers</Link>
            <Link href="/blog" className="hover:text-foreground transition-colors">Blog</Link>
            <Link href="#consultation" className="hover:text-foreground transition-colors">Contact</Link>
          </nav>
          <p className="text-sm text-muted-foreground">&copy; {new Date().getFullYear()} FnHyper. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
