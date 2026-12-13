import { asset } from "@/lib/asset"

/*
  StageFlow, the HackStage 2026 project: everything its page and its Jams
  entry say. The words come from the team's pitch deck and from Bogdan; every
  picture is a screenshot of the live app or a slide of the deck.
*/

export const stageflowLinks = {
  live: "https://stageflow-rosy.vercel.app/live",
  liveLabel: "stageflow-rosy.vercel.app",
  code: "https://github.com/Cycle01/StageFlow",
}

/** One screen of the app, as a still. */
export interface AppScreen {
  src: string
  alt: string
}

const screen = (name: string, alt: string): AppScreen => ({
  src: asset(`/images/stageflow/screens/${name}.webp`),
  alt,
})

export const screens = {
  live: screen("live", "StageFlow's Live tab: the Beach, Please! aftermovie, tonight's line-up and what is playing now"),
  map: screen("map", "The map tab: the official NIBIRU 2026 map with walking minutes to each place"),
  crowd: screen("crowd", "The crowd tab: a heat map of the park, from lively to packed"),
  ai: screen("ai", "Ask StageFlow: the AI copilot, with questions to try"),
  wallet: screen("wallet", "The wallet: what is left of tonight's budget, and the festival bracelet"),
}

/** The Live tab at the height the app gets inside the iPhone (390 by 826), sharp. */
export const phoneStill = {
  src: asset("/images/stageflow/screens/live-phone@2x.webp"),
  alt: screens.live.alt,
}

export const stageflow = {
  title: "StageFlow",
  year: "2026",
  icon: asset("/images/stageflow/icon.webp"),
  event: "HackStage 2026",
  track: "Live & Festivals track",
  tagline: "Own the night. Skip the chaos.",
  intro: [
    "A two-sided, layered AI framework that lets big festivals improve both their business and the experience of the people there. It comes with a phone-to-phone mesh, AI for food and transport, a 3D map with the emergency exits, and more.",
    "We built it at HackStage 2026 as a team of four. The demo is set in the NIBIRU park in Costinești, with made-up festival data.",
  ],
  team: ["Bogdan", "Darius", "David", "Pana"],
  facts: [
    { label: "Made at", value: "HackStage 2026, Live & Festivals track" },
    { label: "Team", value: "Bogdan, Darius, David and Pana" },
    { label: "Runs on", value: "iOS, Android and the web" },
    { label: "Demo festival", value: "NIBIRU, Costinești" },
  ],
  /** The short version, for the Jams record. */
  entry: {
    event: "HackStage 2026 · Live & Festivals track",
    text: "A two-sided, layered AI framework for big festivals, built with my team. A phone-to-phone mesh for when the network dies, AI for food and transport, and a 3D map of the park with the emergency exits.",
    result: "Team of four",
    cover: {
      src: asset("/images/stageflow/deck-cover.webp"),
      width: 960,
      height: 540,
      alt: "The title slide of the StageFlow pitch deck: Own the night. Skip the chaos.",
    },
  },
}

/** A small coloured label, as on the deck's cards. */
export interface Chip {
  label: string
  color: string
}

const chip = {
  amber: "#f6c453",
  sky: "#72c8ee",
  mint: "#7fdca4",
  rose: "#ff7f9e",
  pink: "#ff9acb",
  lilac: "#c3a6ff",
}

/* ── The problem ────────────────────────────────────────────────────────── */

export const problem = {
  cards: [
    {
      chip: { label: "Queues", color: chip.amber },
      title: "You pick the stand, then wait 25 min",
      text: "No one knows which food or bar is fast right now, so everyone walks to the same three.",
    },
    {
      chip: { label: "Network", color: chip.sky },
      title: "The signal dies when the crowd peaks",
      text: "Headliner, rain, an incident at the barrier: exactly when people need information, mobile data and Wi-Fi collapse.",
    },
    {
      chip: { label: "Friends", color: chip.mint },
      title: "“Where are you?” with no signal",
      text: "Groups split between stages and cannot find each other again.",
    },
    {
      chip: { label: "Safety", color: chip.rose },
      title: "Help is somewhere on a PDF map",
      text: "Nearest medic, exit or water point is hard to find under stress, and organizer alerts reach no one.",
    },
  ] satisfies { chip: Chip; title: string; text: string }[],
}

/* ── For the crowd: the phone app ───────────────────────────────────────── */

export interface Feature {
  name: string
  title: string
  text: string[]
  screen: AppScreen
}

