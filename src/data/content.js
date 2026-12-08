/** Marketing content blocks. Every claim here must stay accurate for Aero IPTV. */

export const categoryTabs = [
  { id: 'all', label: 'All sections' },
  { id: 'sport', label: 'Live sport' },
  { id: 'screen', label: 'Films & series' },
  { id: 'live', label: 'News & networks' },
  { id: 'family', label: 'Kids & family' },
  { id: 'world', label: 'World channels' },
];

export const categories = [
  { id: 'soccer', tab: 'sport', icon: 'trophy', tone: 'orange', title: 'Football, week after week', text: 'League games, cup nights and international windows, each listed with its kick-off time so you can plan the evening around it.' },
  { id: 'us-leagues', tab: 'sport', icon: 'trophy', tone: 'pink', title: 'NBA, NFL, MLB and NHL packages', text: 'A package for every league, with a separate channel for each fixture, so one game never hides inside a long list.' },
  { id: 'fight-race', tab: 'sport', icon: 'bolt', tone: 'butter', title: 'Racing, boxing and MMA', text: 'Race weekends, title fights and event cards sit in their own groups, easy to open when the big night arrives.' },
  { id: 'films', tab: 'screen', icon: 'film', tone: 'orange', title: 'Films for every mood', text: 'New releases next to old classics inside 200,000+ VOD titles, each with a poster, a score and a short plot summary.' },
  { id: 'boxsets', tab: 'screen', icon: 'play', tone: 'pink', title: 'Box sets, season by season', text: 'Series are split into seasons and episodes, so you can start at episode one or jump straight to the next one.' },
  { id: 'uhd', tab: 'screen', icon: 'spark', tone: 'butter', title: 'A section for 4K', text: 'Ultra HD titles are gathered together, with Full HD versions close by for older TVs and slower connections.' },
  { id: 'news', tab: 'live', icon: 'news', tone: 'orange', title: 'News round the clock', text: 'National and world news channels broadcast all day, from the early bulletin to the late-night headlines.' },
  { id: 'local', tab: 'live', icon: 'tv', tone: 'pink', title: 'Networks and local stations', text: 'The big US networks and their local affiliates are sorted by city, with what is on now and what follows.' },
  { id: 'lifestyle', tab: 'live', icon: 'music', tone: 'butter', title: 'Documentaries, food and music', text: 'Nature, travel, cooking and music channels for the evenings when there is no match to follow.' },
  { id: 'cartoons', tab: 'family', icon: 'kids', tone: 'orange', title: 'Kids’ channels', text: 'Cartoon networks have their own groups, and most player apps let you lock the adult sections with a PIN.' },
  { id: 'family-films', tab: 'family', icon: 'users', tone: 'pink', title: 'Family film night', text: 'Animated films and all-ages titles are collected in the VOD shelves for a weekend afternoon together.' },
  { id: 'world', tab: 'world', icon: 'globe', tone: 'butter', title: 'Channels in your own language', text: 'Packages from Europe, Latin America, Africa, the Middle East and Asia, handy for households that speak more than one language.' },
];

export const steps = [
  { n: 1, title: 'Choose your plan', text: 'Pick 3, 6 or 12 months and 1, 2 or 3 screens on the [plans page](/pricing/). Prefer to test first? Request a [free trial](/free-trial/).', href: '/pricing/', cta: 'See the plans' },
  { n: 2, title: 'Confirm on WhatsApp', text: 'Your choice becomes a ready-made message. When payment is agreed, your [login details](/support/getting-started/#login-details) arrive in the same chat.', href: '/order/', cta: 'Open the order form' },
  { n: 3, title: 'Install a player and watch', text: 'Follow the [guide for your device](/installation/), type in the login and your channel list loads. If a step stalls, a person on WhatsApp helps.', href: '/installation/', cta: 'Find your guide' },
];

/** Real customer reviews only. Leave empty until there are genuine, consented reviews. */
export const reviews = [];

export const screenFilters = [{ id: 'all', label: 'All' }];

const S = (name) => `/images/player/${name}.webp`;

const SIZE = {
  'ar-01': [1920, 996], 'ar-02': [1920, 989], 'ar-03': [1920, 994], 'ar-04': [1920, 990], 'ar-05': [1920, 989],
  'ar-06': [1920, 989], 'ar-07': [1920, 986], 'ar-08': [1920, 983], 'ar-09': [1920, 985], 'ar-10': [1920, 992],
};
export const screenSize = (src) => SIZE[src.split('/').pop().replace('.webp', '')] || [1920, 990];

