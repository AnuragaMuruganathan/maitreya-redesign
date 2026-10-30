// Static imports give next/image intrinsic sizes and automatic blur placeholders.
// Files are pre-sized WebP made by scripts/optimize-images.mjs from assets-src/originals.
import heroPortrait from "@/assets/images/hero-portrait.webp";
import heroBg from "@/assets/images/hero-bg.webp";
import heroBgMobile from "@/assets/images/hero-bg-mobile.webp";
import portrait from "@/assets/images/portrait.webp";
import retreatOneDay from "@/assets/images/retreat-one-day.webp";
import retreatPrivate from "@/assets/images/retreat-private.webp";
import retreatWith1 from "@/assets/images/retreat-with-1.webp";
import retreatWith2 from "@/assets/images/retreat-with-2.webp";
import retreatWith3 from "@/assets/images/retreat-with-3.webp";
import venueVilla from "@/assets/images/venue-villa.webp";
import venueHall from "@/assets/images/venue-hall.webp";
import venueRiver from "@/assets/images/venue-river.webp";
import venueEvenings from "@/assets/images/venue-evenings.webp";
import upcomingThumb from "@/assets/images/upcoming-thumb.webp";
import expFire from "@/assets/images/exp-fire.webp";
import expChakras from "@/assets/images/exp-chakras.webp";
import expMandala from "@/assets/images/exp-mandala.webp";
import expSound from "@/assets/images/exp-sound.webp";
import expSatsang from "@/assets/images/exp-satsang.webp";
import expNature from "@/assets/images/exp-nature.webp";
import expMovement from "@/assets/images/exp-movement.webp";
import medIntuition from "@/assets/images/med-intuition.webp";
import medDetachment from "@/assets/images/med-detachment.webp";
import medSelfLove from "@/assets/images/med-self-love.webp";
import medActivation from "@/assets/images/med-activation.webp";
import medActive from "@/assets/images/med-active.webp";
import oneToOne from "@/assets/images/one-to-one.webp";
import online from "@/assets/images/online.webp";
import training from "@/assets/images/training.webp";
import wisdomPrayer from "@/assets/images/wisdom-prayer.webp";
import wisdomMusic from "@/assets/images/wisdom-music.webp";
import wisdomGarden from "@/assets/images/wisdom-garden.webp";
import gPartner from "@/assets/images/g-partner.webp";
import gHutGroup from "@/assets/images/g-hut-group.webp";
import gOfferings from "@/assets/images/g-offerings.webp";
import gTeaching from "@/assets/images/g-teaching.webp";
import gStanding from "@/assets/images/g-standing.webp";
import gSharing from "@/assets/images/g-sharing.webp";
import gBambooCircle from "@/assets/images/g-bamboo-circle.webp";
import gBlessing from "@/assets/images/g-blessing.webp";
import gSmallGroup from "@/assets/images/g-small-group.webp";
import gLawnGroup from "@/assets/images/g-lawn-group.webp";
import gGrassCircle from "@/assets/images/g-grass-circle.webp";
import gFireLawn from "@/assets/images/g-fire-lawn.webp";
import gEveningFire from "@/assets/images/g-evening-fire.webp";
import gGong from "@/assets/images/g-gong.webp";
import gAshram from "@/assets/images/g-ashram.webp";
import gEveningCircle from "@/assets/images/g-evening-circle.webp";
import gGardenGroup from "@/assets/images/g-garden-group.webp";
import voicesBg from "@/assets/images/voices-bg.webp";
import voicesBgMobile from "@/assets/images/voices-bg-mobile.webp";
import voicesSide1 from "@/assets/images/voices-side-1.webp";
import voicesSide2 from "@/assets/images/voices-side-2.webp";
import avatar1 from "@/assets/images/avatar-1.webp";
import avatar2 from "@/assets/images/avatar-2.webp";
import avatar3 from "@/assets/images/avatar-3.webp";
import avatar4 from "@/assets/images/avatar-4.webp";
import avatar5 from "@/assets/images/avatar-5.webp";
import strip1 from "@/assets/images/strip-1.webp";
import strip2 from "@/assets/images/strip-2.webp";
import strip3 from "@/assets/images/strip-3.webp";
import strip4 from "@/assets/images/strip-4.webp";
import strip5 from "@/assets/images/strip-5.webp";
import strip6 from "@/assets/images/strip-6.webp";

// Full-bleed backgrounds: a desktop file plus a smaller one for phones.
export const bg = {
  hero: { desktop: heroBg, mobile: heroBgMobile },
  voices: { desktop: voicesBg, mobile: voicesBgMobile },
};

export const img = {
  hero: heroPortrait,
  portrait,
  upcoming: upcomingThumb,
  retreats: {
    "one-day": [retreatOneDay],
    private: [retreatPrivate],
    "with-maitreya": [retreatWith1, retreatWith2, retreatWith3],
  },
  meditations: {
    intuition: medIntuition,
    detachment: medDetachment,
    "self-love": medSelfLove,
    activation: medActivation,
    active: medActive,
  },
  oneToOne,
  online,
  training,
  community: [avatar1, avatar2, avatar3, avatar4, avatar5],
  voicesSide: [voicesSide1, voicesSide2],
};

export const venue = [
  { src: venueVilla, label: "The villa", line: "On a green hillside in Sidemen" },
  { src: venueHall, label: "The hall", line: "Cushions, mandalas, candlelight" },
  { src: venueRiver, label: "The river", line: "Jungle water below the retreat" },
  { src: venueEvenings, label: "The evenings", line: "Sunset over the valley" },
];

export const experienceImages = {
  fire: expFire,
  chakras: expChakras,
  mandala: expMandala,
  sound: expSound,
  satsang: expSatsang,
  nature: expNature,
  movement: expMovement,
};

export const wisdomImages = [
  { src: wisdomPrayer, alt: "Maitreya with hands in prayer" },
  { src: wisdomMusic, alt: "Maitreya playing music in the meditation hall" },
  { src: wisdomGarden, alt: "Maitreya smiling in the garden" },
];

export const footerStrip = [strip1, strip2, strip3, strip4, strip5, strip6];

export const galleryRows = [
  [
    { src: gPartner, alt: "Partner meditation on the mandala floor" },
    { src: gHutGroup, alt: "Retreat group in front of a traditional hut" },
    { src: gOfferings, alt: "Healing bowl of offerings" },
    { src: gTeaching, alt: "Maitreya teaching in the meditation room" },
    { src: gStanding, alt: "Retreat participants standing together" },
    { src: gSharing, alt: "Maitreya sharing in the garden" },
    { src: gBambooCircle, alt: "Meditation circle in front of the bamboo house" },
    { src: gBlessing, alt: "Blessing the space before a session" },
    { src: gSmallGroup, alt: "Maitreya seated with a small group" },
  ],
  [
    { src: gLawnGroup, alt: "Retreat group on the lawn in the hills" },
    { src: gGrassCircle, alt: "Sitting circle on the grass" },
    { src: gFireLawn, alt: "Retreat group gathered by the fire on the lawn" },
    { src: gEveningFire, alt: "Circle by the evening fire" },
    { src: gGong, alt: "Maitreya beside a gong" },
    { src: gAshram, alt: "Maitreya leading a sound meditation" },
    { src: gEveningCircle, alt: "Evening meditation with a large circle of seekers" },
    { src: gGardenGroup, alt: "Seekers standing together in the garden" },
  ],
];
