import { asset } from "@/lib/asset"
import { announcements, archiveProjects, extensions, flingIt, jamStory, releasedGames, studioStats, sundown2, type Game } from "@/lib/projects"

/*
  Everything the studio file says, in one place. Game, tool and archive data
  comes from lib/projects.ts; this file adds the sections and the words around
  them. Every image is the developer's own art or an in-game screenshot.
*/

export const studioEmail = "ciclentiu@gmail.com"
export const links = {
  itch: "https://cycle01.itch.io",
  x: "https://twitter.com/cycledadev",
  youtube: "https://youtube.com/@cycle01",
  github: "https://github.com/Cycle01",
  steam: "https://store.steampowered.com/app/3973560/Moonfall_Protocol/",
}

/* ── Sections: one divider tab each, in reading order ─────────────────────── */

export interface Section {
  id: string
  /** Label printed on the divider tab. */
  tab: string
  title: string
  /** One line under the title. */
  dek: string
  /** Card-stock colour of the divider, and the ink printed on it. */
  color: string
  ink: string
}

const LIGHT = "#fbf8f1"
const DARK = "#1f1c19"

export const sections: Section[] = [
  { id: "now", tab: "Now", title: "Now building", dek: "Secrets of Sundown 2", color: "#c9503f", ink: LIGHT },
  { id: "games", tab: "Games", title: "Games", dek: "Seven released, two in the works", color: "#dd9142", ink: DARK },
  { id: "fling-it", tab: "Fling It", title: "Fling It", dek: "My first mobile game, out now", color: "#e2c255", ink: DARK },
  { id: "stills", tab: "Photos", title: "Photos", dek: "Screenshots from my games", color: "#89a663", ink: DARK },
  { id: "archive", tab: "Archive", title: "Archive", dek: "Small things I made for fun", color: "#4f948e", ink: LIGHT },
  { id: "jams", tab: "Jams", title: "Game jams", dek: "ROG Challenge 2024 and 2026", color: "#5c87b9", ink: LIGHT },
  { id: "tools", tab: "Tools", title: "Tools", dek: "Chrome extensions I made for myself", color: "#8272ad", ink: LIGHT },
  { id: "about", tab: "About", title: "About", dek: "A bit about me", color: "#d08da0", ink: DARK },
  { id: "news", tab: "Notes", title: "Notes", dek: "Updates from me", color: "#a29c92", ink: DARK },
  { id: "for-mom", tab: "For Mom", title: "For Mom", dek: "致妈妈", color: "#a4302a", ink: "#f1cd75" },
  { id: "contact", tab: "Contact", title: "Contact", dek: "Say hi", color: "#3f6292", ink: LIGHT },
]

/** The cover is page 1, so section n starts on page n + 1. */
export function sectionInfo(id: string) {
  const index = sections.findIndex((s) => s.id === id)
  if (index < 0) throw new Error(`Unknown section: ${id}`)
  return { section: sections[index], number: index + 1, page: index + 2 }
}

export const totalPages = sections.length + 1

/* ── 1. Now building ────────────────────────────────────────────────────── */

const latest = announcements[0]

export const now = {
  title: sundown2.title,
  image: {
    src: asset("/images/studio/games/sos2-promo.webp"),
    srcSmall: asset("/images/studio/games/sos2-promo-sm.webp"),
    width: 1600,
    height: 800,
    alt: "Secrets of Sundown 2 promo art: the lookout tower and pines under a golden sky, a crow on the roof",
  },
  lead: "S2S. My most important project, and the biggest thing I've built. Bigger than Secrets of Sundown and Moonfall: Protocol.",
  body: [
    "The sequel to Secrets of Sundown, my psychological horror game set in the strange suburb of Sundown.",
    "It has my full attention right now. Everything else on this page, from the mobile game to the browser tools, keeps me sharp while Sundown 2 gets built properly.",
  ],
  facts: [...sundown2.facts, { label: "Release", value: "Not announced" }],
  quote: latest
    ? {
        text: "From now on, keep an eye out for regular S2S (Secrets of Sundown 2) updates. It's going to be the biggest thing I've made.",
        source: latest.title,
        date: latest.date,
      }
    : undefined,
  original: {
    title: sundown2.original.title,
    year: sundown2.original.year,
    rating: sundown2.original.rating,
    link: sundown2.original.link,
    image: asset("/images/studio/games/sos-key-sm.webp"),
  },
}

