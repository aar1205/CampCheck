import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getPostBySlug, getAllPosts } from '@/lib/posts';
import { pageUrl, serializeJsonLd, siteUrl } from '@/lib/site';
import { getCategoryBySlug } from '@/lib/categories';
import Link from 'next/link';
import Image from 'next/image';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';
import rehypeSanitize, { defaultSchema } from 'rehype-sanitize';
import rehypeSlug from 'rehype-slug';
import Breadcrumbs from '@/components/Breadcrumbs';
import RelatedPosts from '@/components/RelatedPosts';
import PillarSidebar from '@/components/PillarSidebar';

const articleHtmlSchema = {
  ...defaultSchema,
  attributes: {
    ...defaultSchema.attributes,
    '*': [...(defaultSchema.attributes?.['*'] ?? []), 'className'],
    td: [...(defaultSchema.attributes?.td ?? []), 'colSpan'],
    th: [...(defaultSchema.attributes?.th ?? []), 'colSpan'],
  },
};

interface Props {
  params: Promise<{ category: string; slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category, slug } = await params;
  const post = await getPostBySlug(slug);
  
  if (!post || post.category !== category) {
    return { title: 'Artikel nicht gefunden' };
  }

  const title = post.metaTitle || post.title;
  const description = post.metaDescription || post.excerpt;
  const url = pageUrl('/kategorien/' + category + '/' + slug);

  return {
    title,
    description,
    authors: post.author ? [{ name: post.author.name }] : undefined,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      locale: 'de_DE',
      siteName: 'CampCheck',
      type: 'article',
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      authors: post.author ? [post.author.name] : undefined,
      images: post.image ? [{ url: post.image, alt: post.imageAlt ?? post.title }] : undefined,
    },
    twitter: {
      card: post.image ? 'summary_large_image' : 'summary',
      title,
      description,
      images: post.image ? [post.image] : undefined,
    },
  };
}

export async function generateStaticParams() {
  const allPosts = await getAllPosts();
  return allPosts.map((post) => ({
    category: post.category,
    slug: post.slug,
  }));
}

export default async function ArticlePage({ params }: Props) {
  const { category, slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post || post.category !== category) {
    notFound();
  }

  const categoryData = getCategoryBySlug(post.category);
  const url = pageUrl('/kategorien/' + category + '/' + slug);
  const articleData = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    mainEntityOfPage: url,
    headline: post.title,
    description: post.metaDescription || post.excerpt,
    inLanguage: 'de',
    image: post.image ? new URL(post.image, siteUrl).href : undefined,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    author: post.author ? {
      '@type': post.author.type ?? 'Person',
      name: post.author.name,
    } : undefined,
    publisher: { '@type': 'Organization', name: 'CampCheck', url: pageUrl('/') },
  };

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString('de-DE', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
      timeZone: 'Europe/Berlin',
    });
  };

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="flex-1 min-w-0 max-w-4xl">
        {/* Breadcrumbs */}
        <Breadcrumbs
          items={[
            { name: 'Home', href: '/' },
            { name: categoryData?.name || 'Kategorie', href: `/kategorien/${post.category}` },
            { name: post.title },
          ]}
        />

        <article className="mt-8">
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: serializeJsonLd(articleData) }}
          />
          {/* Header */}
          <header className="mb-8">
            {categoryData && (
              <Link
                href={`/kategorien/${post.category}`}
                className="inline-block px-4 py-2 rounded-full text-sm font-semibold bg-[var(--color-pine)] text-white mb-4 hover:opacity-90 transition-opacity"
              >
                {categoryData.emoji} {categoryData.name}
              </Link>
            )}
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              {post.title}
            </h1>

            {/* Meta */}
            <div className="flex flex-wrap items-center gap-6 text-gray-600 mb-8">
              {post.author && (
                <div className="flex items-center gap-3">
                  {post.author.avatar ? (
                    <Image
                      src={post.author.avatar}
                      alt={post.author.name}
                      width={40}
                      height={40}
                      className="rounded-full object-cover"
                    />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-amber-400 flex items-center justify-center text-forest-deep font-bold">
                      {post.author.name.charAt(0)}
                    </div>
                  )}
                  <span className="font-semibold">{post.author.name}</span>
                </div>
              )}
              <time dateTime={post.publishedAt} className="editorial-number">
                {formatDate(post.publishedAt)}
              </time>
              {post.updatedAt && (
                <time dateTime={post.updatedAt} className="editorial-number">
                  Aktualisiert am {formatDate(post.updatedAt)}
                </time>
              )}
              <span className="flex items-center gap-1.5 editorial-number">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {post.readingTime} Min. Lesezeit
              </span>
            </div>

            {post.image && (
              <figure className="mb-8">
                <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden shadow-xl">
                  <Image
                    src={post.image}
                    alt={post.imageAlt ?? post.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 896px"
                    className="object-cover"
                    priority
                  />
                </div>
                {post.imageCaption && (
                  <figcaption className="mt-3 text-sm text-gray-600">{post.imageCaption}</figcaption>
                )}
              </figure>
            )}
          </header>

          {/* Content */}
          <div className="prose max-w-none text-gray-700 article-content">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              rehypePlugins={[
                rehypeRaw,
                [rehypeSanitize, articleHtmlSchema],
                [rehypeSlug, { prefix: 'campcheck-abschnitt-' }],
              ]}
              components={{
                h1: 'h2',
                table: ({ children, className }) => (
                  <div className="max-w-full overflow-x-auto">
                    <table className={className}>{children}</table>
                  </div>
                ),
              }}
            >
              {post.content}
            </ReactMarkdown>
          </div>

          {/* Tags */}
          {post.tags && post.tags.length > 0 && (
            <div className="mt-12 pt-8 border-t border-gray-200">
              <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">
                Schlagwörter
              </h3>
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-sm font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}
        </article>

        {/* Related Posts */}
        <RelatedPosts currentSlug={post.slug} limit={3} />
          </div>
          <PillarSidebar currentCategory={post.category} currentSlug={post.slug} />
        </div>
      </div>
    </div>
  );
}
