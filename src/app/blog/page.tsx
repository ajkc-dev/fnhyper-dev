import Image from 'next/image';
import Link from 'next/link';
import { blogPosts, type BlogPost } from '@/app/data/blog-posts';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Header from '@/components/landing/header';
import Footer from '@/components/landing/footer';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';

function BlogCard({ post }: { post: BlogPost }) {
  const image = PlaceHolderImages.find((img) => img.id === post.imageId);
  return (
    <Card className="flex flex-col overflow-hidden group">
      {image && (
        <Link href={`/blog/${post.slug}`} className="overflow-hidden">
          <Image
            src={image.imageUrl}
            alt={image.description}
            data-ai-hint={image.imageHint}
            width={800}
            height={600}
            className="object-cover w-full aspect-[4/3] group-hover:scale-105 transition-transform duration-500"
          />
        </Link>
      )}
      <CardHeader>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <time dateTime={post.publishDate}>{format(new Date(post.publishDate), 'MMMM d, yyyy')}</time>
        </div>
        <CardTitle className="font-headline text-2xl">
          <Link href={`/blog/${post.slug}`}>{post.title}</Link>
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-1">
        <CardDescription>{post.excerpt}</CardDescription>
        <div className="mt-4">
          <p className="font-semibold">{post.author}</p>
          <p className="text-sm text-muted-foreground">{post.authorTitle}</p>
        </div>
      </CardContent>
    </Card>
  );
}

export default function BlogPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <Header />
      <main className="flex-1 py-16 md:py-24">
        <div className="container">
          <div className="text-center mb-16">
            <h1 className="font-headline text-4xl md:text-5xl font-bold">FnHyper AI Blog</h1>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              Insights on AI, cloud computing, and enterprise technology from our team of experts.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
