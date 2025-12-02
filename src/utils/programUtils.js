import { DAYS, weeklySchedule } from "../data/programs.js";

const toMinutes = (timeStr) => {
  const [h, m] = timeStr.split(":").map(Number);
  return h * 60 + m;
};

export const flattenSchedule = () => {
  const flat = [];
  DAYS.forEach((day, dayIndex) => {
    weeklySchedule[day].forEach((prog) => {
      flat.push({
        ...prog,
        dayIndex,
        startMinutes: toMinutes(prog.start) + dayIndex * 24 * 60,
        endMinutes: toMinutes(prog.end) + dayIndex * 24 * 60
      });
    });
  });
  return flat;
};

export const getProgramContext = (now = new Date()) => {
  const flat = flattenSchedule();
  const weekMinutes = 7 * 24 * 60;

  const jsDay = now.getDay(); // 0 (Sun) - 6 (Sat)
  const dayIndex = jsDay === 0 ? 6 : jsDay - 1; // Monday=0
  const minutesToday = now.getHours() * 60 + now.getMinutes();
  const currentWeekMinute = dayIndex * 24 * 60 + minutesToday;

  const currentMinute =
    ((currentWeekMinute % weekMinutes) + weekMinutes) % weekMinutes;

  let current = null;
  let previous = null;
  let next = null;

  for (let i = 0; i < flat.length; i++) {
    const p = flat[i];
    if (currentMinute >= p.startMinutes && currentMinute < p.endMinutes) {
      current = p;
      previous = flat[(i - 1 + flat.length) % flat.length];
      next = flat[(i + 1) % flat.length];
      break;
    }
  }

  if (!current) {
    next = flat.find((p) => p.startMinutes > currentMinute) ?? flat[0];
    const nextIndex = flat.indexOf(next);
    previous = flat[(nextIndex - 1 + flat.length) % flat.length];
  }

  return { previous, current: current ?? next, next };
};
