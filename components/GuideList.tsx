import Link from 'next/link';
import type { ResolvedGuideLink } from '@/lib/category-guides';

export default function GuideList({ guides }: { guides: ResolvedGuideLink[] }) {
  return (
    <ul className="space-y-3">
      {guides.map(guide => (
        <li key={guide.href}>
          <Link
            href={guide.href}
            className="group grid gap-2 rounded-xl border border-forest/15 p-4 transition hover:border-pine/50 hover:bg-beige/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-4 sm:p-5"
          >
            <span className="text-sm font-semibold text-forest">{guide.topic}</span>
            <div>
              <h3 className="text-lg font-bold text-forest-deep group-hover:underline">
                {guide.title}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-gray-700">{guide.description}</p>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
