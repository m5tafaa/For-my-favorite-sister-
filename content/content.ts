// content/content.ts
// -----------------------------------------------------------------------------
// ALL of the site's content lives here. To customize the site, edit ONLY this
// file — you never need to touch the components.
// -----------------------------------------------------------------------------

// ----------------------------- Types -----------------------------------------

export interface Couple {
  /** Your name */
  you: string;
  /** Their name */
  them: string;
}

export interface Moment {
  /** ISO date: "YYYY-MM-DD" */
  date: string;
  title: string;
  description: string;
  /** Photo path, relative to /public (optional) */
  photo?: string;
  /** true = anchor milestone, gets visual emphasis on the timeline (shown in pink) */
  anchor?: boolean;
}

export interface Photo {
  /** Path relative to /public, e.g. "/photos/01.jpg" */
  src: string;
  /** Alt text (accessibility) — describe the photo */
  alt: string;
  /** Handwritten caption (Caveat font) shown under the polaroid */
  caption: string;
}

export interface ThingILove {
  /** Optional emoji to decorate the item */
  emoji?: string;
  text: string;
}

export interface PlaylistTrack {
  /** Track title, exactly as it appears on Spotify */
  title: string;
  /** Artist / band name */
  artist: string;
  /** URI in the form "spotify:track:XXXXXXXXXXXXXXXXXXXXXX" (not the https:// link) */
  uri: string;
}

// ----------------------------- Key dates -------------------------------------

/** When it all began — base for the days-of-siblingship counter. */
export const START_DATE = "2017-10-02";

/** Second anchor milestone for the timeline. */
export const PROPOSAL_DATE = "2023-01-11";

// ----------------------------- Hero ------------------------------------------

export const couple: Couple = {
  you: "Mustafa",
  them: "YoYo (Yara)",
};

export const hero = {
  /** Short, sweet opening line shown under the names. */
  tagline: "days of siblingship",
  /** Date shown at the top (usually the start date). */
  displayedDate: START_DATE,
};

// ----------------------------- Timeline --------------------------------------

export const moments: Moment[] = [
  {
    date: START_DATE,
    title: "The day we met",
    description: "Where our story as siblings officially started.",
    anchor: true,
  },
  {
    date: "2019-09-06",
    title: "Sharing food",
    description: "One of our early memories together.",
  },
  {
    date: PROPOSAL_DATE,
    title: "Our first hug",
    description: "A big milestone on the timeline.",
    anchor: true,
  },
];

// ----------------------------- Gallery ---------------------------------------

export const photos: Photo[] = [
  { src: "/IMG_6990.jpeg", alt: "Sibling memory photo 1", caption: "this is one of the cutest pics i have if you i really love it that day we both made angry birds" },
  { src: "/IMG_5995.jpeg", alt: "Sibling memory photo 2", caption: "this is the same exact day and me and you and u r style is cooking like always my drawing better tho🤪" },
  { src: "/IMG_5997.jpeg", alt: "Sibling memory photo 3", caption: "this is one of the funniest pics i have of both of us YOUR MOUTH IS BIGGER THAN A GORRILAS😂💔"},
  { src: "/IMG_5921.jpeg", alt: "Sibling memory photo 4", caption: "KURD PARWAAAR BIZHI BARZANI😂❤️💛💚" },
  { src: "/IMG_5861.jpeg", alt: "Sibling memory photo 5", caption: "my jacket was so tuff" },
  { src: "/IMG_5852.jpeg", alt: "Sibling memory photo 6", caption: "if u were jst beside me instead of her that wouldve been PEAK" },
  { src: "/IMG_7027.jpeg", alt: "Sibling memory photo 7", caption: "yes ik its ai BAS SOMEONE DDNT TRUST ME AND DDNT SEND HER PICS🗿still happy birthday alavyouu" },
];

// ----------------------------- Things I love about you -----------------------

export const thingsILove: ThingILove[] = [
  { emoji: "💛", text: "I love how kind you are" },
  { emoji: "😂", text: "I love how funny you are" },
  { emoji: "🫶", text: "I love how caring you are" },
  { emoji: "✨", text: "I love how talented you are" },
  { emoji: "🤍", text: "I love our sibling bond" },
  { emoji: "🔥", text: "I love how real you are" },
];

// ----------------------------- Vinyl playlist --------------------------------

export const vinylPlaylist: PlaylistTrack[] = [
  {
    title: "If We Have Each Other",
    artist: "Alec Benjamin",
    uri: "https://www.youtube.com/watch?v=zcBbzCoIhoU",
  },
  {
    title: "You Get Me So High",
    artist: "The Neighbourhood",
    uri: "https://www.youtube.com/watch?v=wD1wouWYrEI",
  },
  {
    title: "Lovesong",
    artist: "Adele",
    uri: "https://www.youtube.com/watch?v=ONkFzWXi6so",
  },
];

// ----------------------------- YoYo Hangout Pass (spin wheels) ---------------

export interface DateVoucherStep {
  question: string;
  options: string[];
  /** When set, the wheel always lands on this value (must match one of `options`). */
  fixedResult?: string;
}

export const dateVoucherSteps: DateVoucherStep[] = [
  {
    question: "Cuisine",
    options: ["Italian", "Japanese", "Mexican", "Burgers", "Steakhouse", "Vegetarian"],
  },
  { question: "Dessert?", options: ["Yes", "No"], fixedResult: "Yes" },
  { question: "Drinks?", options: ["Yes", "No"], fixedResult: "Yes" },
  {
    question: "What's the vibe?",
    options: ["Cozy night in", "Night out", "Adventure", "Something new"],
  },
  {
    question: "What do we do after?",
    options: ["Watch a movie", "Watch the sunset", "Get ice cream", "Go for a walk"],
  },
];

// ----------------------------- The letter ------------------------------------

export const LETTER = `DEAR YoYo

Ive loved you for around 3,380 days and guess what? I do not regret a single picosecond matter facts ive had the best moments in my life with you in these days and im really gladd i had them and im happy for everything we did and i will make that number stretch as much as possible inshallah and im always here for you twin your big bro mustafa😎 whatever you want need jst tell me and i pinky promise i will do my best to do that thing for you and im really sorry if i ever made u sad or mad or anything negative and i ddnt know and u kept it for i r self im really sorry i never mean to make you feel worse or bad i always do my best to make u happy whenever i did make u sad or mad it was jst a mistake that i wanted to make you laugh or was just kidding and if anything happens to u RUN to meee i will always love you YO YO 🤍🤍

WITH HUGE MASSIVE INSANE LOVE YOU

MUSTAFA ZA KING😎🤍`;
