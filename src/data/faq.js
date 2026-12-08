export const faqCategories = [
  {
    id: 'basics',
    title: 'About AeroIPTVs',
    items: [
      { q: 'What is AeroIPTVs?', a: 'AeroIPTVs is an IPTV subscription: live television plus a library of films and series, delivered through your home internet instead of a dish or a cable box. You add a player app to a screen, enter the login we give you and the channel list loads. Each common device has its own [setup guide](/installation/).' },
      { q: 'Is it written AeroIPTVs, Aero IPTVs or Aero IPTV?', a: 'All of them point here. The name is spelled AeroIPTVs, and people also type Aero IPTVs, AeroIPTV, Aero IPTV or aeroiptvs.shop. Searching any of those spellings should bring you to this website.' },
      { q: 'What do I get with a subscription?', a: 'Every plan includes 50,000+ live channels and 200,000+ VOD movies and series, sorted by country and category, in 4K and Full HD with a programme guide. The [channels page](/channels/) shows how everything is grouped.' },
      { q: 'Do I need a satellite dish or cable box?', a: 'No. Everything arrives over your internet line. You need a [compatible screen](/devices/), a player app and the login we send you.' },
      { q: 'Can I try AeroIPTVs for free?', a: 'Yes. Send a [free trial request](/free-trial/) and the team replies on WhatsApp with test access, so you can see the picture at home before paying.' },
      { q: 'Which countries is it for?', a: 'It is made for homes in the USA, Canada and Europe, and the line-up holds channels from around the world. Live somewhere else? [Ask us](/contact/) and you will get a clear answer.' },
    ],
  },
  {
    id: 'plans',
    title: 'Plans and screens',
    items: [
      { q: 'What plan lengths are there?', a: 'You can choose 3, 6 or 12 months, each with 1, 2 or 3 screens. The [plans page](/pricing/) lists every total next to its monthly cost.' },
      { q: 'What does “screens” mean?', a: 'A screen is one device streaming at the same moment. You can install the app on many devices, but your plan decides how many play together.' },
      { q: 'Is two screens cheaper than two separate plans?', a: 'Yes. A 2-screen plan costs 10% less than buying two 1-screen plans of the same length, a good fit for a shared home.' },
      { q: 'Can I add a screen later or renew?', a: 'Usually, yes. [Message the team](/contact/) with your plan details and they explain how to add a screen or extend.' },
      { q: 'Will I be billed again automatically?', a: 'No. This website stores no card details, so nothing renews on its own. You decide when to renew, on WhatsApp.' },
    ],
  },
  {
    id: 'devices',
    title: 'Devices and apps',
    items: [
      { q: 'Which devices work?', a: 'Fire TV and Firestick, Android TV and Google TV, Samsung and LG Smart TVs, Apple TV, MAG boxes, iPhone and iPad, Android phones and tablets, Windows PCs and Macs. See the [devices page](/devices/).' },
      { q: 'Which app should I install?', a: 'It depends on your device. When you order, the team suggests a player that fits your model, and the [login help](/support/getting-started/#login-details) explains what each app type needs.' },
      { q: 'Does it work outside my home?', a: 'Yes. The login works on any internet connection, as long as you stay within your plan’s screen count.' },
    ],
  },
  {
    id: 'setup',
    title: 'Installing and signing in',
    items: [
      { q: 'How will I get my login?', a: 'After the order is confirmed, the team sends Xtream Codes details, an M3U link or a MAG portal address on WhatsApp. [This article](/support/getting-started/#login-details) compares the three.' },
      { q: 'Is the setup complicated?', a: 'Not really. Install a player, enter the details and let the list load once. Each [setup guide](/installation/) takes a few minutes, and the team can guide you live.' },
      { q: 'Is a TV guide included?', a: 'Yes. The EPG comes with the service and appears in players that support it. If it looks empty, try the [blank guide fix](/support/troubleshooting/#blank-guide).' },
    ],
  },
  {
    id: 'payment',
    title: 'Payment and refunds',
    items: [
      { q: 'How do I pay?', a: 'Send your selection from the [plans page or order form](/order/). The team confirms the payment options and activates your line in the WhatsApp chat. This website takes no payments.' },
      { q: 'What if it does not work for me?', a: 'If a technical problem prevents playback and the team cannot fix it within 5 days of purchase, you can request a refund. Terms are in the [refund policy](/refund-policy/).' },
    ],
  },
  {
    id: 'help',
    title: 'Fixing problems',
    items: [
      { q: 'How much internet speed do I need?', a: 'Allow roughly 10 Mbps per screen for Full HD and 25 Mbps or more for 4K. A network cable is steadier than Wi-Fi. The [buffering guide](/blog/fix-iptv-buffering/) walks through each check.' },
      { q: 'One channel will not open. What now?', a: 'Try two other channels to rule out your connection, restart the app, then [tell us the channel name](/contact/). More fixes are on the [troubleshooting page](/support/troubleshooting/).' },
      { q: 'When is support available?', a: 'Around the clock. People answer WhatsApp messages 24/7 about setup, playback and your account.' },
    ],
  },
];

export const allFaq = faqCategories.flatMap((c) => c.items);

export const homeFaq = [
  faqCategories[0].items[0],
  faqCategories[0].items[1],
  faqCategories[0].items[4],
  faqCategories[1].items[1],
  faqCategories[2].items[0],
  faqCategories[4].items[1],
  faqCategories[5].items[0],
];

export const pricingFaq = [
  faqCategories[1].items[0],
  faqCategories[1].items[1],
  faqCategories[1].items[2],
  faqCategories[1].items[4],
  faqCategories[4].items[0],
  faqCategories[4].items[1],
];

export const trialFaq = [
  { q: 'Is the trial really free?', a: 'Yes. It needs no card, and the team sends your test access on WhatsApp.' },
  { q: 'What should I check during the trial?', a: 'The live channels you actually watch, the programme guide, and how the picture looks on your device and connection. Write your must-have channels in the form, and read the [plan guide](/blog/choose-an-iptv-plan/) for more ideas.' },
  { q: 'What happens when the trial is over?', a: 'You are not charged. If you liked it, choose a [plan](/pricing/) and the team activates it.' },
  { q: 'Can I test on a MAG box?', a: 'Yes. Select “MAG portal” in the form, then send the MAC address from the sticker under the box when the team answers.' },
];

export const resellerFaq = [
  { q: 'How much is one credit?', a: 'One credit equals one month of service for one client connection. A 12-month single-screen line uses 12 credits, a 3-month two-screen line uses 6.' },
  { q: 'Who sets my clients’ prices?', a: 'You do. The [profit calculator](/reseller/#calculator) gives a quick idea of your margin.' },
  { q: 'How do I get panel access?', a: 'Choose a credit pack and send the request on WhatsApp. Once payment is confirmed, the team opens your panel.' },
  { q: 'Can I see the panel first?', a: 'Yes. Ask for a demo on WhatsApp and the team shows how lines are created and renewed.' },
  { q: 'Who supports my clients?', a: 'You are their first contact. The AeroIPTVs team backs you up 24/7 on WhatsApp, and your clients can use the free public [setup guides](/installation/).' },
];
