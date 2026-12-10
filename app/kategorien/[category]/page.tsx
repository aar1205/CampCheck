import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Breadcrumbs from '@/components/Breadcrumbs';
import { getAllCategories, getCategoryBySlug } from '@/lib/categories';
import { categoryGuides } from '@/lib/category-guides';
import { getPostSummaries } from '@/lib/posts';
import { pageUrl } from '@/lib/site';

interface Props {
  params: Promise<{ category: string }>;
}

function getCategoryGuide(slug: string) {
  const category = getCategoryBySlug(slug);
  if (!category) notFound();

  const guide = categoryGuides[category.slug];
  if (!guide) throw new Error('Missing category guide: ' + category.slug);

  return { category, guide };
}

export function generateStaticParams() {
  return getAllCategories().map(({ slug }) => ({ category: slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category: slug } = await params;
  const { category, guide } = getCategoryGuide(slug);
  const { title, description } = guide;
  const url = pageUrl('/kategorien/' + category.slug + '/');

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: 'website', locale: 'de_DE', siteName: 'CampCheck' },
    twitter: { title, description, card: 'summary' },
  };
}

export default async function CategoryPage({ params }: Props) {
  const { category: slug } = await params;
  const { category, guide } = getCategoryGuide(slug);
  const posts = await getPostSummaries();
  const postsBySlug = new Map(posts.map(post => [post.slug, post]));
  const featuredSlugs = new Set<string>();

  const guides = guide.guides.map(item => {
    if ('href' in item) return item;

    const post = postsBySlug.get(item.slug);
    if (!post) throw new Error('Missing article "' + item.slug + '" on category page "' + slug + '"');

    featuredSlugs.add(post.slug);
    return {
      topic: item.topic,
      href: '/kategorien/' + post.category + '/' + post.slug + '/',
      title: post.title,
      description: item.description ?? post.excerpt,
    };
  });

  const otherPosts = posts.filter(post => post.category === slug && !featuredSlugs.has(post.slug));
  const { advice, comparison, cta } = guide;

  return (
    <div className="bg-white pt-20 pb-16 sm:pt-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[
          { name: 'Startseite', href: '/' },
          { name: 'Kategorien', href: '/kategorien/' },
          { name: category.name },
        ]} />

        <header className="max-w-3xl pt-4 pb-6 sm:pt-8 sm:pb-10">
          <h1 className="text-3xl font-extrabold tracking-tight text-forest-deep sm:text-5xl">
            {guide.heading}
          </h1>
          <p className="mt-3 leading-relaxed text-gray-700 sm:mt-4 sm:text-lg">{guide.intro}</p>
          {cta && (
            <Link
              href={cta.href}
              className="mt-4 inline-block rounded-lg bg-forest px-4 py-3 text-sm font-semibold text-white hover:bg-forest-deep sm:mt-5 sm:px-5 sm:text-base"
            >
              {cta.title}
            </Link>
          )}
        </header>

        <section aria-labelledby="ratgeber">
          <h2 id="ratgeber" className="mb-4 text-2xl font-bold text-forest-deep sm:text-3xl">
            {guide.guideHeading}
          </h2>
          <ul className="space-y-3">
            {guides.map(item => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="group grid gap-2 rounded-xl border border-forest/15 p-4 transition hover:border-pine/50 hover:bg-beige/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-4 sm:p-5"
                >
                  <span className="text-sm font-semibold text-forest">{item.topic}</span>
                  <div>
                    <h3 className="text-lg font-bold text-forest-deep group-hover:underline">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-gray-700">{item.description}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {comparison && (
          <section aria-labelledby="vergleich" className="mt-10">
            <h2 id="vergleich" className="mb-4 text-2xl font-bold text-forest-deep sm:text-3xl">
              {comparison.heading}
            </h2>
            <div className="overflow-x-auto rounded-xl border border-forest/15">
              <table className="w-full table-fixed text-left text-sm leading-relaxed break-words sm:text-base">
                <caption className="sr-only">{comparison.heading}</caption>
                <thead className="bg-beige/70 text-forest-deep">
                  <tr>
                    {comparison.columns.map(column => (
                      <th key={column} scope="col" className="px-2.5 py-3 first:w-[28%] sm:px-4">
                        {column}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-forest/10">
                  {comparison.rows.map(([label, use, detail]) => (
                    <tr key={label} className="align-top text-gray-700">
                      <th scope="row" className="px-2.5 py-3 font-semibold text-forest-deep sm:px-4">{label}</th>
                      <td className="px-2.5 py-3 sm:px-4">{use}</td>
                      <td className="px-2.5 py-3 sm:px-4">{detail}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        <section aria-labelledby="praxis" className="mt-10 rounded-xl bg-beige/60 p-5 sm:p-7">
          <h2 id="praxis" className="text-xl font-bold text-forest-deep sm:text-2xl">
            {advice.heading}
          </h2>
          {advice.intro && (
            <p className="mt-3 max-w-3xl leading-relaxed text-gray-700">{advice.intro}</p>
          )}
          {advice.items && (
            <ul className="mt-3 max-w-3xl list-disc space-y-2 pl-5 leading-relaxed text-gray-700">
              {advice.items.map(item => (
                <li key={item.label}>
                  <strong className="text-forest-deep">{item.label}.</strong> {item.text}
                </li>
              ))}
            </ul>
          )}
        </section>

        {otherPosts.length > 0 && (
          <section aria-labelledby="weitere-artikel" className="mt-10">
            <h2 id="weitere-artikel" className="mb-4 text-2xl font-bold text-forest-deep">
              Weitere Artikel zum Thema
            </h2>
            <ul className="grid gap-3 sm:grid-cols-2">
              {otherPosts.map(post => (
                <li key={post.slug}>
                  <Link
                    href={'/kategorien/' + post.category + '/' + post.slug + '/'}
                    className="block h-full rounded-lg border border-forest/15 p-4 font-semibold text-forest-deep hover:underline"
                  >
                    {post.title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section aria-labelledby="verwandte-themen" className="mt-10 border-t border-forest/15 pt-6">
          <h2 id="verwandte-themen" className="text-xl font-bold text-forest-deep">
            Das passt dazu
          </h2>
          <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-3">
            {guide.related.map(item => (
              <li key={item.href}>
                <Link href={item.href} className="text-forest underline underline-offset-4 hover:text-forest-deep">
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
