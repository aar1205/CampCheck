import type { MetadataRoute } from 'next';
import { getAllPosts } from '@/lib/posts';
import { getAllCategories } from '@/lib/categories';
import { pageUrl } from '@/lib/site';
import { hasContact, hasOperatorDetails, hasPrivacyNotice } from '@/lib/site-details';

export const dynamic = 'force-static';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pagePaths = [
    '/',
    '/archiv/',
    '/kategorien/',
    '/checklisten/',
    '/ueber-uns/',
    ...(hasContact ? ['/kontakt/'] : []),
    ...(hasPrivacyNotice ? ['/datenschutz/'] : []),
    ...(hasOperatorDetails ? ['/impressum/'] : []),
  ];
  const categories = getAllCategories();
  const posts = await getAllPosts();

  return [
    ...pagePaths.map(path => ({ url: pageUrl(path) })),
    ...categories.map(({ slug }) => ({ url: pageUrl(`/kategorien/${slug}/`) })),
    ...posts.map(post => ({
      url: pageUrl(`/kategorien/${post.category}/${post.slug}/`),
      lastModified: post.updatedAt || post.publishedAt,
    })),
  ];
}
