export const SITE = {
  name: 'RevenueOperations.si',
  url: 'https://revenueoperations.si',
  tagline: 'Reviewed HubSpot gotchas and RevOps notes, each with the date it was last checked.',
  ga4: 'G-51VWT374B0',
  personId: 'https://sharozeiftikhar.com/#person',
  orgId: 'https://sharozeiftikhar.com/#organization',
};
export const fmtDate = (d: Date) =>
  d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
export const isoDate = (d: Date) => d.toISOString().slice(0, 10);
