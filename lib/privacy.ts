import { asset } from "@/lib/asset"

/*
  The privacy policies for everything the studio ships, published at
  /privacy/<slug>/. The Chrome Web Store and Google Play listings link to
  these pages, so their addresses must never change, and they must keep
  working whatever happens to the rest of the site. That is why the pages
  under app/privacy import nothing from the studio-file design.

  Text can carry links written as [label](https://...).

  Each policy was checked against the shipped code on 28 November 2026:
  AdBlock Pro 2.2.0, AI Tab Grouper Pro 3.0.0, Indie Radar 1.0.0 and
  Fling It 1.2.1. When a new version changes what is stored or sent,
  update the policy and its date before that version goes out.
*/

export type Block = { p: string } | { list: string[] } | { table: { head: [string, string]; rows: [string, string][] } }

export type PolicySection = { heading: string; blocks: Block[] }

export type Policy = {
  slug: string
  product: string
  kind: string
  updated: string
  /** A note under the date, e.g. which version it applies from. */
  scope?: string
  icon: string
  /** The colour of the product's divider on the main site. */
  tab: { color: string; ink: string }
  store: { label: string; href: string }
  sections: PolicySection[]
}

export const contactEmail = "ciclentiu@gmail.com"

const EXTENSION_TAB = { color: "#8272ad", ink: "#fbf7ef" }

