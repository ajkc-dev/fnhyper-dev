import { notFound } from 'next/navigation';
import Image from 'next/image';
import { blogPosts } from '@/app/data/blog-posts';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Header from '@/components/landing/header';
import Footer from '@/components/landing/footer';
import { format } from 'date-fns';

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = blogPosts.find((p) => p.slug === params.slug);

  if (!post) {
    notFound();
  }

  const image = PlaceHolderImages.find((img) => img.id === post.imageId);

  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <Header />
      <main className="flex-1 py-16 md:py-24">
        <article className="container max-w-4xl">
          <header className="mb-12 text-center">
            <h1 className="font-headline text-4xl md:text-5xl font-bold mb-4">{post.title}</h1>
            <div className="text-muted-foreground text-lg">
              <span>By {post.author}</span>
              <span className="mx-2">·</span>
              <time dateTime={post.publishDate}>{format(new Date(post.publishDate), 'MMMM d, yyyy')}</time>
            </div>
          </header>

          {image && (
            <div className="mb-12 rounded-lg overflow-hidden">
              <Image
                src={image.imageUrl}
                alt={image.description}
                data-ai-hint={image.imageHint}
                width={1200}
                height={675}
                className="w-full object-cover"
              />
            </div>
          )}

          <div
            className="prose dark:prose-invert lg:prose-xl max-w-none mx-auto
              prose-headings:font-headline prose-headings:text-foreground
              prose-p:text-muted-foreground prose-a:text-primary hover:prose-a:text-primary/80
              prose-strong:text-foreground prose-ul:text-muted-foreground prose-ol:text-muted-foreground
              prose-li:marker:text-primary"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

        </article>
      </main>
      <Footer />
    </div>
  );
}
