// Single source of truth for the wedding details, the guest-name logic and the WhatsApp message.
// The admin link generator and every section of the site read from here.

export const GROOM_NAME = 'දිලිරු';
export const BRIDE_NAME = 'ධනන්ජලි';
export const GROOM_PARENTS = 'අරියදාස මහතා සහ මහත්මිය';
export const BRIDE_PARENTS = 'ජයසුන්දර මහතා සහ මහත්මිය';
/** Family names, for the hero's "… මහතාගේ සහ එම මහත්මියගේ" lines. */
export const GROOM_FAMILY = 'අරියදාස';
export const BRIDE_FAMILY = 'ජයසුන්දර';

/** Contact numbers shown on the invitation. */
export const CONTACTS = [
  { label: 'මනාලයා', number: '074 342 5519', tel: '+94743425519' },
  { label: 'මනාලිය', number: '071 918 7011', tel: '+94719187011' },
];

export const WEDDING = {
  /** Poruwa ceremony time, used by the countdown. */
  date: new Date('2027-02-04T10:16:00+05:30'),
  year: '2027',
  month: 'පෙබරවාරි',
  day: '04',
  weekday: 'බ්‍රහස්පතින්දා',
  dateLong: '2027 පෙබරවාරි 04 බ්‍රහස්පතින්දා',
  dateDots: '04 . 02 . 2027',
  dateSlash: '04/02/2027',
  hours: 'පෙ.ව. 9.30 සිට ප.ව. 4.15 දක්වා',
  register: 'පෙ.ව. 9.30',
  poruwa: 'පෙ.ව. 10.16',
  goingAway: 'ප.ව. 4.15',
  hall: 'පාපා පැලස්',
  hotel: 'Papaa Palace',
  address: 'අංක 17, මැදකැටිය පාර, තංගල්ල',
  town: 'තංගල්ල',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Papaa+Palace+Medaketiya+Road+Tangalle',
};

// ---------------------------------------------------------------------------
// Guest prefixes
// ---------------------------------------------------------------------------

export type PrefixKey = 'mr' | 'mrs' | 'miss' | 'mrmrs' | 'family' | 'dear' | 'obata' | 'depala' | 'pawula';

/**
 * display: how the guest's name is written.
 * address: who "ඔබ" is in the invitation sentence ("… සැමරීමට {name} ඔබට …").
 */
export const PREFIXES: Record<PrefixKey, { label: string; display: (name: string) => string; address: string }> = {
  mr:     { label: 'මහතා (Mr.)',        display: n => `${n} මහතා`,  address: 'ඔබට' },
  mrs:    { label: 'මහත්මිය (Mrs.)',    display: n => `${n} මහත්මිය`, address: 'ඔබට' },
  miss:   { label: 'මෙනවිය (Miss)',     display: n => `${n} මෙනවිය`, address: 'ඔබට' },
  mrmrs:  { label: 'මහතා සහ මහත්මිය (Mr. & Mrs.)', display: n => `${n} මහතා සහ මහත්මිය`, address: 'ඔබ දෙපළට' },
  family: { label: 'පවුලේ සැම (Family)', display: n => `${n} සහ පවුලේ සැම`, address: 'ඔබ සැමට' },
  // "Dear" is a message style, not a title: the greeting already starts with "ආදරණීය",
  // so the display name is just the name and "Dear Dear …" can never happen.
  dear:   { label: 'ආදරණීය (Dear)',     display: n => n, address: 'ඔබට' },
  // Name as typed; only the way the guest is addressed changes.
  obata:  { label: 'ඔබට',                         display: n => n, address: 'ඔබට' },
  depala: { label: 'ඔබ දෙපළට',                    display: n => n, address: 'ඔබ දෙපළට' },
  pawula: { label: 'ඔබ ඇතුළු පවුලේ සියලු දෙනාට', display: n => n, address: 'ඔබ ඇතුළු පවුලේ සියලු දෙනාට' },
};

export const PREFIX_ORDER: PrefixKey[] = ['mr', 'mrs', 'miss', 'mrmrs', 'family', 'dear', 'obata', 'depala', 'pawula'];

// Older links carried the English prefix text; keep them working.
const LEGACY: Record<string, PrefixKey> = {
  'Mr.': 'mr', 'Mrs.': 'mrs', 'Miss': 'miss', 'Mr. & Mrs.': 'mrmrs', 'Family': 'family', 'Dear': 'dear',
};

export const toPrefixKey = (value: string | null | undefined): PrefixKey | null => {
  if (!value) return null;
  if (value in PREFIXES) return value as PrefixKey;
  return LEGACY[value] ?? null;
};

/** "Mr. Sanjaya", "Sanjaya and Family", "Mr. & Mrs. Perera", "Sanjaya" (Dear) */
export const displayName = (key: PrefixKey, name: string) => PREFIXES[key].display(name.trim());

/** Sentence shown on the website, e.g. "… සැමරීමට ඔබ දෙපළට සෙනෙහසින් ආරාධනා කරමු." */
export const inviteSentence = (key: PrefixKey) =>
  `අපගේ ජීවිතයේ සුන්දරතම දිනය සැමරීමට ${PREFIXES[key].address} සෙනෙහසින් ආරාධනා කරමු.`;

/** First line of the WhatsApp message. "ආදරණීය" is added here only, never in the display name. */
export const greeting = (key: PrefixKey, name: string) => `ආදරණීය ${displayName(key, name)} ❤️`;

export const buildMessage = (key: PrefixKey, name: string, link: string) => `${greeting(key, name)}

අප දෙදෙනාගේ නව ජීවිත ගමනේ ආරම්භය සනිටුහන් කරන, අපගේ ජීවිතයේ සුන්දරතම දිනය සැමරීමට ${displayName(key, name)} ${PREFIXES[key].address} සෙනෙහසින් ආරාධනා කරමු.

අපගේ විවාහ ආරාධනය සහ සියලු විස්තර පහත සබැඳිය හරහා බලන්න 🌐:

${link}

ඔබගේ පැමිණීම අපට මහත් සතුටක් හා ආශීර්වාදයක් වනු ඇත.

ආදරයෙන්,
❤️ ${GROOM_NAME} & ${BRIDE_NAME}`;

// ---------------------------------------------------------------------------
// Reserved seats + links
// ---------------------------------------------------------------------------

export const MAX_SEATS = 20;

/** Reserved seat count from the URL; null when absent or invalid. */
export const parseSeats = (value: string | null): number | null => {
  const n = parseInt(value ?? '', 10);
  return Number.isFinite(n) && n >= 1 && n <= MAX_SEATS ? n : null;
};

/**
 * {baseURL}/{guestName}?prefix=mr&seats=2
 * The name is URL-encoded so spaces, "&", "/", "?" and non-Latin letters are safe.
 * "Dear" is the default, so it is left out of the URL.
 */
export const buildLink = (origin: string, key: PrefixKey, name: string, seats?: number | null) => {
  const url = new URL(`/${encodeURIComponent(name.trim())}`, origin);
  if (key !== 'dear') url.searchParams.set('prefix', key);
  if (seats) url.searchParams.set('seats', String(seats));
  return url.toString();
};
