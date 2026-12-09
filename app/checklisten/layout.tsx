import type { Metadata } from 'next';
import type { ReactNode } from 'react';

const title = 'Camping-Packliste zum Abhaken und Ausdrucken';
const description = 'Kostenlose Packlisten für Camping, Familiencamping, Wildcamping und Wintercamping. Hake deine Ausrüstung online ab oder drucke die Liste aus.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/checklisten/' },
  openGraph: { title, description, url: '/checklisten/' },
};

export default function ChecklistenLayout({ children }: { children: ReactNode }) {
  return children;
}
