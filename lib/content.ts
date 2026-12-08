import type { StaticImageData } from "next/image";

import approach01 from "@/assets/images/approach-01.jpg";
import approach02 from "@/assets/images/approach-02.jpg";
import approach03 from "@/assets/images/approach-03.jpg";
import filmPoster from "@/assets/images/film-poster.jpg";
import heroImage from "@/assets/images/hero.jpg";
import inquiryImage from "@/assets/images/inquiry.jpg";
import interludeImage from "@/assets/images/interlude.jpg";
import studioImage from "@/assets/images/studio.jpg";
import work01 from "@/assets/images/work-01.jpg";
import work02 from "@/assets/images/work-02.jpg";
import work03 from "@/assets/images/work-03.jpg";
import work04 from "@/assets/images/work-04.jpg";
import work05 from "@/assets/images/work-05.jpg";
import work06 from "@/assets/images/work-06.jpg";
import work07 from "@/assets/images/work-07.jpg";
import work08 from "@/assets/images/work-08.jpg";

export const site = {
  name: "Vesper & Vine",
  monogram: "V&V",
  tagline: "Wedding photography & film",
  description:
    "Unhurried wedding photography and films for the quietly in love. Based in Santa Ynez, California, and available worldwide.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://vesperandvine.com",
  email: "hello@vesperandvine.com",
  phone: "+1 (805) 555-0134",
  location: "Santa Ynez, California",
  region: "California & worldwide",
  founded: "2016",
  copyrightYear: 2026,
  availability: "Booking late 2026 & 2027",
  responseTime: "Within two working days",
  hours: "Monday – Friday, 9–5 PT",
} as const;

export const nav = [
  { label: "Work", href: "#work" },
  { label: "Films", href: "#films" },
  { label: "Approach", href: "#approach" },
  { label: "Studio", href: "#studio" },
] as const;

export const hero = {
  image: heroImage,
  alt: "A bride and groom walking through the surf, the bride's long veil lifting in the wind",
  eyebrow: "Wedding photography & film — est. 2016",
  headline: ["The day,", "held", "still."],
  italicLine: 1,
  intro:
    "Unhurried photographs and films for people who would rather feel the day than perform it. Based in Santa Ynez, working wherever the light is good.",
  primaryCta: { label: "See the work", href: "#work" },
  secondaryCta: { label: "Begin an inquiry", href: "#inquire" },
  meta: [
    { label: "Based in", value: "Santa Ynez, CA" },
    { label: "Coordinates", value: "34.6° N / 120.1° W" },
    { label: "Availability", value: "2026 — 2027" },
  ],
} as const;

export const manifesto = {
  eyebrow: "How we see it",
  statement:
    "We make photographs the way memory feels — warm, imperfect, and entirely your own.",
  emphasis: "warm, imperfect,",
  body:
    "No shot lists shouted across the lawn. No hours stolen from your guests. We arrive early, stay quiet, and let the day unfold. What remains are the in-between things: a hand finding another under the table, the breath before the vows, the last light caught in the vineyard.",
  aside:
    "A photographer and a filmmaker, working as one — so nothing important happens in front of only one lens.",
  stats: [
    { value: "2016", label: "Making photographs" },
    { value: "140+", label: "Celebrations documented" },
    { value: "11", label: "Countries so far" },
  ],
} as const;

export const interlude = {
  image: interludeImage,
  alt: "A bride's bouquet of dark peonies and trailing ribbons held in low evening light",
  quote: "Nothing staged. Nothing missed.",
  caption: "On the day — Santa Ynez, California",
} as const;

export type Work = {
  id: string;
  title: string;
  venue: string;
  location: string;
  year: string;
  alt: string;
  image: StaticImageData;
  note: string;
};

export const works: Work[] = [
  {
    id: "elena-theo",
    title: "Elena & Theo",
    venue: "Sunstone Villa",
    location: "Santa Ynez, California",
    year: "2025",
    alt: "A couple silhouetted against a burning sunset, foreheads touching",
    image: work01,
    note: "A hilltop ceremony, forty guests, and the last light doing all the talking.",
  },
  {
    id: "june-mara",
    title: "June & Mara",
    venue: "Reynisfjara",
    location: "Vík, Iceland",
    year: "2025",
    alt: "Two brides walking hand in hand across black sand beneath a pale Icelandic sky",
    image: work02,
    note: "Wind, basalt, and a vow made just before the rain arrived.",
  },
  {
    id: "sofia-adrian",
    title: "Sofia & Adrian",
    venue: "Private Estate",
    location: "Ojai, California",
    year: "2024",
    alt: "A pale bridal bouquet hanging from a wooden beam in the afternoon sun",
    image: work03,
    note: "An August wedding built around shade, long lunches, and swimming.",
  },
  {
    id: "camille-noah",
    title: "Camille & Noah",
    venue: "Villa Cimbrone",
    location: "Ravello, Italy",
    year: "2024",
    alt: "A garden ceremony aisle framed by an ancient stone colonnade and roses",
    image: work04,
    note: "Three days on the Amalfi coast; the ceremony lasted eleven minutes.",
  },
  {
    id: "willa-james",
    title: "Willa & James",
    venue: "The Meadow",
    location: "Big Sur, California",
    year: "2025",
    alt: "A couple walking together along a grassy ridge beneath a wide, muted sky",
    image: work05,
    note: "Fog until four, then the whole coast turned gold at once.",
  },
  {
    id: "noor-sami",
    title: "Noor & Sami",
    venue: "Atlas Foothills",
    location: "Marrakech, Morocco",
    year: "2023",
    alt: "A woman in a floral dress standing on a mountain road in warm evening light",
    image: work06,
    note: "A henna evening, a mountain drive, and a dinner that began at midnight.",
  },
  {
    id: "iris-ben",
    title: "Iris & Ben",
    venue: "The Old Mill",
    location: "Hudson Valley, New York",
    year: "2024",
    alt: "A bride holding a loose bouquet of peach roses and eucalyptus",
    image: work07,
    note: "October, a red barn, and the best dance floor we photographed all year.",
  },
  {
    id: "ada-kit",
    title: "Ada & Kit",
    venue: "Field Day",
    location: "Sonoma, California",
    year: "2026",
    alt: "Two wooden chairs facing each other in an open field with small floral arrangements",
    image: work08,
    note: "A tiny ceremony at golden hour, followed by pizza in the orchard.",
  },
];

