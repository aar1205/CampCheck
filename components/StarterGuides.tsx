import Link from 'next/link';
import type { PostSummary } from '@/lib/posts';

const steps = [
  { slug: 'erstes-campingwochenende', label: 'Tour planen' },
  { slug: 'zelt-aufbauen', label: 'Zelt aufbauen' },
  { slug: 'schlafsack-isomatte', label: 'Schlafplatz einrichten' },
  { slug: 'camping-kueche-ausstattung', label: 'Essen vorbereiten' },
  { slug: 'outdoor-spiele', label: 'Zeit mit Kindern gestalten' },
];

export default function StarterGuides({ posts }: { posts: PostSummary[] }) {
  const postsBySlug = new Map(posts.map(post => [post.slug, post]));

  return (
    <ol className="space-y-3">
      {steps.map(({ slug, label }) => {
        const post = postsBySlug.get(slug);
        if (!post) return null;

        return (
          <li key={slug}>
            <Link
              href={'/kategorien/' + post.category + '/' + slug + '/'}
              className="group grid gap-2 rounded-xl border border-forest/15 bg-white p-5 transition hover:border-pine/50 hover:bg-beige/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-4"
            >
              <span className="text-sm font-semibold text-forest">{label}</span>
              <div>
                <h3 className="text-lg font-bold text-forest-deep group-hover:underline">
                  {post.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-gray-700">{post.excerpt}</p>
              </div>
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