/* ── Image sizes (the game data only has paths) ─────────────────────────── */

const SIZES: Record<string, [number, number]> = {
  "secrets-of-sundown.webp": [1400, 418],
  "moonfall-protocol.webp": [920, 430],
  "ironmade-screenshot.webp": [1400, 700],
  "safe-place.webp": [1199, 602],
  "cyborgdash.webp": [315, 250],
  "thewaybackball.webp": [315, 250],
  "spidey-game.webp": [1280, 615],
  "finding-the-moose-man.webp": [1280, 615],
  "vore.webp": [1280, 721],
}

/** Width and height for one of the game or archive images. */
export function sizeOf(src: string): { width: number; height: number } {
  const [width, height] = SIZES[src.split("/").pop() ?? ""] ?? [1280, 720]
  return { width, height }
}

/* ── 2. Games ───────────────────────────────────────────────────────────── */

export interface LedgerEntry {
  game: Game
  /** Genre and platform, under the title. */
  kind: string
  /** The short line under the title. */
  note: string
  /** One plain sentence for the card. */
  summary: string
  /** Said plainly, for a game that didn't go to plan. */
  honest?: { title: string; text: string }
  action: { label: string; href: string }
}

const byTitle = (title: string) => {
  const g = releasedGames.find((x) => x.title === title)
  if (!g) throw new Error(`Unknown game: ${title}`)
  return g
}

const ledgerExtras: Record<string, Omit<LedgerEntry, "game" | "action">> = {
  "Secrets of Sundown": { kind: "Psychological horror · PC", note: "Rated 4.5/5 on itch.io", summary: "A first-person psychological horror game set in the strange suburb of Sundown." },
  "Moonfall: Protocol": {
    kind: "Co-op survival horror, 1 to 4 players · Steam",
    note: "No further updates planned",
    summary: "A co-op survival horror game for 1 to 4 players, set on a base on the moon.",
    honest: {
      title: "Why there are no more updates",
      text: "Moonfall: Protocol was released, but I didn't finish it the way I intended. When my final year of school began, I had to put my studies first, and the game wasn't the success I hoped for. It stays part of my history, and I'd rather be upfront with anyone thinking of playing it.",
    },
  },
  IronMade: { kind: "Medieval action · PC", note: "Rated 5.0/5 on itch.io", summary: "A nameless knight escapes a dungeon to find his daughter, Sara." },
  "Safe Place": { kind: "Puzzle, sci-fi · PC", note: "Five puzzles, and Bobbie, an AI companion", summary: "A time traveler stuck in a gray dimension full of patrolling robots." },
  CyborgDash: { kind: "Side-scroller · game jam", note: "6th nationally, ROG 20-Year Coding Challenge", summary: "Escape the ROG Citadel with stolen source code. Made in two weeks, during my finals." },
  "The Way Back Ball": { kind: "Physics platformer · browser", note: "Made in one day, 22nd of 100+ entries", summary: "Roll a lost ball back to its owner. Playable in the browser." },
}

/** Released games in the order they came out (same-year games keep their usual order). */
export const ledger: LedgerEntry[] = [...releasedGames]
  .sort((a, b) => Number(a.year) - Number(b.year))
  .map((game) => ({
    game,
    ...ledgerExtras[game.title],
    action: { label: game.store === "Steam" ? "View on Steam" : "Play on itch.io", href: game.link },
  }))