export const film = {
  eyebrow: "In motion",
  title: "A garden vow",
  subtitle: "Film study no. 01",
  description:
    "A short study in held glances, wind in the veil, and that particular hush before a promise. Best watched full-screen.",
  image: filmPoster,
  alt: "A bride and groom kissing behind a sheer veil, photographed in black and white",
  src: "/media/film-01.mp4",
  credit: "Filmed on location · graded by hand",
  duration: "00:16",
} as const;

export type ApproachChapter = {
  number: string;
  title: string;
  body: string;
  image: StaticImageData;
  alt: string;
};

export const approach = {
  eyebrow: "How we work",
  title: ["Present for the moment.", "Absent from the frame."],
  intro:
    "Three simple chapters, repeated at every wedding. The structure is deliberately light — the day should still feel like yours.",
  chapters: [
    {
      number: "01",
      title: "Before",
      body: "We meet over coffee or a long call. We talk about how you actually spend time together, who matters, and what you would rather skip. Then we build a day that leaves room to breathe — and a photography plan that knows when to get out of the way.",
      image: approach01,
      alt: "Close-up of a couple's hands, a wedding ring catching the light",
    },
    {
      number: "02",
      title: "On the day",
      body: "We arrive as guests who happen to carry cameras. We follow the light and the people, never a shot list. You will not be asked to perform, to re-walk, or to hold a smile. You will only be asked to be there — and we will be there with you.",
      image: approach02,
      alt: "A bride's pale shoes beside the groom's brown boots on a wooden floor",
    },
    {
      number: "03",
      title: "After",
      body: "Within six weeks, a private gallery of edited photographs and a short film arrive. No watermarks, no waiting a season. Just the day, kept carefully — and yours to revisit for as long as you both shall live.",
      image: approach03,
      alt: "A long banquet table laid with peaches, candles, and garden roses",
    },
  ] satisfies ApproachChapter[],
} as const;

export const testimonials = [
  {
    quote:
      "They disappeared into the day and somehow came back with everything.",
    name: "Elena & Theo",
    context: "Santa Ynez, California",
  },
  {
    quote:
      "I cried at the film. Then I watched it again with my mother, and cried a second time.",
    name: "June & Mara",
    context: "Vík, Iceland",
  },
  {
    quote:
      "The first photographer who made us forget the camera was there.",
    name: "Sofia & Adrian",
    context: "Ojai, California",
  },
] as const;

export const studio = {
  eyebrow: "The studio",
  title: ["A photographer, a filmmaker,", "and a shared way of looking."],
  image: studioImage,
  alt: "A bride and groom standing close together in a golden field at sunset",
  body: [
    "Vesper & Vine is Mara Ellis and Elias Rook — a photographer and a filmmaker based in Santa Ynez. We met on a film set in 2013, married in a field, and have been documenting other people's fields ever since.",
    "We take a small number of weddings each year and no more than two in a weekend. It keeps the work careful, the editing unhurried, and the two of us present for the whole day rather than halfway through a season.",
  ],
  facts: [
    { name: "Mara Ellis", role: "Photography · light · the quiet frame" },
    { name: "Elias Rook", role: "Film · sound · the moving detail" },
  ],
  signature: "Mara & Elias",
} as const;

export const inquiry = {
  eyebrow: "Inquire",
  title: ["Tell us", "about your day."],
  intro:
    "A few lines are enough. We will reply within two working days with availability, collections, and a time to talk — no pressure, no automated funnel.",
  image: inquiryImage,
  alt: "A bride's hands holding a bouquet of pale garden roses and eucalyptus",
  fields: {
    name: "Your names",
    email: "Email",
    date: "Wedding date",
    location: "Location or venue",
    message: "Tell us a little",
  },
  messageHint:
    "Where you are thinking, how many guests, and anything that matters to you. Rough is perfect.",
} as const;

export const footer = {
  line: "Photography & film for the quietly in love.",
  note: "Santa Ynez, California — available worldwide",
} as const;
