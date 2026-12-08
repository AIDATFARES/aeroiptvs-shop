/**
 * AeroIPTVs: central business configuration.
 * Every claim on the website is read from this file (or ./pricing.js).
 * `null` means "not confirmed": the UI hides it instead of guessing.
 */

export const site = {
  name: 'AeroIPTVs',
  shortName: 'AeroIPTVs',
  /** Other spellings people type into search (structured data, Google site name). */
  alternateNames: ['AeroIPTVs IPTV', 'Aero IPTVs', 'Aero IPTVs IPTV', 'AeroIPTV', 'Aero IPTV', 'aeroiptvs.shop'],
  contentUpdated: '2026-12-08',
  verification: { google: null, bing: null, yandex: null },
  legalName: null,
  /** www is the canonical host. Never mix it with the bare domain. */
  url: 'https://www.aeroiptvs.shop',
  locale: 'en',
  ogLocale: 'en_US',
  tagline: 'Live TV, films and series on every screen you own.',
  description:
    'AeroIPTVs is a 4K IPTV subscription for the USA, Canada and Europe with 50,000+ live channels, 200,000+ VOD movies and series, a TV guide, up to 3 screens and 24/7 WhatsApp help.',
  ogImage: '/og/aeroiptvs-share.png',
  themeColor: '#0a1a1c',

  contact: {
    whatsappE164: '+213552069874',
    whatsappDigits: '213552069874',
    email: null,
  },

  social: [],
};

/** Confirmed business facts. `null` = unconfirmed, hidden on the site. */
export const facts = {
  channelCount: 50000,
  vodCount: 200000,
  serverUptime: '99.9%',
  maxQuality: '4K Ultra HD & Full HD',
  epgAvailable: true,
  catchUpAvailable: null,
  activationTime: null,
  supportHours: '24/7',
  paymentMethods: [],
  refundWindowDays: 5,
  freeTrial: true,
  jurisdiction: null,
  servingRegions: ['USA', 'Canada', 'Europe'],
};

const B = 'AeroIPTVs';

/** Prefilled WhatsApp messages, by context. */
export const whatsappMessages = {
  general: `Hi ${B}, which plan would suit my household best?`,
  header: `Hi ${B}, I have a quick question before ordering.`,
  support: `Hi ${B}, I need help with my setup.`,
  help: (topic) => `Hi ${B}, the help article "${topic}" did not solve my problem.`,
  installation: (device) => `Hi ${B}, I am setting up on my ${device}. Which player do you recommend?`,
  plan: (planLabel, devices) =>
    `Hi ${B}, I want the ${planLabel} plan for ${devices} screen${devices > 1 ? 's' : ''}. What happens next?`,
  planPrice: (planLabel, devices, price) =>
    `Hi ${B}, I want the ${planLabel} plan for ${devices} screen${devices > 1 ? 's' : ''} at ${price}. What happens next?`,
  channels: `Hi ${B}, is the channel I watch included in your line-up?`,
  category: (name) => `Hi ${B}, what does your ${name} section contain?`,
  freeTrial: `Hi ${B}, can I test the service for free first?`,
  reseller: (credits, price) =>
    credits
      ? `Hi ${B}, I am interested in the ${credits}-credit reseller pack (${price}).`
      : `Hi ${B}, how does the reseller programme work?`,
  resellerDemo: `Hi ${B}, can I see the reseller panel before buying credits?`,
  footer: `Hi ${B}, I would like to ask the team something.`,
};