export const inTheWorks = [
  { title: "Secrets of Sundown 2", status: "In development", text: "The sequel to Secrets of Sundown.", see: "now" },
  {
    title: "Yours",
    status: "2027",
    text: "A first-person psychological horror game about friendship and obsession. You play as Maya, following her closest friend Amy on a quiet trip to the mountains.",
  },
] as { title: string; status: string; text: string; see?: string }[]

/* ── 3. Fling It ────────────────────────────────────────────────────────── */

export const fling = {
  ...flingIt,
  intro: [
    "Pull back, let go, and fling a tiny pixel-art astronaut as far as physics (and your upgrades) allow. Grab coins and gems on the way and spend them on upgrades.",
  ],
  story: [
    "I came up with the idea while talking to a friend, just before starting college, and I understood it would be a great time to start learning to develop mobile games and try this niche by releasing a simple mobile game.",
    "I want to explore this direction a lot more in the future.",
  ],
  bestRun: "30.0 km",
  facts: [
    { label: "Platform", value: "Android" },
    { label: "Built", value: "Solo" },
    { label: "Release", value: "Out now on Google Play" },
    { label: "My best run", value: "30.0 km" },
  ],
}

/* ── 5. Archive ─────────────────────────────────────────────────────────── */

export const archive = {
  intro:
    "Small projects I made for fun, to try out ideas. Click one to watch the clip.",
  tapes: archiveProjects,
}

/* ── 6. Game jams ───────────────────────────────────────────────────────── */

export const jams = {
  intro: "",
  record: jamStory.map((j) => {
    const g = byTitle(j.title)
    return { ...j, image: g.image, link: g.link, event: g.jam?.event ?? "" }
  }),
}

/* ── 7. Tools ───────────────────────────────────────────────────────────── */

export const tools = {
  intro:
    "I build Chrome extensions to solve my own problems. AdBlock Pro, AI Tab Grouper Pro and Indie Radar are live on the Chrome Web Store. I thought about what bothered me and realized we live in an era where we can solve our own problems, so I decided to fix them myself.",
  extensions,
}

/* ── 8. About ───────────────────────────────────────────────────────────── */

export const about = {
  greeting: "Hi, my name is Bogdan.",
  text: [
    "I'm the solo developer and the whole team behind Cycle's Studios. I design, code, come up with the ideas and style all my games, almost all of them in Unreal Engine 5. I've wanted to do this since I was a kid, because of my undying passion for games.",
    "Around 2022 I decided something needed to change. I had been making Roblox games and playing around in Unity for too long, and it was time for a bigger project. That's when I decided to work on Secrets of Sundown, and after months of learning and trying to apply it in real time, I finally made it.",
    "Of course there were challenges, and many difficult periods while I was working on this game, but that's another story.",
    "I started with smaller projects, and every release since has been a step up: better visuals, tighter mechanics, stronger atmosphere. As you've seen, I'm drawn to the classic horror atmosphere, and that's where I plan to keep developing and expanding.",
    "Lately I've been widening the net. I built my first mobile game, Fling It, and I've been experimenting with browser tools, with three Chrome extensions live on the Chrome Web Store, all while still working on S2S. I have many plans for future games, and I plan to return to the multiplayer horror genre soon.",
  ],
  facts: [
    { label: "Name", value: "Bogdan" },
    { label: "Known as", value: "Cycle01" },
    { label: "Role", value: "Solo developer, the whole team" },
    { label: "Engine", value: "Unreal Engine 5" },
    { label: "Experience", value: "4 years in Unreal Engine" },
    { label: "Top rated", value: `IronMade ${byTitle("IronMade").rating}
Secrets of Sundown ${byTitle("Secrets of Sundown").rating}` },
  ],
  stats: studioStats,
}

export interface Skill {
  name: string
  note?: string
}