/** Real player captures. Captions say only what is visible; channels come from all over the world. */
export const screens = [
  { id: 'us-tv-list', tag: 'Live TV', image: S('ar-01'), title: 'A US channel group with a live feed', text: 'A long list of network channels on the left, with a live street report playing in the preview window.' },
  { id: 'sky-football', tag: 'Football', image: S('ar-02'), title: 'A league match on a UK sports channel', text: 'A sports group listed channel by channel, with a stadium match running in the main window.' },
  { id: 'nbc-local', tag: 'Local TV', image: S('ar-03'), title: 'Regional stations of a national network', text: 'Stations from different cities listed one under another, with a daytime programme on screen.' },
  { id: 'nba-night', tag: 'Basketball', image: S('ar-04'), title: 'An NBA package, one channel per game', text: 'Each fixture has its own entry, and a game in progress shows with the scoreboard visible.' },
  { id: 'news-drama', tag: 'News', image: S('ar-05'), title: 'The news group on the left', text: 'A news-network category with public-affairs channels listed, and a drama scene playing next to them.' },
  { id: 'mercy-vod', tag: 'Movies', image: S('ar-06'), title: 'A film playing from the VOD library', text: 'A thriller opened from a movie category, with the progress bar and the player controls underneath.' },
  { id: 'spidey-vod', tag: 'Movies', image: S('ar-07'), title: 'A superhero sequel on demand', text: 'A film from the 4K movies group, paused at a quiet scene with the full control bar visible.' },
  { id: 'snoopy-kids', tag: 'Kids', image: S('ar-08'), title: 'Family animation from a streaming shelf', text: 'A children’s animated special opened from a kids’ category, with the category list on the left.' },
  { id: 'outcome-vod', tag: 'Series', image: S('ar-09'), title: 'A recent title in the premium group', text: 'A newly added title playing from a streaming-service category, with year and runtime shown.' },
  { id: 'movie-shelf', tag: 'Movies', image: S('ar-10'), title: 'A poster shelf for movies', text: 'A grid of movie posters from a streaming category, with the category list down the left side.' },
];

/** Headline numbers (confirmed facts only, see config/site.js). */
export const highlights = [
  { icon: 'tv', value: '50,000+', label: 'live channels' },
  { icon: 'film', value: '200,000+', label: 'VOD movies & series' },
  { icon: 'spark', value: '4K & FHD', label: 'picture quality' },
  { icon: 'shield', value: '99.9%', label: 'server uptime' },
  { icon: 'epg', value: 'EPG', label: 'TV guide included' },
  { icon: 'screens', value: '1 to 3', label: 'screens per plan' },
  { icon: 'chat', value: '24/7', label: 'WhatsApp help' },
  { icon: 'globe', value: 'USA, CA, EU', label: 'home markets' },
];

export const features = [
  { icon: 'spark', title: 'Sharp picture where available', text: 'Many channels and titles come in 4K and the others in Full HD. The result also depends on your TV and [your internet speed](/blog/fix-iptv-buffering/).' },
  { icon: 'epg', title: 'A programme guide', text: 'The [EPG](/support/troubleshooting/#blank-guide) shows what is on now and next in players that support it.' },
  { icon: 'devices', title: 'Works on your current devices', text: 'Install a player app on a [screen you already have](/devices/): Fire TV, Smart TV, Apple TV, MAG, phone, tablet or computer.' },
  { icon: 'doc', title: 'Three login types', text: 'Xtream Codes, an M3U link or a MAG portal. The [login help](/support/getting-started/#login-details) explains which one your app wants.' },
  { icon: 'grid', title: 'Tidy, browsable groups', text: 'Sport, news, films, kids and world channels are grouped by type and country, so the [channel line-up](/channels/) is easy to scan.' },
  { icon: 'screens', title: 'Screens you choose', text: 'Put the app on as many devices as you like. The [screen count of your plan](/pricing/) is how many can play at once.' },
  { icon: 'chat', title: 'Real people on WhatsApp', text: 'Message the [support team](/support/) at any hour and someone checks your actual setup instead of pasting a script.' },
  { icon: 'gift', title: 'Test it for free', text: 'Request a [free trial](/free-trial/) and judge the picture on your own TV and connection before you buy.' },
];

/** Short reassurances shown near the plans. */
export const promises = [
  { icon: 'gift', title: 'Try before you pay', text: 'Watch Aero IPTV at home with a [free trial](/free-trial/) before you spend a cent.' },
  { icon: 'plans', title: 'Clear totals', text: 'Every [plan card](/pricing/) states the length, the screens and the total. No contract and no surprise extras.' },
  { icon: 'shield', title: '5-day refund window', text: 'If a technical problem blocks playback and support cannot solve it, the [refund policy](/refund-policy/) covers the first 5 days.' },
  { icon: 'globe', title: 'Built for three regions', text: 'Meant for homes in the USA, Canada and Europe, with channels from every part of the world.' },
];
