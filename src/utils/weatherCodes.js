/**
 * Transparent WMO weather-code mapping, 3D mascot resolver,
 * and rules-based Gen-Z weather personality generator.
 */

export const MASCOT_ASSETS = {
  sunny: {
    src: '/src/assets/images/mascot_sunny_clear_1798276925249.jpg',
    alt: 'Glossy 3D clay smiling sun character',
    fallbackEmoji: 'sun',
  },
  hot: {
    src: '/src/assets/images/mascot_hot_fire_1798276925473.jpg',
    alt: 'Expressive 3D clay melting fiery sun character',
    fallbackEmoji: 'flame',
  },
  rain: {
    src: '/src/assets/images/mascot_rain_cloud_1798276926528.jpg',
    alt: 'Cute 3D clay rain cloud character with raindrops',
    fallbackEmoji: 'rain',
  },
  thunder: {
    src: '/src/assets/images/mascot_thunder_storm_1798276926094.jpg',
    alt: 'Playful 3D clay storm cloud character with glowing lightning bolt',
    fallbackEmoji: 'thunder',
  },
  cold: {
    src: '/src/assets/images/mascot_cold_ice_1798276926431.jpg',
    alt: 'Cute shivering 3D clay ice cube character wearing a pink knit scarf',
    fallbackEmoji: 'cold',
  },
  cloudy: {
    src: '/src/assets/images/mascot_partly_cloudy_1798276926350.jpg',
    alt: 'Playful 3D clay sun peeking behind a fluffy white cloud',
    fallbackEmoji: 'cloud',
  },
};

export const WMO_CODE_MAP = {
  0: { label: 'Clear Sky', category: 'clear' },
  1: { label: 'Mainly Clear', category: 'clear' },
  2: { label: 'Partly Cloudy', category: 'cloudy' },
  3: { label: 'Overcast', category: 'cloudy' },
  45: { label: 'Foggy', category: 'fog' },
  48: { label: 'Dense Frost Fog', category: 'fog' },
  51: { label: 'Light Drizzle', category: 'rain' },
  53: { label: 'Moderate Drizzle', category: 'rain' },
  55: { label: 'Heavy Drizzle', category: 'rain' },
  56: { label: 'Freezing Drizzle', category: 'rain' },
  57: { label: 'Heavy Freezing Drizzle', category: 'rain' },
  61: { label: 'Slight Rain', category: 'rain' },
  63: { label: 'Moderate Rain', category: 'rain' },
  65: { label: 'Heavy Rain', category: 'rain' },
  66: { label: 'Freezing Rain', category: 'rain' },
  67: { label: 'Heavy Freezing Rain', category: 'rain' },
  71: { label: 'Light Snowfall', category: 'cold' },
  73: { label: 'Moderate Snowfall', category: 'cold' },
  75: { label: 'Heavy Snowfall', category: 'cold' },
  77: { label: 'Snow Grains', category: 'cold' },
  80: { label: 'Light Rain Showers', category: 'rain' },
  81: { label: 'Moderate Rain Showers', category: 'rain' },
  82: { label: 'Heavy Rain Showers', category: 'rain' },
  85: { label: 'Light Snow Showers', category: 'cold' },
  86: { label: 'Heavy Snow Showers', category: 'cold' },
  95: { label: 'Thunderstorm', category: 'thunder' },
  96: { label: 'Thunderstorm with Hail', category: 'thunder' },
  99: { label: 'Severe Thunderstorm', category: 'thunder' },
};

export function decodeWeatherCode(code) {
  return (
    WMO_CODE_MAP[code] || {
      label: 'Mixed Skies',
      category: 'cloudy',
    }
  );
}

/**
 * Transparent rule engine producing the mascot, gradient theme, and Gen-Z personality
 * strictly from actual Open-Meteo temperature, precipitation, and WMO weather code.
 */
