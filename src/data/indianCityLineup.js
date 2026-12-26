/**
 * Quick-discovery Indian city lineup.
 * Intentionally contains ZERO hardcoded temperatures, coordinates, or weather conditions.
 * Clicking any city queries the real Open-Meteo Geocoding API (IN-only) and Forecast API.
 */
export const INDIAN_CITY_LINEUP = [
  {
    name: 'Mumbai',
    state: 'Maharashtra',
    tag: 'Coastal Chaos',
    gradient: 'from-[#0066FF] via-[#00C2FF] to-[#38BDF8]',
    textClass: 'text-white',
    tilt: 'lg:-rotate-1',
  },
  {
    name: 'Delhi',
    state: 'NCR',
    tag: 'Capital Energy',
    gradient: 'from-[#FF4D00] via-[#FF7A00] to-[#FF2E93]',
    textClass: 'text-white',
    tilt: 'lg:rotate-1',
  },
  {
    name: 'Bengaluru',
    state: 'Karnataka',
    tag: 'Breezy Tech Hub',
    gradient: 'from-[#7C3AED] via-[#A855F7] to-[#EC4899]',
    textClass: 'text-white',
    tilt: 'lg:-rotate-1',
  },
  {
    name: 'Jaipur',
    state: 'Rajasthan',
    tag: 'Pink City Glow',
    gradient: 'from-[#FF2E93] via-[#FB7185] to-[#FBBF24]',
    textClass: 'text-white',
    tilt: 'lg:rotate-1',
  },
  {
    name: 'Kolkata',
    state: 'West Bengal',
    tag: 'Culture & Chai',
    gradient: 'from-[#4F46E5] via-[#7C3AED] to-[#06B6D4]',
    textClass: 'text-white',
    tilt: 'lg:-rotate-1',
  },
  {
    name: 'Chennai',
    state: 'Tamil Nadu',
    tag: 'Bay Breeze',
    gradient: 'from-[#F97316] via-[#FACC15] to-[#EC4899]',
    textClass: 'text-[#1E102E]',
    tilt: 'lg:rotate-1',
  },
  {
    name: 'Kochi',
    state: 'Kerala',
    tag: 'Lagoon Skies',
    gradient: 'from-[#06B6D4] via-[#10B981] to-[#3B82F6]',
    textClass: 'text-white',
    tilt: 'lg:-rotate-1',
  },
  {
    name: 'Shimla',
    state: 'Himachal Pradesh',
    tag: 'Mountain Air',
    gradient: 'from-[#3B82F6] via-[#8B5CF6] to-[#C084FC]',
    textClass: 'text-white',
    tilt: 'lg:rotate-1',
  },
];
