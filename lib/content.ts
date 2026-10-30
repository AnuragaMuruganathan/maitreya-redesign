// Single source of truth for all copy, prices, schedules and links.
// Wording is condensed from the original maitreyaheartfulness.com pages.

export const site = {
  name: "Maitreya Heartfulness",
  url: "https://maitreyaheartfulness.com",
  tagline: "Rising in Love · Rising in Light",
  description:
    "Meditation retreats, heart-opening journeys and one-to-one sessions with Maitreya in Ubud, Bali.",
  address: {
    street: "Jl. Suweta, Banjar Bentuyung",
    locality: "Ubud, Gianyar",
    region: "Bali 80571",
    country: "Indonesia",
  },
  phones: [
    { label: "+91 88690 66381", href: "tel:+918869066381" },
    { label: "+62 821 4639 9797", href: "tel:+6282146399797" },
  ],
  whatsapp: "https://api.whatsapp.com/send/?phone=918869066381&text&type=phone_number&app_absent=0",
  social: {
    instagram: "https://www.instagram.com/maitreya.prema/",
    facebook: "https://www.facebook.com/maitreya.prema/",
    x: "https://twitter.com/maitreya.prema/",
  },
  instagramHandle: "@maitreya.prema",
  reviews: {
    count: 92,
    href: "https://admin.trustindex.io/api/googleWriteReview?place-id=ChIJCbBAD4b57wkRYDbqP8_qrGk",
  },
  credit: { label: "Saint Lynn Infotech", href: "https://saintlynninfotech.com" },
} as const;

export const nav = [
  { id: "maitreya", label: "Maitreya" },
  { id: "retreats", label: "Retreats" },
  { id: "meditation", label: "Meditation" },
  { id: "sessions", label: "Sessions" },
  { id: "gallery", label: "Gallery" },
  { id: "voices", label: "Voices" },
  { id: "contact", label: "Contact" },
] as const;

export const hero = {
  lead: "Meditation retreats and heart-opening journeys in Ubud, Bali.",
  upcoming: {
    label: "Every Sunday",
    title: "One-Day Retreat",
    meta: "From 10:30 · Sidemen or Ubud · 150 USD",
  },
};

export const experience = {
  title: "Inside a day of heartfulness",
  line: "Every retreat moves between stillness, movement, sound and ceremony, held in the nature of Bali.",
  items: [
    { id: "fire", title: "Fire ceremony", line: "Release the old and set new intentions around the evening fire." },
    { id: "chakras", title: "Seven chakras", line: "Breath, movement and sound through every energy centre." },
    { id: "mandala", title: "Flower mandalas", line: "Sittings held around petals and candlelight." },
    { id: "sound", title: "Sound & bowls", line: "Singing bowls carry you beneath the thinking mind." },
    { id: "satsang", title: "Satsang", line: "Questions and answers with Maitreya after meditation." },
    { id: "nature", title: "Sidemen nature", line: "Rice terraces, river and jungle around the retreat." },
    { id: "movement", title: "Dance & shaking", line: "Release through the body, then land in deep stillness." },
  ],
} as const;

export const maitreya = {
  title: "From the overthinking mind to the calm of the heart.",
  journey: [
    { place: "India", line: "Born into a spiritual family, initiated young by enlightened masters." },
    { place: "Ashrams", line: "Years supporting meditations and healing journeys." },
    { place: "Himalayas", line: "Wandered to learn how to serve from the heart." },
  ],
  places: ["India", "Europe", "Russia", "Singapore", "Bali"],
  influences: ["Osho", "Ramana Maharshi", "Neem Karoli Baba"],
  quote: "Give unconditionally, receive divinely.",
};

export type ScheduleItem = { time: string; title: string; note?: string };

export type Retreat = {
  id: string;
  tab: string;
  title: string;
  line: string;
  facts: { label: string; value: string }[];
  schedule?: ScheduleItem[];
  cta: string;
};

export const retreatsIntro = {
  title: "Retreats",
  quote: "Let outside nature remind you of your inner nature.",
};

export const retreats: Retreat[] = [
  {
    id: "one-day",
    tab: "One-Day",
    title: "Sunday One‑Day Retreat",
    line: "A magical, meditative day for inner balancing and letting go.",
    facts: [
      { label: "Price", value: "150 USD" },
      { label: "Where", value: "Sidemen or Ubud" },
      { label: "Included", value: "Lunch" },
      { label: "Not included", value: "Transport" },
    ],
    schedule: [
      { time: "10:30", title: "Arrival & welcome drink" },
      { time: "11:00", title: "Journey to 7 Chakras", note: "Unblock & activate energy centres" },
      { time: "13:15", title: "Lunch, integration & rest" },
      { time: "15:15", title: "Forgiveness meditation" },
      { time: "16:15", title: "Self-Love or Detachment", note: "Balance energies · art of surrender" },
      { time: "17:30", title: "Fire ceremony", note: "Release & set new intentions" },
    ],
    cta: "Reserve a Sunday",
  },
  {
    id: "private",
    tab: "Private",
    title: "Private Retreat",
    line: "A day co-created around you: detox the mind, return to self-love, find your direction.",
    facts: [
      { label: "Format", value: "Tailored, one-on-one" },
      { label: "Setting", value: "Bali & Sidemen nature" },
      { label: "Includes", value: "Techniques & Q&A" },
      { label: "Rhythm", value: "Dawn to night" },
    ],
    schedule: [
      { time: "07:00", title: "Dynamic meditation" },
      { time: "08:30", title: "Breakfast" },
      { time: "11:00", title: "Morning meditation" },
      { time: "13:00", title: "Lunch & rest in nature" },
      { time: "15:30", title: "Meditation session" },
      { time: "18:30", title: "Dinner" },
      { time: "20:00", title: "Night meditation & satsang" },
    ],
    cta: "Plan my private day",
  },
  {
    id: "with-maitreya",
    tab: "With Maitreya",
    title: "Retreats with Maitreya",
    line: "Step away from distraction, work through your blocks and deepen your understanding of yourself in the beauty of Bali.",
    facts: [
      { label: "Journey", value: "Meditation journey" },
      { label: "Setting", value: "Bali" },
      { label: "Focus", value: "Release · self-discovery" },
      { label: "Dates", value: "On request" },
    ],
    cta: "Ask about upcoming dates",
  },
];

