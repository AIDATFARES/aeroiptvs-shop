import { devices } from './devices';

/**
 * Setup guides, one per supported device. Steps are app-neutral: the AeroIPTVs
 * team tells each customer which login type applies (Xtream Codes, M3U link
 * or MAG portal) and which player runs best on their hardware.
 */

const loginStep = {
  title: 'Enter the login we sent you',
  body: 'Choose the [login type](/support/getting-started/#login-details) from your message: Xtream Codes (server address, username and password) or an M3U link. Type it in rather than pasting. Logins are case-sensitive, and a space after the password is the most common reason for “login failed”.',
};

const firstLoadStep = {
  title: 'Let the list load, then save favourites',
  body: 'The first sign-in downloads the channel list and the guide, which can take a minute or two. Open a group, play a channel and star the ones you watch most so they sit at the top.',
};

const sharedRequirements = [
  'An active AeroIPTVs plan or free trial, with the login delivered to you on WhatsApp',
  'A stable internet connection (on a TV, a cable is better than Wi-Fi)',
  'Some free storage for a single player app',
];

const sharedFixes = [
  {
    q: 'The app rejects my login',
    a: 'Type the details by hand instead of pasting. Look for capital letters, a zero where you typed the letter O, and make sure the server address starts with “http://” and ends with its port. Still refused? Send a screenshot through the [contact page](/contact/).',
  },
  {
    q: 'Channels freeze or buffer',
    a: 'Restart the device and the router, plug in a cable if you can and pause big downloads. Also confirm that you stay within the screen count of [your plan](/pricing/). The [buffering guide](/blog/fix-iptv-buffering/) lists every check.',
  },
  {
    q: 'The programme guide is empty',
    a: 'Guide data sometimes lands a few minutes after the first sign-in. If it stays blank, look for “Refresh EPG” or “Update guide” in the player settings, or read the [blank guide fix](/support/troubleshooting/#blank-guide).',
  },
];

