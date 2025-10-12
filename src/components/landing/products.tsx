import { products, type Product } from '@/app/data/products';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';

function ProductCard({ product }: { product: Product }) {
  const Icon = product.icon;
  return (
    <Card className="flex flex-col border-2 border-transparent hover:border-primary hover:shadow-2xl transition-all duration-300 group">
      <CardHeader className="pb-4">
        <div className="flex items-center gap-4">
          <div className="bg-primary/10 p-3 rounded-lg group-hover:bg-primary transition-all duration-300">
            <Icon className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-all duration-300" />
          </div>
          <CardTitle className="font-headline text-xl">{product.title}</CardTitle>
        </div>
        <CardDescription className="pt-4 min-h-[40px]">{product.description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-1">
        <ul className="space-y-3">
          {product.features.map((feature) => (
            <li key={feature} className="flex items-start gap-3">
              <Check className="w-4 h-4 text-accent mt-1 shrink-0" />
              <span className="text-muted-foreground">{feature}</span>
            </li>
          ))}
        </ul>
      </CardContent>
      <CardFooter className="flex-col items-start pt-6 mt-4 border-t bg-muted/50">
        <div className="flex items-baseline">
          <p className="text-3xl font-bold">{product.price}</p>
          <p className="text-muted-foreground ml-1">{product.priceDetail}</p>
        </div>
        <Button variant="outline" className="w-full mt-4">Get Started</Button>
      </CardFooter>
    </Card>
  );
}

export default function Products() {
  return (
    <section id="products" className="py-20 md:py-28 bg-secondary/50">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="font-headline text-3xl md:text-4xl font-bold">Our Top Products</h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover our suite of AI-driven cloud services designed for enterprise-level challenges.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <ProductCard key={product.title} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