export type Meditation = {
  id: string;
  name: string;
  technique: string;
  subtitle: string;
  line: string;
  benefits: string[];
  priced: boolean;
  quote: { text: string; by: string };
};

export const meditationIntro = {
  title: "Heart opening",
  quote: "Don’t give hard time to yourself, offer heart time to yourself.",
};

export const meditations: Meditation[] = [
  {
    id: "intuition",
    name: "Intuition",
    technique: "Third Eye Meditation",
    subtitle: "Gauri shankar · mandala · tratak · sound",
    line: "Awaken the Ajna chakra to sharpen focus, willpower and manifestation.",
    benefits: ["Spiritual growth", "Intuition & focus"],
    priced: true,
    quote: { text: "Shock can wake you up, but if you are awake nothing can shock you.", by: "Maitreya" },
  },
  {
    id: "detachment",
    name: "Detachment",
    technique: "Death Meditation",
    subtitle: "Guided meditation · visualisation · reflection",
    line: "Inspired by the Buddha: let go of the identification with body and mind.",
    benefits: ["Letting go", "Elevated consciousness"],
    priced: true,
    quote: { text: "Let come what comes, let go what goes, see what remains.", by: "Ramana Maharshi" },
  },
  {
    id: "self-love",
    name: "Self-Love",
    technique: "Heartfulness Meditation",
    subtitle: "Mahamudra · atisha · chakra · chanting",
    line: "A gentle passage from a busy mind to a delicate heart, through the Anahata chakra.",
    benefits: ["Self-love & healing", "Masculine–feminine balance"],
    priced: true,
    quote: { text: "The only lasting beauty is the beauty of the heart.", by: "Rumi" },
  },
  {
    id: "activation",
    name: "Activation",
    technique: "Journey to Seven Chakras",
    subtitle: "Breathwork · movement · sound · knowledge",
    line: "Activate, balance and awaken all seven energy centres.",
    benefits: ["Alignment", "Balance & healing"],
    priced: true,
    quote: { text: "If you don’t fight with yourself, your light will start growing naturally.", by: "Maitreya" },
  },
  {
    id: "active",
    name: "Active",
    technique: "Active Meditation",
    subtitle: "Breath · dance · shaking",
    line: "Release blocked emotion through the body and land in profound stillness.",
    benefits: ["Emotional release", "Deep stillness"],
    priced: false,
    quote: { text: "Mind divides, heart unites.", by: "Maitreya" },
  },
];

export const sessionPrice = { duration: "2 hr", price: "150 USD", mode: "In person or online" };

export const sessions = {
  title: "Sessions with Maitreya",
  quote: "If your journey has led you here, it is meant to be.",
  oneToOne: {
    title: "One-to-One Sessions",
    line: "Talk through relationships, meditation, family, or whatever feels right.",
    points: ["Unblocking chakras", "Letting go", "Finding your practice"],
    price: "150 USD",
    mode: "In person or online",
  },
  online: {
    title: "Online Meditation",
    line: "Guided online retreats and sessions. Join the WhatsApp community for updates.",
  },
  invite: {
    title: "Invite Maitreya",
    line: "Host retreats and sessions in your country or studio, for up to two weeks.",
  },
  training: {
    title: "50 hr Teacher Training",
    line: "His first intimate meditation TTC. Be the first to know.",
    badge: "Coming soon",
  },
};

export const wisdom = {
  title: "Words to sit with",
  line: "Short teachings shared on retreats.",
};

export const gallery = {
  title: "Moments on the path",
  line: "Retreats, ceremonies and circles across Bali and beyond.",
};

export const community = {
  line: "Seekers from India, Europe, Russia, Singapore and Bali",
};

export const testimonials = [
  {
    quote:
      "Started my day with a powerful meditation. Cried my eyes out without holding back and felt a big release. I needed that. Thank you, Maitreya!",
    name: "Thuy",
  },
  {
    quote:
      "It was life changing. I didn’t know that I could enjoy so much meditation until today. It has been one of the happiest moments of my life.",
    name: "Natalia",
  },
  {
    quote: "The teacher that changed meditation for me forever. So grateful to Maitreya.",
    name: "Adrianne",
  },
  {
    quote:
      "So grateful to meet you and to practice with you, I wish I can start my everyday with your class.",
    name: "Bernard",
  },
];

export const contact = {
  title: "It’s time to connect.",
  line: "Retreats, sessions or an invitation: write and we’ll reply soon.",
  enquiries: ["One-Day Retreat", "Private Retreat", "Retreats with Maitreya", "One-to-One", "Invite Maitreya", "Other"],
};

export const footer = {
  newsletter: "First to hear about new retreat dates in Bali.",
  master: "If you take one step to light, light will take hundreds of steps to support you.",
};
