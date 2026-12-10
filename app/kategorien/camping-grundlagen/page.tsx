import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import StarterGuides from '@/components/StarterGuides';
import { getPostSummaries } from '@/lib/posts';

const title = 'Camping für Anfänger: Ratgeber für die erste Tour';
const description = 'Plane deine erste Nacht auf dem Campingplatz. Fünf Ratgeber helfen dir bei Packliste, Zeltaufbau, Schlafplatz, Kochsachen und Spielen für Kinder.';
const path = '/kategorien/camping-grundlagen/';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, type: 'website' },
};

export default async function CampingGrundlagenPage() {
  const posts = await getPostSummaries();

  return (
    <div className="bg-white pt-24 pb-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ name: 'Startseite', href: '/' }, { name: 'Camping für Anfänger' }]} />
        <header className="max-w-3xl pt-7 pb-10">
          <h1 className="text-4xl font-extrabold tracking-tight text-forest-deep sm:text-5xl">
            Camping für Anfänger
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-gray-700">
            Für die erste Zeltnacht genügt ein Campingplatz in der Nähe. Wähle einen Platz mit
            Sanitäranlagen, probiere dein Zelt zu Hause aus und plane die Ankunft bei Tageslicht.
            Hier kannst du die nächsten Schritte vorbereiten.
          </p>
          <Link
            href="/checklisten/"
            className="mt-6 inline-block rounded-lg bg-forest px-5 py-3 font-semibold text-white hover:bg-forest-deep"
          >
            Camping-Packliste zum Abhaken öffnen
          </Link>
        </header>

        <section aria-labelledby="einstiegsratgeber">
          <h2 id="einstiegsratgeber" className="mb-5 text-2xl font-bold text-forest-deep sm:text-3xl">
            Fünf Ratgeber für deine erste Tour
          </h2>
          <StarterGuides posts={posts} />
        </section>

        <section aria-labelledby="packbeispiel" className="mt-10 rounded-xl bg-beige/60 p-6 sm:p-8">
          <h2 id="packbeispiel" className="text-xl font-bold text-forest-deep">
            Packbeispiel: zwei Personen, eine Nacht
          </h2>
          <p className="mt-3 max-w-3xl leading-relaxed text-gray-700">
            Pack ein vollständiges Zelt, je eine Isomatte und einen Schlafsack, eine Stirnlampe,
            trockene Kleidung und Wasser ein. Wenn ihr auf dem Platz essen geht oder kalte Wraps
            mitbringt, kann der Kocher zu Hause bleiben. Ergänze die Liste passend zur
            Nachttemperatur und zu den Angeboten vor Ort.
          </p>
        </section>
      </div>
    </div>
  );
}