export const policies: Policy[] = [
  {
    slug: "fling-it",
    product: "Fling It",
    kind: "Android game",
    updated: "28 November 2026",
    scope: "Applies from version 1.2.0",
    icon: asset("/images/fling-it/icon.png"),
    tab: { color: "#e2c255", ink: "#1d1b19" },
    store: { label: "Fling It on Google Play", href: "https://play.google.com/store/apps/details?id=com.flingit.app" },
    sections: [
      {
        heading: "In short",
        blocks: [
          {
            p: "Fling It (“the app”) is developed by Cycle’s Studios (“we”, “us”). This policy explains what information the app uses, why, and the choices you have. The app has no accounts and we run no servers of our own. It shows ads through Google AdMob and sells optional in-app items through Google Play, which are verified by RevenueCat. Those services receive some technical information, described below.",
          },
        ],
      },
      {
        heading: "Information stored on your device",
        blocks: [
          {
            p: "The app saves your game progress on your own device, using local storage: your level, in-game currencies, unlocked planets, upgrades and characters, settings, daily challenge and daily spin state, how many reward ads you have watched today, and the IDs of purchases already delivered (so that a purchase is never applied twice). This data stays on your device. Uninstalling the app or clearing its storage deletes it.",
          },
        ],
      },
      {
        heading: "Advertising (Google AdMob)",
        blocks: [
          {
            p: "The app shows ads using Google AdMob, a service of Google. Some ads are optional reward ads that you choose to watch; others may appear between runs unless you buy Remove Ads. To show and measure ads and to prevent fraud, the Google Mobile Ads SDK collects the following and shares it with Google: your device’s advertising ID and app set ID, your IP address (which can be used to estimate your general location), your interactions with the app and with ads (such as app launches, taps and video views), and diagnostic information about app and SDK performance. On Android versions that have them, the SDK may also use Android’s Privacy Sandbox ad features (Topics and Attribution), which you can manage in your device’s ad privacy settings. This data is encrypted in transit.",
          },
          {
            p: "If you are in the European Economic Area, the United Kingdom or Switzerland, the app asks for your consent before personalised ads are shown, using Google’s consent tool, and you can change your choice at any time in the game’s Settings under Privacy settings. Wherever you are, you can reset or delete your device’s advertising ID, or opt out of personalised ads, in your device settings (usually Settings > Google > Ads, or Settings > Privacy > Ads).",
          },
          {
            p: "[How Google uses information from apps that use its services](https://policies.google.com/technologies/partner-sites) · [Google Privacy Policy](https://policies.google.com/privacy)",
          },
        ],
      },
      {
        heading: "In-app purchases (Google Play and RevenueCat)",
        blocks: [
          {
            p: "Purchases are processed by Google Play. We never see or store your payment card or billing details. To confirm that a purchase is genuine, deliver it, and restore it (for example Remove Ads on a new phone), the app uses RevenueCat, a purchase validation service. RevenueCat receives the purchase details (product, transaction ID, purchase date, price and currency), a random anonymous user ID created on your device, and basic device and app information such as the operating system, app version and country. RevenueCat processes this information on our behalf. [RevenueCat’s privacy policy](https://www.revenuecat.com/privacy)",
          },
        ],
      },
      {
        heading: "Internet access",
        blocks: [
          {
            p: "The app uses the internet only to load ads, to show the consent form, and to process and verify purchases. All game content is included in the app, and the game can be played offline.",
          },
        ],
      },
      {
        heading: "Third parties",
        blocks: [
          {
            p: "The app works with these service providers: Google AdMob (advertising) and Google Play Billing (payments), both provided by Google LLC, and RevenueCat (purchase validation), provided by RevenueCat, Inc. We do not sell your personal information and we do not share it with anyone else.",
          },
        ],
      },
      {
        heading: "Legal bases (EEA, UK and Switzerland)",
        blocks: [
          {
            p: "Personalised ads are shown only with your consent. Non-personalised ads, ad measurement and fraud prevention rely on our legitimate interest in funding a free game. Purchase validation and delivery are necessary to perform our contract with you when you buy an item.",
          },
        ],
      },
      {
        heading: "Children",
        blocks: [
          {
            p: "Fling It is intended for users aged 13 and over and is not directed at children under 13. We do not knowingly collect personal information from children under 13. If you believe a child under 13 has used the app, contact us and we will help remove any related data.",
          },
        ],
      },
      {
        heading: "Data retention",
        blocks: [
          {
            p: "Game data stays on your device until you delete it. RevenueCat keeps purchase records for as long as they are needed to restore purchases and to meet accounting obligations. Google keeps advertising data according to its own policies.",
          },
        ],
      },
      {
        heading: "Your rights",
        blocks: [
          {
            p: "Depending on where you live, you may have the right to access, correct or delete your personal data, to object to its use, and to withdraw your consent. You can withdraw ad consent at any time in the game’s Settings under Privacy settings. To ask us to delete the purchase records that RevenueCat holds for you, email us with your Google Play order number (it starts with GPA.) and we will delete them within 30 days. Advertising data held by Google can be managed through your Google account and your device’s ad settings.",
          },
        ],
      },
      {
        heading: "Changes to this policy",
        blocks: [
          {
            p: "When the way the app handles information changes, we will update this policy and its date before releasing that version, and update the Data safety section of our Google Play listing to match.",
          },
        ],
      },
    ],
  },
  {
    slug: "adblock-pro",
    product: "AdBlock Pro",
    kind: "Chrome extension",
    updated: "28 November 2026",
    icon: asset("/images/extensions/adblock-pro-logo.png"),
    tab: EXTENSION_TAB,
    store: {
      label: "AdBlock Pro on the Chrome Web Store",
      href: "https://chromewebstore.google.com/detail/adblock-pro-%E2%80%94-advanced-ad/klpcajkjnlgfnjkhndbcjiahoceehhff",
    },
    sections: [
      {
        heading: "In short",
        blocks: [
          {
            p: "AdBlock Pro does not collect, sell or share your browsing data. Filtering happens entirely on your own device. The only thing that leaves your browser is a regular check with ExtensionPay, the service that runs Pro subscriptions, and that check carries a random ID for your installation and nothing about the sites you visit.",
          },
        ],
      },
      {
        heading: "What AdBlock Pro stores on your device",
        blocks: [
          { p: "All of the following is kept in your browser’s local storage, on your device only. None of it is sent anywhere." },
          {
            list: [
              "Your settings: which filters are enabled, the blocking mode, badge and logging preferences",
              "Your per-site pause list (whitelist) and any custom filter rules you write",
              "Block counters: how many ads and trackers have been blocked, per tab and in total",
              "The block log: a rolling list of at most 500 recently blocked items, each with its address, the site it was on, what kind of item it was and when",
              "Your Pro status, and the email address of your Pro account if you have one, so the extension can show which account is active",
            ],
          },
          { p: "You can erase all of it at any time from Settings → Advanced → Reset, or by removing the extension." },
        ],
      },
      {
        heading: "What AdBlock Pro sends off your device",
        blocks: [
          {
            p: "Subscriptions and free trials are run by ExtensionPay (extensionpay.com), which takes payments through Stripe. On every plan, free included, the extension checks in with ExtensionPay:",
          },
          {
            list: [
              "The first time it checks, ExtensionPay gives your installation a random ID. After that, about every six hours and sometimes when you open the popup, the extension asks whether that ID has an active Pro subscription or trial.",
              "These requests contain the random ID and nothing else: no addresses, no page contents, no site names, no block counts and no history. Like any request on the internet, they reach ExtensionPay with your IP address.",
              "If you start a trial or subscribe, you give your email address and payment details to ExtensionPay and Stripe directly, on their own pages. AdBlock Pro never sees, receives or stores your payment card details.",
            ],
          },
          {
            p: "Apart from that check, the extension makes no network requests of its own. There is no telemetry, no analytics SDK, no remote filter-list downloads and no web fonts.",
          },
          {
            p: "Their policies apply to the data you give them: [ExtensionPay](https://extensionpay.com/privacy) and [Stripe](https://stripe.com/privacy).",
          },
        ],
      },
      {
        heading: "What it reads on the pages you visit",
        blocks: [
          {
            p: "Ads, trackers and anti-adblock scripts appear on any site, so AdBlock Pro works on any site. Network filtering is done by Chrome itself from the extension’s rule lists, so the extension doesn’t see those requests one by one. On the page, its scripts hide ad elements, skip YouTube ads and stop anti-adblock walls. When they remove something, they note its address in the block log on your device. Page content is never sent anywhere or kept beyond that.",
          },
        ],
      },
      {
        heading: "Why AdBlock Pro requests the permissions it does",
        blocks: [
          {
            table: {
              head: ["Permission", "Why"],
              rows: [
                ["Access to all websites", "To filter ads, trackers and anti-adblock scripts on whatever site you open"],
                ["declarativeNetRequest", "Chrome’s built-in filtering engine, which applies the filter rules"],
                ["declarativeNetRequestFeedback", "To count how many requests the rules blocked on each tab"],
                ["storage", "To keep your settings, counters and block log on your device"],
                ["tabs, webNavigation", "To reset a tab’s counter when you go to a new page and show the right count for the page you’re on"],
                ["alarms", "To re-check filter rules and your Pro status on a schedule"],
              ],
            },
          },
        ],
      },
      {
        heading: "Data we do not collect",
        blocks: [
          {
            p: "AdBlock Pro does not collect or send browsing history, page contents, search terms, form data, passwords, location, or anything that identifies you beyond the Pro account email described above. We do not sell or share data with anyone, and there is no advertising or “acceptable ads” programme.",
          },
        ],
      },
      {
        heading: "Children",
        blocks: [{ p: "AdBlock Pro is not directed at children under 13 and does not knowingly collect information from them." }],
      },
      {
        heading: "Changes",
        blocks: [
          {
            p: "If this policy changes in a way that matters, the updated version will be published on this page with a new date. Continued use after an update means you accept it.",
          },
        ],
      },
    ],
  },
  {
    slug: "ai-tab-grouper-pro",
    product: "AI Tab Grouper Pro",
    kind: "Chrome extension",
    updated: "28 November 2026",
    icon: asset("/images/extensions/tab-grouper-logo.png"),
    tab: EXTENSION_TAB,
    store: {
      label: "AI Tab Grouper Pro on the Chrome Web Store",
      href: "https://chromewebstore.google.com/detail/ai-tab-grouper-pro/ggodahlklmpabghiadjdfoaieidpklhg",
    },
    sections: [
      {
        heading: "Overview",
        blocks: [
          {
            p: "Cycle’s Studios (“we”, “our”, “us”) makes the AI Tab Grouper Pro browser extension. This policy explains how the extension handles information when you use it. It is built to work without collecting or sending your personal data: there is no account, no server of ours and no analytics.",
          },
        ],
      },
      {
        heading: "What the extension reads",
        blocks: [
          {
            p: "To sort your tabs into groups, the extension reads the titles and addresses of the tabs you have open. That happens inside your browser. The AI Group feature uses the AI model built into Chrome (Gemini Nano) when your browser has it, so the tab titles it looks at go to a model running on your own computer, not to a server. We never see your tabs or your browsing.",
          },
        ],
      },
      {
        heading: "What it stores on your device",
        blocks: [
          { p: "The extension keeps the following in Chrome’s local storage, on your device only:" },
          {
            list: [
              "Your settings and preferences",
              "Sessions you save: the titles and addresses of those tabs, and their group names",
              "Focus and time data: time spent in each tab group, the hours you open tabs, recent grouping history, weekly snapshots, your focus goals and your distraction-block schedule",
              "Your Pro status and licence key",
            ],
          },
          { p: "This data stays on your device and is never sent to us or anyone else." },
        ],
      },
      {
        heading: "What leaves your device",
        blocks: [
          {
            list: [
              "The popup loads two typefaces from Google Fonts, so opening it sends a standard request to Google with your IP address and browser details. It contains nothing about your tabs. [Google Privacy Policy](https://policies.google.com/privacy)",
              "Clicking Upgrade opens a Stripe checkout page, described under Payments.",
            ],
          },
          { p: "Apart from these, the extension makes no network requests." },
        ],
      },
      {
        heading: "Payments",
        blocks: [
          {
            p: "Pro is optional. Payments are processed by Stripe on its own checkout page. Your card details go to Stripe; we never see or store them. After you pay, we receive the purchase confirmation and the email address you paid with, and we use them only to send your licence key, confirm the purchase and help if something goes wrong. You enter the key in the extension, which checks it on your device. Stripe handles your data under [its own privacy policy](https://stripe.com/privacy).",
          },
        ],
      },
      {
        heading: "Data sharing",
        blocks: [
          {
            p: "We do not sell, rent or share your personal data. Data is shared only when needed to process a payment through Stripe, or to comply with the law.",
          },
        ],
      },
      {
        heading: "Your control",
        blocks: [
          {
            list: [
              "You can remove the extension at any time, which deletes everything it stored",
              "You can clear its stored data from your browser’s settings",
            ],
          },
        ],
      },
      {
        heading: "Children",
        blocks: [{ p: "AI Tab Grouper Pro is not directed at children under 13 and does not knowingly collect information from them." }],
      },
      {
        heading: "Changes to this policy",
        blocks: [{ p: "We may update this policy from time to time. Any changes will appear on this page with a new date. By using AI Tab Grouper Pro, you agree to this policy." }],
      },
    ],
  },
  {
    slug: "indie-radar",
    product: "Indie Radar",
    kind: "Chrome extension",
    updated: "28 November 2026",
    icon: asset("/images/extensions/indie-radar-logo.png"),
    tab: EXTENSION_TAB,
    store: { label: "Indie Radar on the Chrome Web Store", href: "https://chromewebstore.google.com/detail/indie-radar/lajdnbaikpkfogoiingibfmkmajbneml" },
    sections: [
      {
        heading: "Overview",
        blocks: [
          { p: "Indie Radar is a browser extension that shows Steam pricing and competition data. It runs entirely inside your browser." },
          {
            p: "There is no Indie Radar server. No account, no sign-up, no analytics, no tracking and no telemetry of any kind. Nothing you do in this extension is sent to the developer.",
          },
        ],
      },
      {
        heading: "What the extension stores",
        blocks: [
          {
            p: "Everything below is stored locally on your computer, in your browser’s extension storage and IndexedDB. None of it leaves your machine.",
          },
          {
            table: {
              head: ["Data", "Why"],
              rows: [
                ["Your SteamID64", "To look up your public Steam wishlist"],
                ["Your wishlist contents (app IDs)", "To show and price-track those games"],
                ["Game data: names, prices, discounts, genres, release dates, review and player counts", "The core feature"],
                ["Price history (timestamped observations)", "Steam publishes no price history, so Deal Quality is built from what the extension records itself"],
                ["Your settings", "To remember your preferences"],
                ["Pro status: whether Pro is unlocked, and since when", "So Pro stays unlocked in your browser"],
              ],
            },
          },
          {
            p: "Indie Radar never collects passwords, payment card details, browsing history, the contents of pages other than the Steam app IDs described below, your Steam credentials, or anything that identifies you beyond your public SteamID.",
          },
        ],
      },
      {
        heading: "What the extension sends, and to whom",
        blocks: [
          { p: "The extension contacts exactly two parties." },
          { p: "1. Valve (Steam), for game data. Indie Radar may contact these Steam services:" },
          {
            list: [
              "api.steampowered.com: live player counts and your public wishlist",
              "store.steampowered.com: prices, genres, release dates, reviews and tag search",
              "steamcommunity.com: Steam OpenID sign-in only",
            ],
          },
          {
            p: "These requests contain the game IDs being looked up and, for the wishlist, your public SteamID64. They are subject to [Valve’s Privacy Policy](https://store.steampowered.com/privacy_agreement/).",
          },
          {
            p: "Steam sign-in uses Steam’s standard OpenID flow. You sign in on Steam’s own page. Indie Radar never sees your Steam username or password; it receives only your public SteamID64 when Steam sends you back.",
          },
          {
            p: "2. Stripe, only if you buy Pro. Clicking Upgrade to Pro opens a Stripe checkout page in a new tab. Payment is handled entirely by Stripe; Indie Radar never sees or stores your card details. Stripe’s handling of your data is governed by [Stripe’s Privacy Policy](https://stripe.com/privacy).",
          },
          {
            p: "After payment, Stripe’s confirmation page links to your activation code. You enter the code in the extension, which checks it on your device and then remembers that Pro is unlocked. The extension does not ask for or store your email address.",
          },
        ],
      },
      {
        heading: "Reading Steam store pages",
        blocks: [
          {
            p: "When you open the extension popup and switch to This page mode, the extension reads the Steam store page in your active tab to collect the game IDs and titles shown on it, so it can price them.",
          },
          {
            list: [
              "It runs only when you open the popup. There is no background content script and nothing runs while you browse normally.",
              "It uses the activeTab permission, which grants access only to the tab you are on, only at the moment you use the extension.",
              "It reads only game IDs and titles, not form fields, cookies, credentials or other page content.",
              "It works only on store.steampowered.com.",
            ],
          },
        ],
      },
      {
        heading: "Permissions, and why each is needed",
        blocks: [
          {
            table: {
              head: ["Permission", "Why"],
              rows: [
                ["storage, unlimitedStorage", "Keep the local cache of game data, price history and settings"],
                ["alarms", "Run the hourly price refresh that powers drop alerts"],
                ["identity", "Steam OpenID sign-in"],
                ["notifications", "Show a notification when a wishlisted game drops in price"],
                ["activeTab, scripting", "Read game IDs from the Steam page you are viewing, when you open the popup"],
                ["Steam host access", "Fetch prices, reviews, player counts and your wishlist; verify sign-in"],
              ],
            },
          },
        ],
      },
      {
        heading: "Your data, your control",
        blocks: [
          {
            list: [
              "See what is stored: Setup tab → Data & cache",
              "Delete cached data: Setup tab → Clear cached data",
              "Sign out: Setup tab → Sign out",
              "Remove everything: uninstalling the extension deletes all of its local storage",
            ],
          },
          { p: "Because there is no server, there is no account to close and no copy of your data held anywhere for us to delete." },
        ],
      },
      {
        heading: "Children",
        blocks: [{ p: "Indie Radar is not directed at children under 13 and collects no information from them." }],
      },
      {
        heading: "Changes to this policy",
        blocks: [{ p: "If this policy changes, the date above will change and the revised policy will be published at this same address." }],
      },
    ],
  },
]

export const policyBySlug = (slug: string) => policies.find((p) => p.slug === slug)

/** A policy's page, with the GitHub Pages base path. */
export const policyHref = (slug: string) => asset(`/privacy/${slug}/`)
