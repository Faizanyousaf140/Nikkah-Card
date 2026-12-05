const couple = {
  groom: "Muhammad Abdullah",
  bride: "Javeria Shakeel",
};

type Ceremony = {
  label: string;
  date: string | null;
  time: string | null;
  venueName: string | null;
  address: string | null;
  mapsUrl: string | null;
};

export type ScheduleEvent = {
  label: string;
  time: string | null;
};

const ceremony: Ceremony = {
  label: "Nikkah",
  // Sample year inferred from the brief. Enter the confirmed date as YYYY-MM-DD.
  date: "2026-12-25",
  time: null, // Enter the confirmed local time with AM or PM where applicable.
  venueName: null,
  address: "Divince Enclave, FSD",
  mapsUrl: null, // Add the verified Google Maps link when available.
};

const schedule: ScheduleEvent[] = [
  { label: ceremony.label, time: ceremony.time },
  { label: "Dinner", time: null },
  { label: "Rukhsati", time: null },
];

export const invitation = {
  couple,
  title: "Nikkah Invitation",
  verse: {
    arabic: "وَخَلَقۡنَٰكُمۡ أَزۡوَٰجٗا",
    translation: "And We created you in pairs.",
    reference: "Surah An-Naba (78:8)",
  },
  message: `Alhamdulillah! With the blessings of Almighty Allah, we cordially invite you to the Nikkah ceremony of ${couple.groom} and ${couple.bride}.`,
  personalMessage: "Your presence would be a great honour for us and would make these special moments even more memorable. We warmly look forward to celebrating with you.",
  closing: {
    salutation: "With profound regards,",
    signature: "Mr and Mrs Tariq",
  },
  ceremony,
  schedule,
  scheduleTitle: "Schedule of Events",
  scheduleNote: "Times will be added once confirmed.",
  scratchDate: {
    label: "Scratch to reveal the date",
    keyboardLabel: "Show date",
  },
  location: {
    title: "Location",
    directions: "View on Maps",
    pending: "Map link to be added.",
  },
  openLabel: "Open invitation",
  scrollLabel: "Scroll to the invitation",
  openingSound: "/audio/paper-opening.wav?v=2",
};

export const coupleNames = `${couple.groom} & ${couple.bride}`;

function formatCeremonyDate(value: string | null) {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;

  const date = new Date(`${value}T00:00:00Z`);
  if (!Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== value) {
    return null;
  }

  const formatter = new Intl.DateTimeFormat("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
  const parts = Object.fromEntries(formatter.formatToParts(date).map(({ type, value }) => [type, value]));

  return {
    iso: value,
    full: formatter.format(date),
    weekday: parts.weekday,
    day: parts.day,
    month: parts.month,
    year: parts.year,
  };
}

export const ceremonyDate = formatCeremonyDate(ceremony.date);
