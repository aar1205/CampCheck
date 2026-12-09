import type { Metadata } from 'next';
import ReactMarkdown from 'react-markdown';
import InformationPage from '@/components/InformationPage';
import { hasPrivacyNotice, siteDetails } from '@/lib/site-details';

export const metadata: Metadata = {
  title: 'Datenschutz',
  description: 'Datenschutzhinweise für CampCheck.',
  alternates: { canonical: '/datenschutz/' },
  robots: { index: hasPrivacyNotice, follow: true },
};

export default function DatenschutzPage() {
  return (
    <InformationPage title="Datenschutz">
      {hasPrivacyNotice ? (
        <ReactMarkdown skipHtml components={{ h1: 'h2' }}>{siteDetails.privacyNotice}</ReactMarkdown>
      ) : (
        <p>Die Datenschutzhinweise werden ergänzt.</p>
      )}
    </InformationPage>
  );
}
