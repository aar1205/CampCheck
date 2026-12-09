import type { Metadata } from 'next';
import InformationPage from '@/components/InformationPage';
import { hasOperatorDetails, siteDetails } from '@/lib/site-details';

export const metadata: Metadata = {
  title: 'Impressum',
  description: 'Anbieterangaben von CampCheck.',
  alternates: { canonical: '/impressum/' },
  robots: { index: hasOperatorDetails, follow: true },
};

export default function ImpressumPage() {
  const { operator } = siteDetails;
  const email = siteDetails.contactEmail.trim();

  return (
    <InformationPage title="Impressum">
      {hasOperatorDetails ? (
        <>
          <address className="not-italic">
            {operator.name}<br />
            {operator.street}<br />
            {operator.postalCode} {operator.city}<br />
            {operator.country}
          </address>
          <p>E-Mail: <a href={'mailto:' + email}>{email}</a></p>
          {operator.additionalDetails && (
            <p className="whitespace-pre-line">{operator.additionalDetails}</p>
          )}
        </>
      ) : (
        <p>Die Anbieterangaben werden ergänzt.</p>
      )}
    </InformationPage>
  );
}
