import { asset } from "@/lib/asset"

/* Screenshots from the games, grouped by game. Generated from the store pages
   and the developer's own captures; the files live in public/images/shots. */

export interface Shot {
  src: string
  small: string
  width: number
  height: number
  alt: string
}

export interface ShotGroup {
  title: string
  slug: string
  year: string
  link?: string
  photos: Shot[]
}

const shot = (src: string, small: string, width: number, height: number, alt: string): Shot => ({ src: asset(src), small: asset(small), width, height, alt })

export const gallery: ShotGroup[] = [
  {
    title: "Secrets of Sundown 2",
    slug: "secrets-of-sundown-2",
    year: "In development",
    photos: [
      shot("/images/shots/secrets-of-sundown-2/01.webp", "/images/shots/secrets-of-sundown-2/01-sm.webp", 1600, 768, "The lookout tower and pines at sunrise, a character in a red shirt walking toward the houses"),
      shot("/images/shots/secrets-of-sundown-2/02.webp", "/images/shots/secrets-of-sundown-2/02-sm.webp", 1600, 768, "The lookout tower under a golden sky, its spotlight on"),
      shot("/images/shots/secrets-of-sundown-2/03.webp", "/images/shots/secrets-of-sundown-2/03-sm.webp", 1217, 894, "An orange house on a quiet street, the lookout tower above the trees behind it"),
      shot("/images/shots/secrets-of-sundown-2/04.webp", "/images/shots/secrets-of-sundown-2/04-sm.webp", 1600, 768, "Houses along an empty street in the low evening sun"),
      shot("/images/shots/secrets-of-sundown-2/05.webp", "/images/shots/secrets-of-sundown-2/05-sm.webp", 1600, 768, "Looking past the lookout tower toward the town and the hills"),
      shot("/images/shots/secrets-of-sundown-2/06.webp", "/images/shots/secrets-of-sundown-2/06-sm.webp", 1600, 768, "The town among the pines, seen from beside the lookout tower"),
    ],
  },
  {
    title: "Secrets of Sundown",
    slug: "secrets-of-sundown",
    year: "2025",
    link: "https://cycle01.itch.io/secrets-of-sundown",
    photos: [
      shot("/images/studio/games/sos-flashlight.webp", "/images/studio/games/sos-flashlight-sm.webp", 1920, 922, "A flashlight beam catches a bear at the edge of the forest at night"),
      shot("/images/studio/games/sos-day-tower.webp", "/images/studio/games/sos-day-tower-sm.webp", 1642, 771, "The lookout tower rising above the pines, mountains behind it"),
      shot("/images/studio/games/sos-dusk.webp", "/images/studio/games/sos-dusk-sm.webp", 1920, 922, "The lookout tower's cabin at dusk under pink clouds"),
      shot("/images/shots/secrets-of-sundown/01.webp", "/images/shots/secrets-of-sundown/01-sm.webp", 1600, 897, "A character in a red shirt on a suburban street at dusk"),
      shot("/images/shots/secrets-of-sundown/02.webp", "/images/shots/secrets-of-sundown/02-sm.webp", 1600, 900, "Driving at night, seen from inside the car"),
      shot("/images/shots/secrets-of-sundown/03.webp", "/images/shots/secrets-of-sundown/03-sm.webp", 1600, 896, "The inside of a supermarket"),
      shot("/images/shots/secrets-of-sundown/04.webp", "/images/shots/secrets-of-sundown/04-sm.webp", 1600, 899, "A worker in a hi-vis vest beside a brick building at night"),
      shot("/images/shots/secrets-of-sundown/05.webp", "/images/shots/secrets-of-sundown/05-sm.webp", 1600, 898, "A man standing by the road between houses at night"),
      shot("/images/shots/secrets-of-sundown/06.webp", "/images/shots/secrets-of-sundown/06-sm.webp", 1600, 894, "Houses with lit windows on a dark street"),
      shot("/images/shots/secrets-of-sundown/07.webp", "/images/shots/secrets-of-sundown/07-sm.webp", 1600, 902, "A supermarket car park at night"),
      shot("/images/shots/secrets-of-sundown/08.webp", "/images/shots/secrets-of-sundown/08-sm.webp", 1600, 897, "A house on fire at the end of the street"),
    ],
  },
  {
    title: "Moonfall: Protocol",
    slug: "moonfall-protocol",
    year: "2025",
    link: "https://store.steampowered.com/app/3973560/Moonfall_Protocol/",
    photos: [
      shot("/images/studio/games/moonfall-crew.webp", "/images/studio/games/moonfall-crew-sm.webp", 2400, 775, "Four astronauts in orange suits walk down a lit base corridor"),
      shot("/images/shots/moonfall-protocol/01.webp", "/images/shots/moonfall-protocol/01-sm.webp", 1600, 900, "A glowing blue portal at the end of a corridor"),
      shot("/images/shots/moonfall-protocol/02.webp", "/images/shots/moonfall-protocol/02-sm.webp", 1600, 900, "The landing platform outside the moon base"),
      shot("/images/shots/moonfall-protocol/03.webp", "/images/shots/moonfall-protocol/03-sm.webp", 1600, 900, "Inside the moon base"),
      shot("/images/shots/moonfall-protocol/04.webp", "/images/shots/moonfall-protocol/04-sm.webp", 1600, 900, "The spaceship cockpit"),
      shot("/images/shots/moonfall-protocol/05.webp", "/images/shots/moonfall-protocol/05-sm.webp", 1600, 900, "A pale figure standing in a dark doorway"),
      shot("/images/shots/moonfall-protocol/06.webp", "/images/shots/moonfall-protocol/06-sm.webp", 1600, 900, "A robot in a red-lit hangar"),
    ],
  },
  {
    title: "Safe Place",
    slug: "safe-place",
    year: "2025",
    link: "https://cycle01.itch.io/safe-place",
    photos: [
      shot("/images/shots/safe-place/01.webp", "/images/shots/safe-place/01-sm.webp", 1600, 897, "A red valve wheel lit by a flashlight"),
      shot("/images/shots/safe-place/02.webp", "/images/shots/safe-place/02-sm.webp", 1600, 875, "A patrolling robot at the end of a corridor"),
      shot("/images/shots/safe-place/03.webp", "/images/shots/safe-place/03-sm.webp", 1600, 891, "A large fan at the end of a concrete corridor"),
      shot("/images/shots/safe-place/04.webp", "/images/shots/safe-place/04-sm.webp", 1600, 875, "Spikes in a red fog"),
      shot("/images/shots/safe-place/05.webp", "/images/shots/safe-place/05-sm.webp", 1600, 878, "A box on a lit concrete wall"),
      shot("/images/shots/safe-place/06.webp", "/images/shots/safe-place/06-sm.webp", 1600, 843, "A figure standing next to a generator"),
    ],
  },
  {
    title: "IronMade",
    slug: "ironmade",
    year: "2024",
    link: "https://cycle01.itch.io/ironmade",
    photos: [
      shot("/images/shots/ironmade/01.webp", "/images/shots/ironmade/01-sm.webp", 1600, 800, "Fighting enemies in a dungeon"),
      shot("/images/shots/ironmade/02.webp", "/images/shots/ironmade/02-sm.webp", 1600, 900, "The knight in a dark forest at night"),
      shot("/images/shots/ironmade/03.webp", "/images/shots/ironmade/03-sm.webp", 1600, 899, "Talking to George in the forest"),
      shot("/images/shots/ironmade/04.webp", "/images/shots/ironmade/04-sm.webp", 1600, 900, "A lit path through the forest"),
    ],
  },
  {
    title: "CyborgDash",
    slug: "cyborgdash",
    year: "2026",
    link: "https://cycle01.itch.io/cyborgdash",
    photos: [
      shot("/images/shots/cyborgdash/01.webp", "/images/shots/cyborgdash/01-sm.webp", 1600, 786, "KAEL-7 running down a white corridor"),
      shot("/images/shots/cyborgdash/02.webp", "/images/shots/cyborgdash/02-sm.webp", 1600, 800, "The ROG information system screen"),
      shot("/images/shots/cyborgdash/03.webp", "/images/shots/cyborgdash/03-sm.webp", 1600, 900, "A giant gear on the wall"),
      shot("/images/shots/cyborgdash/04.webp", "/images/shots/cyborgdash/04-sm.webp", 1600, 902, "Climbing toward a bright light"),
      shot("/images/shots/cyborgdash/05.webp", "/images/shots/cyborgdash/05-sm.webp", 1600, 901, "Droids near a grid block"),
    ],
  },
  {
    title: "The Way Back Ball",
    slug: "the-way-back-ball",
    year: "2024",
    link: "https://cycle01.itch.io/thewaybackball",
    photos: [
      shot("/images/shots/the-way-back-ball/01.webp", "/images/shots/the-way-back-ball/01-sm.webp", 1600, 847, "Rolling the ball up a purple slope"),
      shot("/images/shots/the-way-back-ball/02.webp", "/images/shots/the-way-back-ball/02-sm.webp", 1600, 855, "Swinging hammers above the ball"),
      shot("/images/shots/the-way-back-ball/03.webp", "/images/shots/the-way-back-ball/03-sm.webp", 1223, 542, "Posts to jump across"),
      shot("/images/shots/the-way-back-ball/04.webp", "/images/shots/the-way-back-ball/04-sm.webp", 1600, 743, "A blue crowned character next to the ball"),
    ],
  },
]
