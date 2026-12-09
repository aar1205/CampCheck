export const siteUrl = 'https://camp-check.com';

export function pageUrl(path: string): string {
  return new URL(path.endsWith('/') ? path : `${path}/`, siteUrl).href;
}

export function serializeJsonLd(data: object): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
