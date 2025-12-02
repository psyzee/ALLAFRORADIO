export const DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

const baseSlots = [
  { start: "06:00", end: "08:00", title: "Sunrise Vibes", type: "Morning" },
  { start: "08:00", end: "10:00", title: "Workday Grooves", type: "Day" },
  { start: "10:00", end: "12:00", title: "Afro Classics", type: "Day" },
  { start: "12:00", end: "14:00", title: "Urban Heat", type: "Drive" },
  { start: "14:00", end: "16:00", title: "Soulful Noon", type: "Day" },
  { start: "16:00", end: "18:00", title: "Drive Home", type: "Drive" },
  { start: "18:00", end: "20:00", title: "Afro Nights", type: "Night" },
  { start: "20:00", end: "22:00", title: "Late Lounge", type: "Night" }
];

const hosts = [
  "Amina K.",
  "Kwame D.",
  "Thandi M.",
  "Jabari K.",
  "Lebo S.",
  "Nia O.",
  "Kofi B.",
  "Zuri A."
];

export const weeklySchedule = DAYS.reduce((acc, day, dayIndex) => {
  acc[day] = baseSlots.map((slot, idx) => ({
    id: `${day.toLowerCase()}-${slot.start}`,
    day,
    start: slot.start,
    end: slot.end,
    title:
      idx === 2 && (day === "Saturday" || day === "Sunday")
        ? "Afro Brunch Sessions"
        : slot.title,
    host: hosts[(idx + dayIndex) % hosts.length],
    description:
      slot.type === "Morning"
        ? "Uplifting Afro beats to start your day with warmth and energy."
        : slot.type === "Drive"
        ? "Rhythms to keep you moving through the city traffic."
        : slot.type === "Night"
        ? "Smooth nighttime sounds from across the continent."
        : "A curated blend of contemporary and golden-era African music."
  }));
  return acc;
}, {});
