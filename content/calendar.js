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

export const TOFFEE_MONTHS_SHORT = [
  'Mint',   // January   (Mintfrost)
  'Berry',  // February  (Berrybloom)
  'Sugar',  // March     (Sugarthaw)
  'Honey',  // April     (Honeybreeze)
  'Caram',  // May       (Caramelglow)
  'Whip',   // June      (Sunwhip)
  'Cocoa',  // July      (Cocoaheat)
  'Tide',   // August    (Toffeetide)
  'Nut',    // September (Nutmegfall)
  'Spice',  // October   (Spiceswirl)
  'Crisp',  // November  (Buttercrisp)
  'Snow',   // December  (Snowtruffle)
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
export function getToffeeMonth(dateOrIndex, { short = false } = {}) {
  const idx =
    typeof dateOrIndex === 'number'
      ? ((dateOrIndex % 12) + 12) % 12
      : dateOrIndex.getMonth();
  return short ? TOFFEE_MONTHS_SHORT[idx] : TOFFEE_MONTHS[idx];
}

/**
 * Format a Date into compact Commonwealth format:
 *   "25, Snow, CY 801"  (day & optional time from system clock;
 *                        shortened month & CY year from world order)
 */
export function formatToffeeDate(
  date = new Date(),
  { includeWeekday = false, includeTime = false, short = true } = {}
) {
  const day = date.getDate();
  const month = getToffeeMonth(date, { short });
  const weekday = TOFFEE_WEEKDAYS[date.getDay()];
  const base = `${day}, ${month}, CY ${CONFECTION_YEAR}`;
  const time = includeTime
    ? ` · ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`
    : '';
  return includeWeekday ? `${weekday}, ${base}${time}` : `${base}${time}`;
}