export function resolveWeatherVibe(current) {
  const code = Number(current?.weather_code ?? 2);
  const temp = Number(current?.temperature_2m ?? 25);
  const precipitation = Number(current?.precipitation ?? 0);
  const decoded = decodeWeatherCode(code);

  // Rule 1: Thunderstorm codes take priority
  if (decoded.category === 'thunder') {
    return {
      conditionLabel: decoded.label,
      category: 'thunder',
      mascot: MASCOT_ASSETS.thunder,
      headline: 'STORM ENERGY, STAY COZY.',
      subline: 'Thunder detected overhead — prime window for indoor playlists and chai.',
      moodLabel: 'Electric & Dramatic',
      moodTip: 'Best vibe: Cancel rooftop plans, charge your phone.',
      cardGradient: 'from-[#4C1D95] via-[#7C3AED] to-[#EC4899]',
      textClass: 'text-white',
      accentChipClass: 'bg-[#FFF04D] text-[#1A103D]',
      ruleReason: `Weather code ${code} (${decoded.label})`,
    };
  }

  // Rule 2: Active rain/drizzle/showers or measurable precipitation
  if (decoded.category === 'rain' || precipitation > 0.2) {
    return {
      conditionLabel: decoded.label,
      category: 'rain',
      mascot: MASCOT_ASSETS.rain,
      headline: 'INDOOR PLANS? SAY LESS.',
      subline: 'Wet skies outside. Umbrella mandatory if you step off the porch.',
      moodLabel: 'Cozy Rain Mode',
      moodTip: 'Best vibe: Hot snacks, lo-fi queues, waterproof shoes.',
      cardGradient: 'from-[#0284C7] via-[#2563EB] to-[#7C3AED]',
      textClass: 'text-white',
      accentChipClass: 'bg-[#7DF9FF] text-[#0E1E40]',
      ruleReason:
        precipitation > 0.2
          ? `Precipitation at ${precipitation.toFixed(1)} mm`
          : `Weather code ${code} (${decoded.label})`,
    };
  }

  // Rule 3: Extreme/high heat (India summer rule: >= 34°C)
  if (temp >= 34) {
    return {
      conditionLabel: decoded.label,
      category: 'hot',
      mascot: MASCOT_ASSETS.hot,
      headline: 'THE SUN IS DOING TOO MUCH.',
      subline: 'Serious heat out there. Hydrate early, stick to shade, wear breathable fits.',
      moodLabel: 'Melt Mode',
      moodTip: 'Best vibe: Iced drinks, SPF, indoor errands before noon.',
      cardGradient: 'from-[#FF4D00] via-[#FF6B35] to-[#FF2E93]',
      textClass: 'text-white',
      accentChipClass: 'bg-[#FFF04D] text-[#2A0E00]',
      ruleReason: `Temperature is ${Math.round(temp)}°C (≥ 34°C threshold)`,
    };
  }

  // Rule 4: Cold / snow / chilly (<= 16°C)
  if (decoded.category === 'cold' || temp <= 16) {
    return {
      conditionLabel: decoded.label,
      category: 'cold',
      mascot: MASCOT_ASSETS.cold,
      headline: "IT'S FREEZER MODE.",
      subline: 'Crisp chill in the air. Time to actually pull out your favorite hoodie.',
      moodLabel: 'Shiver Chic',
      moodTip: 'Best vibe: Layered knits, hot coffee, sunny bench spots.',
      cardGradient: 'from-[#06B6D4] via-[#3B82F6] to-[#8B5CF6]',
      textClass: 'text-white',
      accentChipClass: 'bg-[#FF66C4] text-[#1A0826]',
      ruleReason:
        decoded.category === 'cold'
          ? `Weather code ${code} (${decoded.label})`
          : `Temperature is ${Math.round(temp)}°C (≤ 16°C threshold)`,
    };
  }

  // Rule 5: Clear / mainly clear sky
  if (decoded.category === 'clear') {
    return {
      conditionLabel: decoded.label,
      category: 'clear',
      mascot: MASCOT_ASSETS.sunny,
      headline: 'THE SKY UNDERSTOOD THE ASSIGNMENT.',
      subline: 'Bright, clean visibility with easygoing daylight. Go claim the golden hour.',
      moodLabel: 'Peak Daylight',
      moodTip: 'Best vibe: Sunglasses on, long walk, iced latte run.',
      cardGradient: 'from-[#0066FF] via-[#00C2FF] to-[#FF8A00]',
      textClass: 'text-white',
      accentChipClass: 'bg-[#FFF04D] text-[#0D1B3E]',
      ruleReason: `Weather code ${code} (${decoded.label})`,
    };
  }

  // Rule 6: Partly cloudy, overcast, or fog
  return {
    conditionLabel: decoded.label,
    category: 'cloudy',
    mascot: MASCOT_ASSETS.cloudy,
    headline:
      decoded.category === 'fog'
        ? 'MISTY, LOW-KEY, CINEMATIC.'
        : 'SOFT CLOUDS, CHILL AGENDA.',
    subline:
      decoded.category === 'fog'
        ? 'Low visibility haze right now. Take travel slow and enjoy the cozy mood.'
        : 'Diffused light and balanced temps — ideal for wandering without squinting.',
    moodLabel: decoded.category === 'fog' ? 'Hazy & Dreamy' : 'Balanced & Easy',
    moodTip: 'Best vibe: Street walks, light jacket, café window seat.',
    cardGradient: 'from-[#7C3AED] via-[#C026D3] to-[#FF6B6B]',
    textClass: 'text-white',
    accentChipClass: 'bg-[#FFF04D] text-[#240B3D]',
    ruleReason: `Weather code ${code} (${decoded.label})`,
  };
}

