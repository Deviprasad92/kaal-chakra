/* civil-time.js — local civil clock helpers for Science mode (day = local midnight to local midnight, 86,400 SI seconds).
   Vedic mode does not use this: its day starts at Suryodaya (see geo-location.js). */
import { DAY_S } from './units.js';
const DAY_MS = DAY_S * 1000;

/** Offset (ms) of a time zone from UTC at instant ms. Falls back to the browser's offset for unknown zones or far-off eras. */
function tzOffsetMs(ms, tz) {
  try {
    const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', {
      timeZone: tz, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit',
    }).formatToParts(ms).map((x) => [x.type, x.value]));
    const off = Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute, +p.second) - Math.floor(ms / 1000) * 1000;
    if (Math.abs(off) > 18 * 3600e3) throw new Error('offset out of range');
    return off;
  } catch (e) {
    return -new Date(ms).getTimezoneOffset() * 60000;
  }
}

/** The instant (ms) of the most recent local midnight in time zone tz. */
export function localMidnight(ms, tz) {
  const off = tzOffsetMs(ms, tz);
  const startLocal = Math.floor((ms + off) / DAY_MS) * DAY_MS;
  return startLocal - tzOffsetMs(startLocal - off, tz);
}

/** Weekday (0 = Sunday) of instant ms as seen in time zone tz. */
export const weekdayIn = (ms, tz) => new Date(ms + tzOffsetMs(ms, tz)).getUTCDay();
