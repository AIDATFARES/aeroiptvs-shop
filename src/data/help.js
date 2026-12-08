/**
 * Support centre: topics and short articles. Each topic has a page (/support/<id>/);
 * articles are anchored sections (#<slug>). Paragraphs support [label](/path/) links and **bold**.
 */
export const helpCategories = [
  {
    id: 'getting-started',
    icon: 'play',
    title: 'Getting started',
    seoTitle: 'AeroIPTVs Setup Help: From Order to First Channel',
    metaDescription: 'AeroIPTVs setup help: choose a plan, get your Xtream, M3U or MAG login, install a player and open 50,000+ channels in 4K. Real people on WhatsApp 24/7.',
    intro: 'Your first day with the service, from picking a plan to the first channel on your screen.',
    articles: [
      {
        slug: 'how-ordering-works',
        title: 'What happens after you order',
        body: [
          'Select your screens and plan length on the [plans page](/pricing/), or fill in the [order form](/order/). Either route opens WhatsApp with your choice already typed, so you only tap send.',
          'A team member replies, confirms the price and payment method and activates your line. No payment is taken on this website.',
        ],
      },
      {
        slug: 'login-details',
        title: 'The three kinds of login',
        body: [
          'Your details come in one of three forms: **Xtream Codes** (server address, username and password), an **M3U link**, or a **MAG portal** address for MAG boxes.',
          'Xtream Codes suits most modern players, since groups, the guide and the VOD shelves all load from it. An M3U link runs in almost any player, VLC included. A MAG portal is only for MAG boxes and is tied to the MAC address printed on the box.',
        ],
      },
      {
        slug: 'choosing-a-player',
        title: 'Choosing a player app',
        body: [
          'AeroIPTVs plays inside player apps made by other companies, and the best one depends on your screen. When you order, the team names a good player for your exact model.',
          'Install it, then follow the [guide for your device](/installation/). One player can go on many devices; the plan only limits how many stream at once.',
        ],
      },
      {
        slug: 'first-sign-in',
        title: 'Your first sign-in',
        body: [
          'Type the details exactly as sent. Logins are case-sensitive, and a stray space after the password is enough to trigger an error. The first sync fetches the channel list and the guide, so allow a minute or two.',
          'Once it is done, star the channels you open daily to keep them at the top.',
        ],
      },
      {
        slug: 'free-trial-steps',
        title: 'How the free trial works',
        body: [
          'Complete the [free trial form](/free-trial/) with your device, your player and a few channels you care about. WhatsApp opens with those answers ready to send.',
          'Test access returns in the same chat at no cost. Choose a plan only if the picture convinces you. The [plan guide](/blog/choose-an-iptv-plan/) suggests what to test.',
        ],
      },
    ],
  },
  {
    id: 'troubleshooting',
    icon: 'wifi',
    title: 'Troubleshooting',
    seoTitle: 'AeroIPTVs Fixes for Buffering, Login and EPG',
    metaDescription: 'AeroIPTVs troubleshooting: fast fixes for buffering, a refused login, an empty TV guide, a dead channel or a closing app, with WhatsApp backup 24/7.',
    intro: 'The fixes we give most often. If none of them works, the team is on WhatsApp at any hour.',
    articles: [
      {
        slug: 'buffering',
        title: 'The picture freezes or buffers',
        body: [
          'Restart the screen and the router, and swap Wi-Fi for a network cable where possible. Pause game downloads, cloud backups and other streams in the house.',
          'Count your screens too: a phone or spare TV left playing takes one of them. The [buffering guide](/blog/fix-iptv-buffering/) covers each check in order.',
        ],
      },
      {
        slug: 'login-error',
        title: 'The player refuses the login',
        body: [
          'Type the details again by hand rather than pasting. Check capital letters, a zero used in place of the letter O, and a server address that lacks “http://” or the port number.',
          'Still no luck? Take a photo of the error and send it from the [contact page](/contact/). The team checks your line and re-sends the details if needed.',
        ],
      },
      {
        slug: 'blank-guide',
        title: 'The TV guide (EPG) is empty',
        body: [
          'Guide data often arrives a few minutes after the first sign-in. Open the player settings and run “Refresh EPG” or “Update guide” once.',
          'Some players only fill the guide when you sign in with Xtream Codes. If you use an M3U link, ask the team whether another login type would suit your app.',
        ],
      },
      {
        slug: 'one-channel-down',
        title: 'Just one channel fails',
        body: [
          'Open two or three other channels first. If they work, the problem is limited to that channel, so send us its exact name and group.',
          'If nothing plays, restart the player and the router, then run the [buffering steps](#buffering).',
        ],
      },
      {
        slug: 'app-crashes',
        title: 'The player closes on its own',
        body: [
          'Clear the app cache in the device settings, restart the device and free some storage. On a Fire TV Stick, a nearly full drive is the most frequent cause.',
          'If it keeps closing, reinstall the player or ask the team for a different app that suits your hardware.',
        ],
      },
    ],
  },
  {
    id: 'billing',
    icon: 'plans',
    title: 'Billing and account',
    seoTitle: 'AeroIPTVs Renewals, Extra Screens, 5-Day Refund',
    metaDescription: 'AeroIPTVs billing help: how renewals, extra screens and the 5-day refund window work. Plans start at $35 for 1 to 3 screens and never renew by themselves.',
    intro: 'Renewing, adding screens, requesting a refund and keeping your login safe.',
    articles: [
      {
        slug: 'renewing',
        title: 'Renewing a plan',
        body: [
          'A plan never renews by itself, because this website holds no card details. Message the team before your plan ends, then choose the next length in that chat or on the [plans page](/pricing/).',
        ],
      },
      {
        slug: 'upgrading-screens',
        title: 'Adding one more screen',
        body: [
          'Need another screen? Send your current plan details from the [contact page](/contact/). The team explains how it is added to your existing line.',
        ],
      },
      {
        slug: 'refunds',
        title: 'Requesting a refund',
        body: [
          'If a technical fault stops you watching and support cannot fix it within 5 days of purchase, you can ask for a refund. The full conditions are in the [refund policy](/refund-policy/).',
        ],
      },
      {
        slug: 'account-safety',
        title: 'Keeping your login private',
        body: [
          'A login is meant for your own household. Never post it online or give it to people outside your home: shared lines can be stopped, and every extra viewer takes up one of your screens.',
        ],
      },
    ],
  },
];

export const getHelpCategory = (id) => helpCategories.find((c) => c.id === id);

/** Flat search index for the support-centre search box. */
export const helpIndex = helpCategories.flatMap((c) =>
  c.articles.map((a) => ({
    category: c.title,
    categoryId: c.id,
    slug: a.slug,
    title: a.title,
    text: a.body.join(' ').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, ''),
  })),
);
