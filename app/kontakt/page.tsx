import type { Metadata } from 'next';
import InformationPage from '@/components/InformationPage';
import { hasContact, siteDetails } from '@/lib/site-details';

export const metadata: Metadata = {
  title: 'Kontakt',
  description: 'Kontakt zu CampCheck.',
  alternates: { canonical: '/kontakt/' },
  robots: { index: hasContact, follow: true },
};

export default function ContactPage() {
  const email = siteDetails.contactEmail.trim();

  return (
    <InformationPage title="Kontakt">
      {hasContact ? (
        <p>Schreib uns eine E-Mail an <a href={'mailto:' + email}>{email}</a>.</p>
      ) : (
        <p>Die Kontaktadresse wird ergänzt.</p>
      )}
    </InformationPage>
  );
}
