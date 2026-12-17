export interface DaySchedule {
  key: string;
  label: string;
  hours: string;
  openHour?: number;
  closeHour?: number;
}

export const WEEKLY_SCHEDULE: DaySchedule[] = [
  { key: 'Mon', label: 'Luni', hours: '09:00 – 19:00', openHour: 9, closeHour: 19 },
  { key: 'Tue', label: 'Marți', hours: '09:00 – 19:00', openHour: 9, closeHour: 19 },
  { key: 'Wed', label: 'Miercuri', hours: '09:00 – 19:00', openHour: 9, closeHour: 19 },
  { key: 'Thu', label: 'Joi', hours: '09:00 – 19:00', openHour: 9, closeHour: 19 },
  { key: 'Fri', label: 'Vineri', hours: '09:00 – 19:00', openHour: 9, closeHour: 19 },
  { key: 'Sat', label: 'Sâmbătă', hours: 'Cu programare telefonică' },
  { key: 'Sun', label: 'Duminică', hours: 'Închis / programări speciale' },
];

export interface LiveScheduleStatus {
  isOpen: boolean;
  todayKey: string;
  statusLabel: string;
  detailLabel: string;
}

export function getLiveScheduleStatus(now = new Date()): LiveScheduleStatus {
  try {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Europe/Bucharest',
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).formatToParts(now);

    const weekday = parts.find((p) => p.type === 'weekday')?.value ?? 'Mon';
    const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? '12');
    const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');

    const dayEntry = WEEKLY_SCHEDULE.find((d) => d.key === weekday) ?? WEEKLY_SCHEDULE[0];

    if (dayEntry.openHour !== undefined && dayEntry.closeHour !== undefined) {
      const currentMinutes = hour * 60 + minute;
      const openMinutes = dayEntry.openHour * 60;
      const closeMinutes = dayEntry.closeHour * 60;

      if (currentMinutes >= openMinutes && currentMinutes < closeMinutes) {
        return {
          isOpen: true,
          todayKey: dayEntry.key,
          statusLabel: 'Deschis acum',
          detailLabel: `Astăzi până la ${dayEntry.closeHour}:00`,
        };
      }

      if (currentMinutes < openMinutes) {
        return {
          isOpen: false,
          todayKey: dayEntry.key,
          statusLabel: 'Închis momentan',
          detailLabel: `Deschide azi la 0${dayEntry.openHour}:00`,
        };
      }
    }

    return {
      isOpen: false,
      todayKey: dayEntry.key,
      statusLabel: weekday === 'Sat' ? 'Doar pe programare' : 'Închis momentan',
      detailLabel: 'Luni – Vineri · 09:00 – 19:00',
    };
  } catch {
    return {
      isOpen: false,
      todayKey: 'Mon',
      statusLabel: 'Program salon',
      detailLabel: 'Luni – Vineri · 09:00 – 19:00',
    };
  }
}
