import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getAllPosts, getPostBySlug } from '@/lib/posts';
import ArticleRedirect from './ArticleRedirect';

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) notFound();

  return {
    title: post.title,
    alternates: { canonical: '/kategorien/' + post.category + '/' + post.slug + '/' },
  };
}

export default async function BlogRedirect({ params }: Props) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  
  if (!post) {
    return notFound();
  }
  
  const targetUrl = `/kategorien/${post.category}/${slug}/`;
  return <ArticleRedirect to={targetUrl} />;
}
