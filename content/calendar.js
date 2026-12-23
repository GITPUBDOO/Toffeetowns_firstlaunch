/* ============================================================
   TOFFEETOWNS · content/calendar.js
   Maps real system months (0–11) to charming Commonwealth of
   ToffeeTowns month names so dates always feel alive & in-world.
   ============================================================ */

export const TOFFEE_MONTHS = [
  'Mintfrost',    // January
  'Berrybloom',   // February
  'Sugarthaw',    // March
  'Honeybreeze',  // April
  'Caramelglow',  // May
  'Sunwhip',      // June
  'Cocoaheat',    // July
  'Toffeetide',   // August
  'Nutmegfall',   // September
  'Spiceswirl',   // October
  'Buttercrisp',  // November
  'Snowtruffle',  // December
];

export const TOFFEE_WEEKDAYS = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];

export const CONFECTION_YEAR = 801;

/** Return the custom Commonwealth month name for a Date or month index (0–11). */
export function getToffeeMonth(dateOrIndex) {
  const idx =
    typeof dateOrIndex === 'number'
      ? ((dateOrIndex % 12) + 12) % 12
      : dateOrIndex.getMonth();
  return TOFFEE_MONTHS[idx];
}

/** Format a Date into a charming Commonwealth date string. */
export function formatToffeeDate(date = new Date(), { includeWeekday = false } = {}) {
  const day = date.getDate();
  const month = getToffeeMonth(date);
  const weekday = TOFFEE_WEEKDAYS[date.getDay()];
  return includeWeekday
    ? `${weekday}, ${day} ${month} · Year ${CONFECTION_YEAR}`
    : `${day} ${month} · Year ${CONFECTION_YEAR}`;
}

