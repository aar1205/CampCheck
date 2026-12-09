import { Metadata } from 'next';
import Breadcrumbs from '@/components/Breadcrumbs';
import Link from 'next/link';
import Image from 'next/image';

export const metadata: Metadata = {
  alternates: { canonical: '/ueber-uns/' },
  title: 'Über uns',
  description: 'Was du bei CampCheck findest: Packlisten, Camping-Ratgeber und Ideen zur Reiseplanung.',
  openGraph: {
    title: 'Über CampCheck',
    description: 'Was du bei CampCheck findest: Packlisten, Camping-Ratgeber und Ideen zur Reiseplanung.',
  },
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white pt-24">
      <div className="container mx-auto px-4 py-8 max-w-5xl">
        {/* Breadcrumbs */}
        <Breadcrumbs
          items={[
            { name: 'Home', href: '/' },
            { name: 'Über uns' }
          ]}
        />

        {/* Page Header */}
        <header className="mb-12 mt-6 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Über uns
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Bei CampCheck findest du Packlisten, Ratgeber und Anregungen für deinen
            nächsten Campingurlaub.
          </p>
        </header>

        {/* Hero Image */}
        <div className="mb-16 rounded-2xl overflow-hidden shadow-2xl">
          <div className="relative h-64 md:h-96 w-full">
            <Image
              src="https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=1200&auto=format&fit=crop"
              alt="Camping am See mit Lagerfeuer"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>

        {/* Mission Statement Section */}
        <section className="mb-16">
          <div className="bg-white rounded-xl shadow-lg p-8 md:p-12">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-[var(--color-pine)] rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h2 className="text-3xl font-bold text-gray-900">
                Unsere Mission
              </h2>
            </div>
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-700 leading-relaxed mb-4">
                Bei CampCheck glauben wir daran, dass die besten Momente im Leben draußen passieren –
                unter freiem Himmel, am knisternden Lagerfeuer, mit dem Duft von Kiefernnadeln in der Luft.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                Unsere Mission ist es, <strong>jedem den Zugang zur Natur zu erleichtern</strong> und
                die Faszination des Campings weiterzugeben. Egal ob du blutiger Anfänger bist oder
                erfahrener Outdoor-Veteran – wir möchten dich inspirieren, informieren und auf deinem
                Weg ins nächste Abenteuer begleiten.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Unsere Themen reichen von der ersten Packliste über die Wahl des Zelts
                bis zur Planung eines Campingurlaubs mit Kindern.
              </p>
            </div>
          </div>
        </section>

        {/* What Readers Can Expect */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Was du von uns erwarten kannst
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {/* Card 1 */}
            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-shadow duration-300">
              <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-[var(--color-pine)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Ausrüstung vergleichen
              </h3>
              <p className="text-gray-600">
                Unsere Ratgeber erklären, wie du Ausrüstung nach Einsatzzweck,
                Packmaß und anderen Kaufkriterien vergleichst.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-shadow duration-300">
              <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-[var(--color-pine)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Praxisnahe Guides
              </h3>
              <p className="text-gray-600">
                Von der ersten Campingtour bis zum Wintercamping helfen dir die
                Checklisten, deine Ausrüstung zusammenzustellen.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-shadow duration-300">
              <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-[var(--color-pine)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Inspirierende Spots
              </h3>
              <p className="text-gray-600">
                Entdecke mit uns die schönsten Campingplätze und Outdoor-Locations in
                Europa und darüber hinaus.
              </p>
            </div>
          </div>
        </section>

        <Link href="/checklisten/" className="font-semibold text-green-800 underline">
          Camping-Packlisten öffnen
        </Link>
      </div>
    </div>
  );
}
