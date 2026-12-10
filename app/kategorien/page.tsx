import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import CategoryIcon from '@/components/CategoryIcon';
import { getAllCategories } from '@/lib/categories';

const title = 'Camping-Ratgeber nach Thema';
const description = 'Finde Camping-Ratgeber zu Packlisten, Zelten, Ausrüstung, Kochen, Familie, Campingplätzen und weiteren Themen.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/kategorien/' },
  openGraph: { title, description, url: '/kategorien/', type: 'website' },
};

export default function KategorienPage() {
  const categories = getAllCategories();

  return (
    <div className="bg-white pt-20 pb-16 sm:pt-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ name: 'Startseite', href: '/' }, { name: 'Kategorien' }]} />
        <header className="max-w-3xl pt-4 pb-6 sm:pt-8 sm:pb-10">
          <h1 className="text-3xl font-extrabold tracking-tight text-forest-deep sm:text-5xl">
            Camping-Ratgeber nach Thema
          </h1>
          <p className="mt-3 leading-relaxed text-gray-700 sm:mt-4 sm:text-lg">
            Plane deine erste Zeltnacht, stell die Ausrüstung zusammen oder finde Ideen für den nächsten Campingurlaub.
          </p>
        </header>
        <ul className="grid gap-3 sm:grid-cols-2 sm:gap-4">
          {categories.map(category => (
            <li key={category.slug}>
              <Link
                href={'/kategorien/' + category.slug + '/'}
                className="group flex h-full gap-4 rounded-xl border border-forest/15 p-4 transition hover:border-pine/50 hover:bg-beige/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine sm:p-5"
              >
                <span className="mt-1 shrink-0 text-forest" aria-hidden="true">
                  <CategoryIcon name={category.icon} size={24} />
                </span>
                <div>
                  <h2 className="text-lg font-bold text-forest-deep group-hover:underline">{category.name}</h2>
                  <p className="mt-1 text-sm leading-relaxed text-gray-700">{category.description}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
