/**
 * Open-Meteo API client for VibeCheck (India-only stage).
 * Uses real live responses with zero hardcoded weather data.
 *
 * Future stage: swap these calls with our own Python FastAPI + IMD backend.
 */

const GEOCODING_BASE_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const FORECAST_BASE_URL = 'https://api.open-meteo.com/v1/forecast';
export const INDIA_TIMEZONE = 'Asia/Kolkata';

/**
 * Search real Indian cities via Open-Meteo Geocoding API.
 * Requests up to 15 results scoped to India and strictly verifies country_code === 'IN'.
 *
 * @param {string} query - City name typed by the user
 * @param {AbortSignal} [signal] - Optional abort signal for canceling stale searches
 * @returns {Promise<Array>} Normalized list of Indian locations with real lat/lon
 */
export async function searchIndianCities(query, signal) {
  const cleaned = query.trim();
  if (cleaned.length < 2) {
    return [];
  }

  const params = new URLSearchParams({
    name: cleaned,
    count: '15',
    language: 'en',
    format: 'json',
    countryCode: 'IN',
  });

  const url = `${GEOCODING_BASE_URL}?${params.toString()}`;
  const response = await fetch(url, { signal });

  if (!response.ok) {
    throw new Error(`City search failed (${response.status}).`);
  }

  const data = await response.json();
  const rawResults = Array.isArray(data?.results) ? data.results : [];

  // Strictly enforce India-only results (country_code === 'IN')
  return rawResults
    .filter((item) => String(item.country_code || '').toUpperCase() === 'IN')
    .slice(0, 8)
    .map((item) => ({
      id: item.id ?? `${item.latitude}-${item.longitude}`,
      name: item.name,
      state: item.admin1 || '',
      district: item.admin2 || '',
      country: item.country || 'India',
      countryCode: 'IN',
      latitude: item.latitude,
      longitude: item.longitude,
      elevation: item.elevation ?? null,
      population: item.population ?? null,
      timezone: INDIA_TIMEZONE,
    }));
}

/**
 * Fetch live current weather, hourly forecast, and 7-day daily forecast from Open-Meteo.
 * Explicitly requests Celsius, km/h wind, mm precipitation, and Asia/Kolkata timezone.
 *
 * @param {number} latitude
 * @param {number} longitude
 * @returns {Promise<object>} Raw parsed Open-Meteo JSON plus fetch timestamp
 */
export async function fetchIndiaWeather(latitude, longitude) {
  if (typeof latitude !== 'number' || typeof longitude !== 'number') {
    throw new Error('Invalid coordinates for weather request.');
  }

  const params = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    current: [
      'temperature_2m',
      'relative_humidity_2m',
      'apparent_temperature',
      'is_day',
      'precipitation',
      'weather_code',
      'wind_speed_10m',
    ].join(','),
    hourly: [
      'temperature_2m',
      'precipitation_probability',
      'precipitation',
      'weather_code',
      'wind_speed_10m',
      'is_day',
    ].join(','),
    daily: [
      'weather_code',
      'temperature_2m_max',
      'temperature_2m_min',
      'sunrise',
      'sunset',
      'precipitation_sum',
      'precipitation_probability_max',
      'wind_speed_10m_max',
    ].join(','),
    temperature_unit: 'celsius',
    wind_speed_unit: 'kmh',
    precipitation_unit: 'mm',
    forecast_days: '7',
    timezone: INDIA_TIMEZONE,
  });

  const url = `${FORECAST_BASE_URL}?${params.toString()}`;
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Weather API responded with status ${response.status}.`);
  }

  const data = await response.json();

  if (!data || !data.current) {
    throw new Error('Incomplete weather data returned by Open-Meteo.');
  }

  return {
    raw: data,
    current: data.current,
    currentUnits: data.current_units || {},
    hourly: data.hourly || null,
    daily: data.daily || null,
    timezone: data.timezone || INDIA_TIMEZONE,
    fetchedAt: new Date().toISOString(),
    source: 'Open-Meteo Forecast API',
    requestUrl: url,
  };
}
