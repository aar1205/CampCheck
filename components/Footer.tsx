import Link from 'next/link';
import { getAllCategories } from '@/lib/categories';
import { hasContact, hasOperatorDetails, hasPrivacyNotice } from '@/lib/site-details';
import CategoryIcon from './CategoryIcon';

export default function Footer() {
  const categories = getAllCategories();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-forest-deep text-paper">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mb-12">
          {/* About Section */}
          <div>
            <h3 className="text-2xl  font-extrabold mb-5 text-amber tracking-tight">
              CampCheck
            </h3>
            <p className="text-sm leading-relaxed text-parchment ">
              Dein Ratgeber für unvergessliche Camping-Abenteuer. Wir teilen
              Tipps, Tricks und Inspiration für Anfänger und erfahrene Camper.
              Entdecke mit uns die Schönheit der Natur!
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg  font-bold mb-5 text-amber tracking-tight">
              Schnelllinks
            </h3>
            <ul className="flex flex-col gap-3">
              <li>
                <Link
                  href="/kategorien"
                  className="text-sm text-parchment hover:text-amber-light transition-colors "
                >
                  Kategorien
                </Link>
              </li>
              <li>
                <Link
                  href="/archiv"
                  className="text-sm text-parchment hover:text-amber-light transition-colors "
                >
                  Archiv
                </Link>
              </li>
              <li>
                <Link
                  href="/checklisten"
                  className="text-sm text-parchment hover:text-amber-light transition-colors "
                >
                  Checklisten
                </Link>
              </li>
              <li>
                <Link
                  href="/ueber-uns"
                  className="text-sm text-parchment hover:text-amber-light transition-colors "
                >
                  Über uns
                </Link>
              </li>
              {hasContact && (
                <li>
                  <Link
                    href="/kontakt"
                    className="text-sm text-parchment hover:text-amber-light transition-colors "
                  >
                    Kontakt
                  </Link>
                </li>
              )}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-lg  font-bold mb-5 text-amber tracking-tight">
              Kategorien
            </h3>
            <ul className="flex flex-col gap-3">
              {categories.map((category) => (
                <li key={category.slug}>
                  <Link
                    href={`/kategorien/${category.slug}`}
                    className="text-sm text-parchment hover:text-amber-light transition-colors flex items-center "
                  >
                    <CategoryIcon name={category.icon} size={16} className="mr-2" />
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-forest-light pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Copyright */}
            <div className="text-sm text-parchment  editorial-number">
              © {currentYear} CampCheck. Alle Rechte vorbehalten.
            </div>

            {/* Legal Links */}
            <div className="flex gap-6">
              {hasOperatorDetails && (
                <Link
                  href="/impressum"
                  className="text-sm text-parchment hover:text-amber transition-colors "
                >
                  Impressum
                </Link>
              )}
              {hasPrivacyNotice && (
                <Link
                  href="/datenschutz"
                  className="text-sm text-parchment hover:text-amber transition-colors "
                >
                  Datenschutz
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
