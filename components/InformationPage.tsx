import type { ReactNode } from 'react';
import Breadcrumbs from './Breadcrumbs';

export default function InformationPage({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white pt-24 pb-16">
      <article className="mx-auto max-w-3xl px-4 py-8">
        <Breadcrumbs items={[{ name: 'Startseite', href: '/' }, { name: title }]} />
        <h1 className="mt-6 mb-8 text-4xl font-bold text-gray-900">{title}</h1>
        <div className="prose max-w-none text-gray-700">{children}</div>
      </article>
    </div>
  );
}
