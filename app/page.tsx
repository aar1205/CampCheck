import type { Metadata } from 'next';
import Link from 'next/link';
import AnimatedArchiveCard from '@/components/AnimatedArchiveCard';
import CategoryCarousel from '@/components/CategoryCarousel';
import Hero from '@/components/Hero';
import StarterGuides from '@/components/StarterGuides';
import { getAllCategories } from '@/lib/categories';
import { getPostSummaries } from '@/lib/posts';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

export default async function Home() {
  const posts = await getPostSummaries();
  const categories = getAllCategories();
  const postCounts = posts.reduce<Record<string, number>>((counts, post) => {
    counts[post.category] = (counts[post.category] ?? 0) + 1;
    return counts;
  }, {});

  return (
    <>
      <Hero
        title="Camping für Anfänger"
        subtitle="Plane deine erste Zeltnacht: mit Packlisten zum Abhaken und Ratgebern zu Zelt, Schlafplatz und Kochen."
        ctaText="Camping-Packlisten öffnen"
        ctaLink="/checklisten/"
        secondaryCta={{ label: 'Erste Tour planen', href: '/kategorien/camping-grundlagen/' }}
        fullHeight={false}
      />

      <section className="bg-white py-12 md:py-16" aria-labelledby="startplan">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start lg:px-8">
          <div>
            <h2 id="startplan" className="mb-5 text-3xl font-bold tracking-tight text-forest-deep sm:text-4xl">
              Fünf Ratgeber für deine erste Tour
            </h2>
            <StarterGuides posts={posts} />
          </div>

          <aside className="rounded-xl bg-beige p-6" aria-labelledby="packlisten-start">
            <h2 id="packlisten-start" className="text-2xl font-bold text-forest-deep">
              Was kommt mit?
            </h2>
            <p className="mt-3 leading-relaxed text-gray-700">
              Vier kostenlose Packlisten zum Abhaken oder Ausdrucken.
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-forest-deep">
              <li>Allgemeine Camping-Packliste</li>
              <li>Camping mit Kindern</li>
              <li>Wildcamping</li>
              <li>Wintercamping</li>
            </ul>
            <Link
              href="/checklisten/"
              className="mt-6 inline-block rounded-lg bg-forest px-5 py-3 font-semibold text-white hover:bg-forest-deep"
            >
              Packliste auswählen
            </Link>
          </aside>
        </div>
      </section>

      <section className="overflow-hidden bg-beige py-12 md:py-16" aria-labelledby="weitere-themen">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 id="weitere-themen" className="mb-8 text-center text-3xl font-bold text-forest-deep sm:text-4xl">
            Weitere Camping-Themen
          </h2>

          <CategoryCarousel categories={categories} postCounts={postCounts} />

          <div className="mt-8 text-center">
            <Link href="/kategorien/" className="font-semibold text-forest underline hover:text-pine">
              Alle Kategorien im Überblick
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedArchiveCard postCount={posts.length} />
        </div>
      </section>
    </>
  );
}
