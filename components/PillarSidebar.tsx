import { getPostsByCategory } from '@/lib/posts';
import { getCategoryBySlug } from '@/lib/categories';
import Link from 'next/link';
import {
  Clock, ChevronRight, Home, LayoutGrid, Archive,
  Tent, Gift, Car, Backpack, Flame, MapPin, TreePine, Users, Shield, Leaf, Compass, FileText
} from 'lucide-react';

const iconMap: Record<string, React.ElementType> = {
  Tent,
  Gift,
  Car,
  Backpack,
  Flame,
  MapPin,
  TreePine,
  Users,
  Shield,
  Leaf,
  Compass,
  FileText,
};

function CategoryIcon({ name, className }: { name: string; className?: string }) {
  const Icon = iconMap[name] || FileText;
  return <Icon className={`w-6 h-6 flex-shrink-0 ${className || 'text-green-700'}`} aria-hidden="true" />;
}

interface PillarSidebarProps {
  currentCategory: string;
  currentSlug?: string;
}

export default async function PillarSidebar({ currentCategory, currentSlug }: PillarSidebarProps) {
  const [category, posts] = await Promise.all([
    getCategoryBySlug(currentCategory),
    getPostsByCategory(currentCategory),
  ]);

  if (!category || posts.length === 0) return null;

  return (
    <aside className="w-full lg:w-80 xl:w-80 flex-shrink-0">
      <div className="lg:sticky lg:top-24 space-y-6">
        {/* Header */}
        <div className="bg-white rounded-xl border border-gray-200/80 shadow-sm overflow-hidden">
          <div className="px-5 py-4 bg-gradient-to-r from-[#2d3a2e] to-[#3d4d3e]">
            <Link
              href={`/kategorien/${category.slug}`}
              className="group flex items-center gap-3"
            >
              <CategoryIcon name={category.icon} className="text-white" />
              <div>
                <h3 className="font-semibold text-white text-sm leading-tight group-hover:text-amber-200 transition-colors">
                  {category.name}
                </h3>
                <p className="text-xs text-amber-100/80 mt-0.5">
                  {posts.length} Artikel
                </p>
              </div>
            </Link>
          </div>

          {/* Article List */}
          <nav className="py-2">
            <ul className="space-y-0.5">
              {posts.map((post) => {
                const isActive = currentSlug === post.slug;
                const isPillar = !currentSlug;

                return (
                  <li key={post.slug}>
                    <Link
                      href={`/kategorien/${category.slug}/${post.slug}`}
                      className={`
                        group flex items-start gap-3 px-5 py-2.5 text-sm transition-all duration-150
                        ${isActive
                          ? 'bg-green-50/80 border-l-2 border-green-600 text-green-900'
                          : 'border-l-2 border-transparent text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                        }
                      `}
                    >
                      <ChevronRight
                        className={`w-3.5 h-3.5 mt-0.5 flex-shrink-0 transition-colors ${
                          isActive ? 'text-green-600' : 'text-gray-400 group-hover:text-gray-600'
                        }`}
                      />
                      <div className="flex-1 min-w-0">
                        <span className={`block leading-snug ${isActive ? 'font-medium' : ''}`}>
                          {post.title}
                        </span>
                        <span className="flex items-center gap-1 mt-1 text-xs text-gray-400">
                          <Clock className="w-3 h-3" />
                          {post.readingTime} Min.
                        </span>
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        {/* Quick Links */}
        <div className="bg-gray-50/80 rounded-xl border border-gray-200/60 px-5 py-4">
          <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
            Navigation
          </h4>
          <ul className="space-y-2">
            <li>
              <Link
                href="/"
                className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 transition-colors"
              >
                <Home className="w-4 h-4 text-gray-400" />
                Startseite
              </Link>
            </li>
            <li>
              <Link
                href="/kategorien"
                className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 transition-colors"
              >
                <LayoutGrid className="w-4 h-4 text-gray-400" />
                Alle Kategorien
              </Link>
            </li>
            <li>
              <Link
                href="/archiv"
                className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 transition-colors"
              >
                <Archive className="w-4 h-4 text-gray-400" />
                Archiv
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </aside>
  );
}
