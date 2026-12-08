import { site, facts } from '@/config/site';

/**
 * Legal pages: drafts that describe how this website really works (no accounts,
 * no tracking cookies, no payments on the site; forms only prepare a WhatsApp message).
 * Bracketed placeholders mark details the operator still has to supply.
 */
export const legalReviewed = false;
export const legalUpdated = '2026-12-08';

const domain = site.url.replace('https://', '');
const operator = site.legalName ? `${site.legalName} (“AeroIPTVs”, “we”, “us”)` : 'AeroIPTVs (“we”, “us”)';
const emailLine = site.contact.email ? ` or by email at ${site.contact.email}` : '';
const placeholder = (what) => `[${what}, to be provided by the operator]`;

export const legalPages = {
  terms: {
    path: '/terms-of-service/',
    title: 'Terms of Service',
    seoTitle: 'AeroIPTVs Terms of Service: Orders, Screens, Refunds',
    metaDescription: 'AeroIPTVs terms of service in plain words: orders and activation, screen limits, household use, refunds and support, so you know the rules before subscribing.',
    description: 'The rules for using this website and for buying an AeroIPTVs plan.',
    sections: [
      { h: '1. Who these terms apply to', p: [`These terms apply to everyone who uses ${domain} and to every subscription supplied by ${operator}. Placing an order means you accept them.`, `Operator: ${site.legalName || placeholder('Registered business name and address')}.`] },
      { h: '2. What a subscription is', p: ['AeroIPTVs provides access to an internet television service. After your order is confirmed we send login details, which you enter in a compatible player app that was made by a third party. We do not build or control those apps.', 'Channels and VOD titles change over time. If one channel matters to you, ask the [team](/contact/) before you pay, or request a [free trial](/free-trial/).'] },
      { h: '3. Ordering and payment', p: ['You order by contacting us on WhatsApp, either directly or through the [plans page](/pricing/) and the [order form](/order/), which only prepare that message. This website does not process payments.', facts.paymentMethods.length ? `We accept: ${facts.paymentMethods.join(', ')}.` : 'The team lists the payment methods open to you in the chat when you order.'] },
      { h: '4. Screens and household use', p: ['Each plan allows a set number of screens to stream at the same time. You may install the player on more devices, but only that many can play together.', 'A login is for your own household. Passing it to people outside your home, reselling it or posting it publicly is not allowed, and such lines may be suspended. Resale is possible only through the official [reseller programme](/reseller/).'] },
      { h: '5. Acceptable use', p: ['Do not use the service for unlawful purposes, do not interfere with it, do not record or redistribute streams and do not try to get around its technical limits.'] },
      { h: '6. Refunds', p: ['Refund requests are handled under our [Refund Policy](/refund-policy/).'] },
      { h: '7. Availability', p: ['We work to keep the service stable, but your experience also depends on your internet connection, your device and third-party apps that we do not control. We cannot promise uninterrupted access.'] },
      { h: '8. Copyright', p: ['We respect the rights of content owners. How to raise a concern is described in our [DMCA & Copyright Policy](/dmca/).'] },
      { h: '9. Liability', p: ['To the extent the law permits, AeroIPTVs is not liable for indirect or consequential loss arising from use of the service. Your statutory consumer rights remain unaffected.'] },
      { h: '10. Changes', p: ['We may update these terms from time to time. The date at the top of this page shows the current version.'] },
      { h: '11. Governing law', p: [facts.jurisdiction ? `These terms are governed by the laws of ${facts.jurisdiction}.` : `Governing law: ${placeholder('Jurisdiction')}.`] },
      { h: '12. Contact', p: [`If you have questions about these terms, write to us on [WhatsApp](/contact/)${emailLine}.`] },
    ],
  },

  privacy: {
    path: '/privacy-policy/',
    title: 'Privacy Policy',
    seoTitle: 'AeroIPTVs Privacy Policy: Data We Keep and Why',
    metaDescription: 'AeroIPTVs privacy policy: no customer accounts, no tracking cookies, forms that only open WhatsApp, the little subscription data we keep and your rights.',
    description: 'What this website and the AeroIPTVs team collect, why, and what you can do about it.',
    sections: [
      { h: '1. Who is responsible', p: [`This policy explains how ${operator} handles personal data when you visit ${domain} or contact us. Operator: ${site.legalName || placeholder('Registered business name and address')}.`] },
      { h: '2. What the website collects', p: ['There are no customer accounts, and the site does not save what you type in its forms. The [free trial](/free-trial/), [contact](/contact/) and [order](/order/) forms work inside your browser and open WhatsApp with a prepared message. Nothing leaves your device until you tap send in WhatsApp.', 'Our hosting provider may process routine technical data, such as your IP address, browser type and the pages you request, to deliver the site securely.'] },
      { h: '3. Cookies and browser storage', p: ['We use no advertising or analytics cookies. The site stores one session flag in your browser so the WhatsApp tip stays closed after you dismiss it. If that ever changes we will update this policy and ask for consent where the law requires.'] },
      { h: '4. WhatsApp conversations', p: ['When you message us on WhatsApp we can see your number, your profile name and what you write. We use it to reply, process your order and provide support. WhatsApp is operated by WhatsApp LLC / Meta, and its own privacy policy governs how messages are handled.'] },
      { h: '5. Subscription records', p: ['To run your subscription we keep only what is needed: your contact number, your plan with its start and end dates and, for MAG boxes, the device’s MAC address.'] },
      { h: '6. How long we keep it', p: ['Subscription and support records are kept while they are needed to provide the service and meet legal duties, and deleted afterwards.'] },
      { h: '7. Sharing', p: ['We never sell personal data. It is shared only with providers needed to run the service or when the law requires it.'] },
      { h: '8. Your rights', p: [`To see, correct or delete your data, write to us on [WhatsApp](/contact/)${emailLine}. Depending on where you live, local law may give you additional rights.`] },
      { h: '9. Updates', p: ['We may change this policy. The “last updated” date marks the current version.'] },
    ],
  },

  refund: {
    path: '/refund-policy/',
    title: 'Refund Policy',
    seoTitle: 'AeroIPTVs Refund Policy: 5 Days to Report a Fault',
    metaDescription: 'AeroIPTVs refund policy: report a technical fault within 5 days of purchase and, if support cannot fix it, ask for your money back. Steps and conditions.',
    description: 'When an AeroIPTVs plan can be refunded and how to ask.',
    sections: [
      { h: '1. Before you buy', p: ['Read the [setup guide](/installation/) for your device and ask the team about compatibility or particular channels first. A [free trial](/free-trial/) is available on request and removes most surprises.'] },
      { h: `2. ${facts.refundWindowDays ? `The ${facts.refundWindowDays}-day window` : 'Resolution period'}`, p: [facts.refundWindowDays ? `If a technical fault stops you using the service after activation, tell the team within ${facts.refundWindowDays} days of purchase. If it cannot be solved in that time, you can ask for a refund.` : 'The team confirms the refund period in writing when you order.', 'To ask, message us on [WhatsApp](/contact/) with your order details and a short description of the fault.'] },
      { h: '3. When a refund does not apply', p: ['Refunds cover faults on our side that support cannot fix. They normally do not apply when the cause is a connection slower than the recommended speed, a device that cannot run a suitable player, or a change of mind after the service worked as described.'] },
      { h: '4. Let us try first', p: ['Most problems, such as a [login error](/support/troubleshooting/#login-error), choosing a player or [buffering](/blog/fix-iptv-buffering/), are solved quickly. Please let the team help before a refund is processed.'] },
      { h: '5. How the money is returned', p: ['Approved refunds go back by the original payment method where possible. Timing depends on that method.'] },
      { h: '6. Your legal rights', p: ['Nothing in this policy limits the rights you have under consumer protection law.'] },
    ],
  },

  dmca: {
    path: '/dmca/',
    title: 'DMCA & Copyright Policy',
    seoTitle: 'AeroIPTVs DMCA and Copyright Notice Policy',
    metaDescription: 'AeroIPTVs DMCA and copyright policy: how rights holders send a notice, what it must include, how counter-notices work and what happens to repeat infringers.',
    description: 'How rights holders can raise a copyright concern with AeroIPTVs, and how counter-notices are handled.',
    sections: [
      { h: '1. Our position', p: ['AeroIPTVs respects content owners and expects its customers to do the same. We review every copyright notice and act on valid ones, which can include removing or disabling access to the material.'] },
      { h: '2. Sending a notice', p: [`Send notices on [WhatsApp](/contact/)${emailLine}. Designated agent and postal address: ${placeholder('Copyright agent name and address')}. Please include:`], list: ['The physical or electronic signature of the rights holder or an authorised representative', 'The copyrighted work you believe has been infringed', 'The material or channel in question, described well enough for us to locate it', 'Your full name, postal address, phone number and email', 'A good-faith statement that the use is not authorised by the rights holder, its agent or the law', 'A statement, under penalty of perjury, that the notice is accurate and that you are authorised to act for the rights holder'] },
      { h: '3. Counter-notices', p: ['If you think material was removed by mistake, send a counter-notice with your contact details, a description of the material, a statement under penalty of perjury that it was removed in error, and your consent to the jurisdiction of the relevant court.'] },
      { h: '4. Repeat infringers', p: ['We may suspend or end the subscriptions of users who infringe copyright more than once.'] },
      { h: '5. Trademarks', p: ['Device, app and channel names on this site belong to their owners and appear only to describe [compatibility](/devices/). Naming them does not imply endorsement.'] },
    ],
  },
};