const deviceGuides = {
  firestick: {
    intro:
      'A Fire TV Stick can turn nearly any HDMI television into an AeroIPTVs screen. Install a single player from the Amazon Appstore, enter your [login](/support/getting-started/#login-details) one time, and your channels wait for you each time the TV comes on.',
    requirements: ['A Fire TV Stick, Fire TV Cube or Fire TV Edition television signed in to an Amazon account'],
    steps: [
      { title: 'Open Find, then Search', body: 'On the Fire TV home screen, move to Find and choose Search. Or hold the microphone button on the remote and say the name of the player our team gave you.' },
      { title: 'Get the player', body: 'Open its page and press Get or Download. Wait for the button to change to Open. Unsure which player to pick? [Ask us](/contact/) before you install anything.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The player lags or closes by itself', a: 'Go to Settings, Applications, Manage Installed Applications, pick the player, then Clear cache and Force stop. Restart from Settings, My Fire TV, Restart. A stick that is almost full is the usual cause, so delete apps you do not use.' },
    ],
  },
  'android-tv': {
    intro:
      'Android TV and Google TV sets, Chromecast with Google TV and the NVIDIA Shield all take players from Google Play. Once signed in, it behaves like a built-in TV app, and the same login also runs on [Android phones](/installation/android/).',
    requirements: ['An Android TV or Google TV device signed in to a Google account'],
    steps: [
      { title: 'Start Google Play', body: 'On Google TV, open the Apps tab and select Search for apps. On older Android TV models, open the Play Store from the row of apps.' },
      { title: 'Install the player', body: 'Search for the player our team recommended (see [getting started](/support/getting-started/)), choose Install, then Open.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The app stops at its splash screen', a: 'Open Settings, Apps, choose the player and clear cache and storage. Restart from Settings, System, Restart, then sign in again.' },
    ],
  },
  'samsung-tv': {
    intro:
      'Samsung Smart TVs use Tizen and include an app store with several IPTV players. Some let you type your AeroIPTVs login on the TV; others display a device code that you activate on the player’s website. [LG owners](/installation/lg-tv/) follow a very similar route.',
    requirements: ['A Samsung Smart TV (Tizen) connected to the internet and signed in to a Samsung account'],
    steps: [
      { title: 'Go to Apps in Smart Hub', body: 'Press Home on the remote, choose Apps and use the magnifier to search for the player our team named.' },
      { title: 'Install and launch', body: 'Select Install, then Open. If the app shows a device ID or MAC address instead of a login form, write it down for the next step.' },
      { title: 'Activate the TV or sign in', body: 'For apps with a device code, open the player’s website on a phone or PC, enter the code and add your M3U link or Xtream details there. Other apps take the login directly on the TV. You may also send the code to the [team](/contact/) so they can check it.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The player is missing from the store', a: 'App lists change with country and model year. Ask for an alternative that runs on your TV, or put a [Firestick](/installation/firestick/) in an HDMI port as an easy workaround.' },
    ],
  },
  'lg-tv': {
    intro:
      'LG TVs run webOS and the LG Content Store. Install a player from there and AeroIPTVs streams on the TV with no extra box. The steps are close to those for [Samsung TVs](/installation/samsung-tv/).',
    requirements: ['An LG Smart TV (webOS) with an internet connection'],
    steps: [
      { title: 'Open the LG Content Store', body: 'Press Home on the Magic Remote and open the LG Content Store (labelled Apps on some models).' },
      { title: 'Find the player', body: 'Search for the player we suggested, choose Install and launch it from the home bar when it finishes.' },
      { title: 'Register the TV or sign in', body: 'If the app shows a MAC address or device key, register it on the player’s website together with your playlist. If not, enter your login on the TV.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'Fast sport looks choppy', a: 'Switch off TruMotion (motion smoothing) in the picture menu and use a network cable if you can. The [buffering guide](/blog/fix-iptv-buffering/) explains why a cable is steadier.' },
    ],
  },
  'apple-tv': {
    intro: 'On Apple TV, AeroIPTVs plays inside an App Store player that you control with the Siri Remote, which makes for a tidy living-room setup. Other screens are covered in the [setup guides](/installation/).',
    requirements: ['An Apple TV HD or Apple TV 4K on a current version of tvOS'],
    steps: [
      { title: 'Launch the App Store', body: 'On the home screen, open the App Store and select Search.' },
      { title: 'Download the player', body: 'Look up the player we named, choose Get and open it once the download is done.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The app will not open after a tvOS update', a: 'Hold the TV button and choose Restart, or use Settings, System, Restart. If it still fails, remove and reinstall the app and [let us know](/contact/) if it comes back.' },
    ],
  },
  mag: {
    intro:
      'MAG boxes need no apps. They load AeroIPTVs from a portal that identifies the box by its MAC address. We attach the box to your plan and send a [portal address](/support/getting-started/#login-details) for the settings menu.',
    requirements: ['A MAG box connected to the TV and the internet', 'The MAC address on the label under the box (normally beginning 00:1A:79)'],
    steps: [
      { title: 'Send us the MAC address', body: 'Message the MAC address from the label [on WhatsApp](/contact/). We link it to your plan and answer with your portal URL.' },
      { title: 'Open the portal settings', body: 'On the box, choose Settings, System settings, Servers, Portals.' },
      { title: 'Add the portal', body: 'Call Portal 1 “AeroIPTVs”, type the portal URL exactly as we sent it and press OK.' },
      { title: 'Restart the box', body: 'Select Restart portal, or unplug the box for ten seconds. Your channel list loads during start-up.' },
    ],
    troubleshooting: [
      { q: '“Authentication failed” appears at boot', a: 'Compare the MAC address you sent with the label character by character, check the portal URL for typing mistakes and restart. The [login help](/support/getting-started/#login-details) explains portals.' },
    ],
  },
  iphone: {
    intro: 'With an App Store player, AeroIPTVs follows your iPhone or iPad from the kitchen to the garden, or to a hotel abroad. At home it works well alongside [Apple TV](/installation/apple-tv/).',
    requirements: ['An iPhone or iPad on a recent iOS or iPadOS'],
    steps: [
      { title: 'Install a player', body: 'Open the App Store, search for the player we recommended and tap Get.' },
      loginStep,
      firstLoadStep,
      { title: 'Optional: show it on the TV', body: 'Most players support AirPlay. Tap the AirPlay icon in the app, or open Control Center and choose Screen Mirroring.' },
    ],
    troubleshooting: [
      { q: 'Video stops on mobile data', a: 'Open Settings, Mobile Data (Cellular) and allow the player to use data. Live TV uses a lot, so the [buffering guide](/blog/fix-iptv-buffering/) shows how to keep it down.' },
    ],
  },
  android: {
    intro: 'Google Play offers many IPTV players for Android phones and tablets, so AeroIPTVs can travel with you wherever there is a [stable connection](/blog/fix-iptv-buffering/).',
    requirements: ['An Android phone or tablet with Google Play'],
    steps: [
      { title: 'Install a player', body: 'Open Google Play, search for the player we suggested and tap Install.' },
      loginStep,
      firstLoadStep,
      { title: 'Optional: cast to the TV', body: 'If the player supports Chromecast, tap the cast icon while a channel plays to send it to your TV.' },
    ],
    troubleshooting: [
      { q: 'Playback stops when the screen turns off', a: 'Open Settings, Apps, your player, Battery and allow unrestricted background use.' },
    ],
  },
  windows: {
    intro: 'On Windows, use an IPTV player from the Microsoft Store or open your playlist in a media player such as VLC. The [Mac guide](/installation/mac/) is almost the same.',
    requirements: ['A PC running Windows 10 or 11'],
    steps: [
      { title: 'Pick a player', body: 'Install the IPTV player we suggested from the Microsoft Store, or get VLC from its official website.' },
      { title: 'Load the playlist', body: 'In an IPTV player, sign in as in the next step. In VLC, open Media, Open Network Stream, paste your [M3U link](/support/getting-started/#login-details) and press Play.' },
      loginStep,
      { title: 'Browse your channels', body: 'In VLC, press Ctrl + L to show the whole playlist. A dedicated IPTV player adds groups, favourites and the guide.' },
    ],
    troubleshooting: [
      { q: 'VLC only plays one channel', a: 'Open View, Playlist (Ctrl + L) to see every channel and switch between them.' },
    ],
  },
  mac: {
    intro: 'On a Mac, watch AeroIPTVs in a native Mac App Store player or load the playlist in VLC, the same way as on a [Windows PC](/installation/windows/).',
    requirements: ['A Mac on a recent version of macOS'],
    steps: [
      { title: 'Pick a player', body: 'Install the player we named from the Mac App Store, or download VLC from its official site.' },
      { title: 'Load the playlist', body: 'In an IPTV player, enter your login. In VLC, choose File, Open Network, paste your [M3U link](/support/getting-started/#login-details) and click Open.' },
      loginStep,
      { title: 'Browse your channels', body: 'In VLC, open Window, Playlist to list every channel. Dedicated players add groups, favourites and the guide.' },
    ],
    troubleshooting: [
      { q: 'macOS blocks the app', a: 'Apps from outside the App Store may need approval in System Settings, Privacy & Security. Download only from the App Store or the developer’s own website, and [ask us](/contact/) if in doubt.' },
    ],
  },
};

const relatedMap = {
  firestick: ['android-tv', 'samsung-tv', 'lg-tv'],
  'android-tv': ['firestick', 'android', 'samsung-tv'],
  'samsung-tv': ['lg-tv', 'firestick', 'android-tv'],
  'lg-tv': ['samsung-tv', 'firestick', 'android-tv'],
  'apple-tv': ['iphone', 'mac', 'firestick'],
  mag: ['android-tv', 'firestick', 'samsung-tv'],
  iphone: ['apple-tv', 'android', 'mac'],
  android: ['android-tv', 'iphone', 'windows'],
  windows: ['mac', 'android', 'firestick'],
  mac: ['windows', 'iphone', 'apple-tv'],
};

export const guides = devices
  .filter((d) => d.supported && deviceGuides[d.slug])
  .map((d) => {
    const g = deviceGuides[d.slug];
    return {
      slug: d.slug,
      device: d,
      title: `How to install IPTV on ${d.name}`,
      intro: g.intro,
      requirements: [...sharedRequirements, ...g.requirements],
      steps: g.steps,
      troubleshooting: [...g.troubleshooting, ...sharedFixes],
      faq: [
        {
          q: `Which player is best for ${d.short}?`,
          a: 'Players change often, so the [AeroIPTVs team](/contact/) tells you which one runs well on your exact model right now. Just ask on WhatsApp.',
        },
        {
          q: `Does one plan also cover my other screens besides ${d.short}?`,
          a: 'Yes. Put the player on every device you own. How many may stream together depends on the [screens in your plan](/pricing/).',
        },
      ],
      related: (relatedMap[d.slug] || []).filter((s) => deviceGuides[s]),
    };
  });

export const getGuide = (slug) => guides.find((g) => g.slug === slug);
