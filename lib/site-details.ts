export const siteDetails = {
  operator: {
    name: '',
    street: '',
    postalCode: '',
    city: '',
    country: '',
    additionalDetails: '',
  },
  contactEmail: '',
  author: {
    name: '',
    type: 'Organization' as 'Person' | 'Organization',
  },
  privacyNotice: '',
};

export const hasContact = Boolean(siteDetails.contactEmail.trim());
export const hasOperatorDetails = hasContact && [
  siteDetails.operator.name,
  siteDetails.operator.street,
  siteDetails.operator.postalCode,
  siteDetails.operator.city,
  siteDetails.operator.country,
].every(value => value.trim());
export const hasPrivacyNotice = Boolean(siteDetails.privacyNotice.trim());
