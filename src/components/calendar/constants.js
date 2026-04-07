export const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
export const DAYS = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];

export const MONTH_THEMES = [
  {
    gradient: "from-[#0f2027] via-[#203a43] to-[#2c5364]",
    accent: "text-sky-400",
    bgAccent: "bg-sky-400",
    label: "Winter Silence",
  },
  {
    gradient: "from-[#1a1a2e] via-[#16213e] to-[#0f3460]",
    accent: "text-indigo-400",
    bgAccent: "bg-indigo-400",
    label: "Frozen Dusk",
  },
  {
    gradient: "from-[#0d1b2a] via-[#1b4332] to-[#2d6a4f]",
    accent: "text-emerald-400",
    bgAccent: "bg-emerald-400",
    label: "First Thaw",
  },
  {
    gradient: "from-[#1f0533] via-[#3d0066] to-[#6a0dad]",
    accent: "text-pink-400",
    bgAccent: "bg-pink-400",
    label: "Bloom",
  },
  {
    gradient: "from-[#1a0000] via-[#3b0000] to-[#7f1d1d]",
    accent: "text-red-400",
    bgAccent: "bg-red-400",
    label: "Rose Season",
  },
  {
    gradient: "from-[#0c1a00] via-[#1a3300] to-[#365314]",
    accent: "text-lime-400",
    bgAccent: "bg-lime-400",
    label: "Midsummer",
  },
  {
    gradient: "from-[#1c1000] via-[#3d2000] to-[#78350f]",
    accent: "text-amber-400",
    bgAccent: "bg-amber-400",
    label: "Golden Heat",
  },
  {
    gradient: "from-[#00111c] via-[#003049] to-[#0077b6]",
    accent: "text-cyan-400",
    bgAccent: "bg-cyan-400",
    label: "Open Water",
  },
  {
    gradient: "from-[#150500] via-[#3b0f00] to-[#7c2d12]",
    accent: "text-orange-400",
    bgAccent: "bg-orange-400",
    label: "Harvest",
  },
  {
    gradient: "from-[#0a0a0a] via-[#1c1c1c] to-[#374151]",
    accent: "text-gray-400",
    bgAccent: "bg-gray-400",
    label: "Overcast",
  },
  {
    gradient: "from-[#0f0f23] via-[#1e1b4b] to-[#312e81]",
    accent: "text-purple-400",
    bgAccent: "bg-purple-400",
    label: "Ember Nights",
  },
  {
    gradient: "from-[#041019] via-[#0c2a3f] to-[#1e3a5f]",
    accent: "text-blue-400",
    bgAccent: "bg-blue-400",
    label: "Deep Winter",
  },
];
export const INDIAN_HOLIDAYS = {
  "1-1": "New Year's Day",
  "1-14": "Makar Sankranti / Pongal",
  "1-26": "Republic Day",
  "3-3": "Holi",
  "3-20": "Eid-ul-Fitr",
  "4-2": "Mahavir Jayanti",
  "4-10": "Good Friday",
  "5-27": "Eid-ul-Adha",
  "8-15": "Independence Day",
  "8-26": "Janmashtami",
  "10-2": "Gandhi Jayanti",
  "10-20": "Dussehra",
  "11-8": "Diwali",
  "11-24": "Guru Nanak Jayanti",
  "12-25": "Christmas Day",
};

export const toKey = (y, m, d) => `${y}-${m}-${d}`;