export const crowdSide: { intro: string; features: Feature[] } = {
  intro: "The app the crowd carries: five tabs, from the first set to the last shuttle home.",
  features: [
    {
      name: "Live",
      title: "What's on now",
      text: [
        "The line-up, what is playing on each stage, and the festival news. A ticker along the top carries the organizers' messages: free water, first aid, and who to call in an emergency.",
      ],
      screen: screens.live,
    },
    {
      name: "Map",
      title: "The real park, even offline",
      text: [
        "The official NIBIRU 2026 map with routes along the real walkways, walking minutes, and an optional 3D view. Routing runs on the phone (offline Dijkstra), from a festival pack cached on first launch.",
        "Emergency mode draws red routes to the nearest exit, plus medics, police, fire and stewards.",
      ],
      screen: screens.map,
    },
    {
      name: "Crowd",
      title: "Where it's packed",
      text: [
        "Crowd heat shows where it is packed now and later tonight. Queue reports take two taps, one per person per stand every 10 minutes.",
      ],
      screen: screens.crowd,
    },
    {
      name: "AI",
      title: "Ask like a friend, get an exact answer",
      text: [
        "“We are 4, one is vegan, we have 25 minutes”: in Romanian or English, typed or spoken. One Gemini call reads the intent. Python does the rest: a deterministic food solver and a capacity-aware ranker that uses live queues and walking time.",
        "The model never invents numbers. Prices, times, ids and sums come from festival data, and replies are rendered from templates. Unknown allergens are flagged “confirm at stand”, never called allergen-free, and emergency mode answers from rules, without the model.",
      ],
      screen: screens.ai,
    },
    {
      name: "Wallet",
      title: "A budget for the night",
      text: [
        "Load money on the festival bracelet with a card, Apple Pay or Google Pay, and see what's left on it, even offline. The best value for what you have left is ranked by price plus walking and queue time.",
      ],
      screen: screens.wallet,
    },
  ],
}

/* ── For the organizer: the control room ────────────────────────────────── */

export const organizerSide = {
  intro: "The other side is a web panel for the organizers. What they do there reaches every phone at the festival.",
  tools: [
    { label: "Surge", color: chip.amber, title: "Flag a stand as overloaded", text: "The AI stops recommending it and sends people to stands with room." },
    { label: "Flash offer", color: chip.mint, title: "−20% where it is quiet", text: "Fill empty stands in seconds. The offer shows up in the app and in AI answers." },
    { label: "Broadcast", color: chip.sky, title: "On every phone", text: "Announcements, schedule changes and safety messages on the Live ticker of every attendee." },
    { label: "AI-routed load", color: chip.pink, title: "Where the AI sent people", text: "How many people the AI sent to each stand in the last 10 minutes, next to its queue." },
    { label: "Queue reports", color: chip.lilac, title: "From the crowd", text: "Two-tap reports from attendees, one per person per stand every 10 minutes." },
    { label: "Rehearsal", color: chip.rose, title: "Ready for the stage", text: "Festival clock, load simulation and one-click demo reset. Sized for a 1080p projector." },
  ],
}

/* ── StageFlow Mesh ─────────────────────────────────────────────────────── */

export const mesh = {
  intro:
    "Messages hop phone to phone: queue reports, SOS requests and organizer alerts, and people walking across the park carry them to the next group.",
  results: [
    { value: "17", unit: "min", text: "for an organizer alert to reach all 60 phones, with zero network" },
    { value: "14", unit: "min", text: "to reach 90% of the crowd, with 5% of radio frames lost" },
  ],
  resultsNote:
    "From a simulation of 60 phones walking the real NIBIRU walkways with Wi-Fi down. It also runs between laptops on a local network, with no internet, and has 28 automated tests.",
  safety: [
    { title: "Signed with Ed25519.", text: "Only organizer phones can send alerts, so nobody can fake an evacuation." },
    { title: "Friend locations are end-to-end encrypted.", text: "Strangers relay them but cannot read them." },
    { title: "One vote per person.", text: "Queue estimates are the median of distinct reporters, so spam cannot move them." },
  ],
}

/* ── How it's built ─────────────────────────────────────────────────────── */

export const architecture = {
  src: asset("/images/stageflow/architecture.webp"),
  width: 1300,
  height: 490,
  alt: "The architecture slide from the deck. The phone app (Expo, React Native, TypeScript) talks HTTPS and JSON to the backend (Python, FastAPI on Railway), which uses Supabase and Google Gemini. The organizer panel (React, Vite, Tailwind) uses the same API. StageFlow Mesh connects to the app through a bridge, and the map is the official NIBIRU map with Three.js 3D.",
}

export const stack = [
  { label: "Phone app", value: "Expo, React Native and TypeScript, for iOS, Android and the web. Zustand, an offline festival pack and routing on the phone." },
  { label: "Backend", value: "Python and FastAPI on Railway: the food solver, the ranker, live state, queues, news and the organizer API." },
  { label: "Database", value: "Supabase (Postgres): festival data, queue reports, overrides and offers." },
  { label: "AI", value: "Google Gemini, one intent call per question, text and voice." },
  { label: "Organizer panel", value: "React, Vite and Tailwind, on the same API." },
  { label: "Mesh", value: "A peer-to-peer module over the local network (UDP), with a pluggable radio transport and Web Crypto." },
  { label: "Map", value: "The official NIBIRU map and its real walkways, with Three.js for 3D (Blender models)." },
]

export const dataNote =
  "Festival data in the demo (artists, vendors, prices, queues) is synthetic. StageFlow is not affiliated with any festival. The venue layout follows the public NIBIRU park map; map data © OpenStreetMap contributors (ODbL)."