/**
 * Format an ISO timestamp in Asia/Kolkata (IST).
 */
export function formatISTDateTime(isoString) {
  if (!isoString) return '—';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return isoString;

  return new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(date);
}

/**
 * Format Open-Meteo local hourly/sunrise strings (already in Asia/Kolkata) like "2026-12-26T14:00".
 */
export function formatLocalClock(localIso) {
  if (!localIso || !localIso.includes('T')) return '—';
  const [, timePart] = localIso.split('T');
  const [hourStr, minStr] = timePart.split(':');
  const hour = Number(hourStr);
  const minute = Number(minStr || '0');
  const suffix = hour >= 12 ? 'PM' : 'AM';
  const hour12 = hour % 12 === 0 ? 12 : hour % 12;
  return `${hour12}:${String(minute).padStart(2, '0')} ${suffix}`;
}

export function formatShortHour(localIso) {
  if (!localIso || !localIso.includes('T')) return '—';
  const [, timePart] = localIso.split('T');
  const hour = Number(timePart.split(':')[0]);
  const suffix = hour >= 12 ? 'PM' : 'AM';
  const hour12 = hour % 12 === 0 ? 12 : hour % 12;
  return `${hour12} ${suffix}`;
}

export function formatWeekdayShort(dateString, index) {
  if (index === 0) return 'Today';
  if (index === 1) return 'Tomorrow';
  const date = new Date(`${dateString}T12:00:00+05:30`);
  if (Number.isNaN(date.getTime())) return dateString;
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  }).format(date);
}

/**
 * Build the next 24 hours slice starting from the current IST hour.
 */
export function buildNext24Hours(hourly, currentTime) {
  if (!hourly || !Array.isArray(hourly.time)) return [];

  // Match Open-Meteo's current hour key (e.g. "2026-12-26T14:00")
  const currentHourPrefix = currentTime ? currentTime.slice(0, 13) : '';
  let startIndex = hourly.time.findIndex((t) => t.startsWith(currentHourPrefix));
  if (startIndex < 0) startIndex = 0;

  return hourly.time.slice(startIndex, startIndex + 24).map((time, idx) => ({
    time,
    label: idx === 0 ? 'Now' : formatShortHour(time),
    temperature: hourly.temperature_2m?.[startIndex + idx],
    precipProb: hourly.precipitation_probability?.[startIndex + idx],
    precipitation: hourly.precipitation?.[startIndex + idx],
    windSpeed: hourly.wind_speed_10m?.[startIndex + idx],
    weatherCode: hourly.weather_code?.[startIndex + idx],
    isDay: hourly.is_day?.[startIndex + idx],
  }));
}

/**
 * Build 7-day forecast array from Open-Meteo daily payload.
 */
export function buildDailyForecast(daily) {
  if (!daily || !Array.isArray(daily.time)) return [];

  return daily.time.map((date, idx) => ({
    date,
    dayLabel: formatWeekdayShort(date, idx),
    weatherCode: daily.weather_code?.[idx],
    maxTemp: daily.temperature_2m_max?.[idx],
    minTemp: daily.temperature_2m_min?.[idx],
    precipSum: daily.precipitation_sum?.[idx],
    precipProbMax: daily.precipitation_probability_max?.[idx],
    windMax: daily.wind_speed_10m_max?.[idx],
    sunrise: daily.sunrise?.[idx],
    sunset: daily.sunset?.[idx],
  }));
}