export const skills = {
  intro:
    "I do everything myself, from concept art and level design to programming and sound. Four years in Unreal Engine so far, and still early days with Godot.",
  focus: "Specializing in psychological horror, atmospheric tension, and visceral medieval combat.",
  groups: [
    {
      title: "Engines",
      skills: [
        { name: "Unreal Engine", note: "4 years of experience" },
        { name: "UE5 Blueprints", note: "prototypes to releases" },
        { name: "Godot", note: "still early days" },
      ],
    },
    {
      title: "Languages",
      skills: [
        { name: "C++", note: "Sundown, IronMade, Moose Man" },
        { name: "C", note: "intermediate" },
        { name: "Python", note: "beginner" },
        { name: "GDScript" },
        { name: "HLSL / GLSL" },
      ],
    },
    {
      title: "Design",
      skills: [{ name: "Level Design" }, { name: "UI/UX Design" }, { name: "3D Modeling" }, { name: "VFX / Shaders" }],
    },
    {
      title: "Tools",
      skills: [
        { name: "Blender" },
        { name: "Substance Painter" },
        { name: "Character Creator", note: "characters" },
        { name: "iClone", note: "characters" },
        { name: "Marvelous Designer", note: "clothing" },
        { name: "Perforce / Git" },
        { name: "JIRA / Notion" },
      ],
    },
    {
      title: "Also shipping with",
      skills: [
        { name: "Chrome extensions (Manifest V3)", note: "three on the Web Store" },
        { name: "JavaScript" },
        { name: "HTML & CSS" },
        { name: "Mobile game dev", note: "Fling It" },
      ],
    },
  ] as { title: string; skills: Skill[] }[],
}

export const goals = {
  title: "Where Cycle's Studios is headed",
  intro:
    "Grow Cycle's Studios from a one-person studio into an independent studio people recognise.",
  list: [
    { zh: "拓展", title: "Develop more and extend", text: "Keep releasing games, on PC and on mobile, and keep building tools." },
    { zh: "氛围", title: "Improve the atmosphere", text: "Better lighting, sound and mood in every new game." },
    { zh: "宏大", title: "Make bigger things", text: "Take on bigger projects. Secrets of Sundown 2 is the biggest one yet." },
    { zh: "成长", title: "Grow", text: "Grow as a developer with each game, and grow Cycle's Studios with it." },
    { zh: "原创", title: "Own the idea", text: "Every game starts as my own idea." },
  ],
}

/* ── 9. Notes ───────────────────────────────────────────────────────────── */

export const notes = announcements

/* ── 10. For Mom ────────────────────────────────────────────────────────── */

export const forMom = {
  poem: ["但愿人长久", "千里共婵娟"],
  translation: "May we both stay well, and share the same bright moon, even a thousand miles apart.",
  poet: "Su Shi, 1076",
  text: [
    "My mom is spending a year in China. The red lanterns, the gold and the plum blossoms on this page are for her, a small way to keep her close while she's far away.",
    "Plum blossoms flower in the middle of winter, which feels right. Whenever I update this site, I think of her looking up at the same moon from the other side of the world.",
  ],
  signoff: { zh: "妈妈，一路平安", en: "Safe travels, Mom. See you when you're home." },
}

/* ── 11. Contact ────────────────────────────────────────────────────────── */

export const contact = {
  message:
    "If you want to work together, have feedback on one of my games or extensions, or just want to talk about game dev, write to me anytime.",
  elsewhere: [
    { label: "itch.io", handle: "cycle01", href: links.itch, what: "My PC games" },
    { label: "X", handle: "@cycledadev", href: links.x, what: "Progress and clips" },
    { label: "YouTube", handle: "@cycle01", href: links.youtube, what: "Videos" },
    { label: "Steam", handle: "Moonfall: Protocol", href: links.steam, what: "Store page" },
    { label: "GitHub", handle: "Cycle01", href: links.github, what: "Code" },
  ],
}
