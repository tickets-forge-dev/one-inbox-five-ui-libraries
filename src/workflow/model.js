export const DAYS = ['2026-11-14', '2026-11-15'];
export const TIMES = ['19:00', '21:30'];
export const SEATS = ['F08', 'F09', 'F10', 'F11'];
export const initial = [
  [142, 'Nora Ellis', 'F08 F09'],
  [141, 'Eli Park', 'C04 C05'],
  [140, 'Sam Rivera', 'B11'],
  [139, 'June Hall', 'A06'],
  [138, 'Ari West', 'E01 E02'],
  [137, 'Lee Ward', 'D01'],
].map(([id, name, seats]) => ({
  id,
  name,
  seats: seats.split(' '),
  day: '2026-11-13',
  time: '19:30',
  status: 'Booked',
}));
export function available(rows, id, day, time) {
  if (!DAYS.includes(day) || !TIMES.includes(time)) return [];
  const occupied = new Set(
    rows
      .filter((r) => r.id !== id && r.day === day && r.time === time)
      .flatMap((r) => r.seats),
  );
  const inventory = day === '2026-11-14' && time === '21:30' ? ['F08'] : SEATS;
  return inventory.filter((s) => !occupied.has(s));
}
export function problem(record, free, seats) {
  const needed = record.seats.length;
  if (free.length < needed)
    return `Only ${free.length} ${free.length === 1 ? 'seat' : 'seats'} left. This booking needs ${needed}. Choose another screening.`;
  if (
    !needed ||
    seats.length !== needed ||
    new Set(seats).size !== needed ||
    seats.some((s) => !free.includes(s))
  )
    return `Select ${needed} available ${needed === 1 ? 'seat' : 'seats'} before continuing.`;
  return '';
}
export const pretty = (day) =>
  ({
    '2026-11-13': 'Fri 13 Nov',
    '2026-11-14': 'Sat 14 Nov',
    '2026-11-15': 'Sun 15 Nov',
  })[day] ?? 'Choose a date';
