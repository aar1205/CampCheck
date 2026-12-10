import Hero from '@/components/Hero';
import GuideList from '@/components/GuideList';
import CategoryCarousel from '@/components/CategoryCarousel';
import AnimatedArchiveCard from '@/components/AnimatedArchiveCard';
import type { Metadata } from 'next';
import { getPostSummaries } from '@/lib/posts';
import { getAllCategories } from '@/lib/categories';
import { categoryGuides, resolveGuideLinks } from '@/lib/category-guides';
import Link from 'next/link';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

export default async function Home() {
  const allPosts = await getPostSummaries();
  const categories = getAllCategories();
  const postCounts = allPosts.reduce<Record<string, number>>((counts, post) => {
    counts[post.category] = (counts[post.category] ?? 0) + 1;
    return counts;
  }, {});

  const starterGuide = categoryGuides['camping-grundlagen'];
  const starterLinks = resolveGuideLinks(starterGuide.guides, allPosts);

  return (
    <>
      <Hero
        title="Camping-Tipps und Packlisten"
        subtitle="Plane deinen Campingurlaub mit Checklisten zum Abhaken und Ratgebern zu Zelten, Ausrüstung und Camping mit Kindern."
        ctaText="Camping-Packlisten öffnen"
        ctaLink="/checklisten/"
        fullHeight={false}
      />

      <section className="bg-white py-10 md:py-14" aria-labelledby="startplan">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 id="startplan" className="mb-5 text-3xl font-bold tracking-tight text-forest-deep sm:text-4xl">
            {starterGuide.guideHeading}
          </h2>
          <GuideList guides={starterLinks} />
          <Link
            href="/kategorien/camping-grundlagen/"
            className="mt-5 inline-block font-semibold text-forest underline underline-offset-4 hover:text-forest-deep"
          >
            Alle Tipps für Camping-Anfänger
          </Link>
        </div>
      </section>

      {/* Categories Section - 3D Carousel */}
      <section className="py-16 md:py-24 bg-[var(--color-beige)] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
              Entdecke <span className="text-[var(--color-pine)]">Themen</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Swipe durch unsere Kategorien und finde genau das, was dich interessiert
            </p>
          </div>

          {/* 3D Carousel */}
          <CategoryCarousel categories={categories} postCounts={postCounts} />

          {/* Link to all categories */}
          <div className="text-center mt-8">
            <Link 
              href="/kategorien"
              className="inline-flex items-center gap-2 text-[var(--color-pine)] font-semibold hover:underline"
            >
              <span>Alle Kategorien im Überblick</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Animated Archive Teaser Section */}
      <section className="py-24 bg-gradient-to-br from-slate-50 via-white to-emerald-50/30 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedArchiveCard postCount={allPosts.length} />
        </div>
      </section>

      {/* Checklisten Teaser Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-[var(--color-pine)] to-[var(--color-forest)] rounded-2xl shadow-2xl overflow-hidden">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              {/* Text Content */}
              <div className="p-8 md:p-12">
                <div className="inline-block bg-white/20 rounded-full px-4 py-2 mb-6">
                  <span className="text-white text-sm font-semibold">
                    ✓ Kostenlose Checklisten
                  </span>
                </div>

                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                  Nie wieder etwas vergessen!
                </h2>

                <p className="text-lg text-white/90 mb-6">
                  Unsere praktischen Camping-Checklisten helfen dir, perfekt
                  vorbereitet in dein Abenteuer zu starten. Von der Basis-Ausrüstung
                  bis zur Luxus-Ausstattung - wir haben alles für dich zusammengestellt.
                </p>

                <ul className="space-y-3 mb-8">
                  <li className="flex items-center gap-3 text-white">
                    <svg className="w-6 h-6 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Camping-Packliste für Einsteiger</span>
                  </li>
                  <li className="flex items-center gap-3 text-white">
                    <svg className="w-6 h-6 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Checkliste fürs Wildcamping</span>
                  </li>
                  <li className="flex items-center gap-3 text-white">
                    <svg className="w-6 h-6 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Checkliste fürs Camping mit Kindern</span>
                  </li>
                  <li className="flex items-center gap-3 text-white">
                    <svg className="w-6 h-6 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Checkliste fürs Wintercamping</span>
                  </li>
                </ul>

                <Link
                  href="/checklisten"
                  className="inline-block px-8 py-4 bg-white text-[var(--color-forest)] font-semibold text-lg rounded-lg shadow-lg transition-all duration-300 hover:shadow-xl hover:scale-105"
                >
                  Zu den Checklisten
                </Link>
              </div>

              {/* Image/Visual Content */}
              <div className="hidden md:block relative h-full min-h-[400px]">
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{
                    backgroundImage: 'url(https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?w=800&auto=format&fit=crop)',
                    backgroundPosition: 'center'
                  }}
                >
                  <div className="absolute inset-0 bg-gradient-to-l from-transparent to-[var(--color-forest)]/30"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
