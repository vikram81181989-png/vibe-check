import { useCallback, useMemo, useRef, useState } from 'react';
import BentoWidgets from './components/BentoWidgets';
import CityLineup from './components/CityLineup';
import DailyForecast from './components/DailyForecast';
import Footer from './components/Footer';
import Header from './components/Header';
import HeroSearch from './components/HeroSearch';
import HourlyForecast from './components/HourlyForecast';
import MainWeatherCard from './components/MainWeatherCard';
import { EmptyState, ErrorState, LoadingState } from './components/StatusStates';
import { fetchIndiaWeather, searchIndianCities } from './services/weatherApi';
import { resolveWeatherVibe } from './utils/weatherCodes';

export default function App() {
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [weatherData, setWeatherData] = useState(null);
  const [status, setStatus] = useState('idle'); // 'idle' | 'loading' | 'success' | 'error'
  const [errorMessage, setErrorMessage] = useState('');
  const [isRefreshing, setIsRefreshing] = useState(false);

  const searchInputRef = useRef(null);
  const forecastSectionRef = useRef(null);

  const scrollToForecast = useCallback(() => {
    window.setTimeout(() => {
      forecastSectionRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }, 80);
  }, []);

  const focusSearch = useCallback(() => {
    const el = document.getElementById('search-hub');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    window.setTimeout(() => {
      searchInputRef.current?.focus();
    }, 240);
  }, []);

  const loadWeatherForLocation = useCallback(
    async (location, { refresh = false, scroll = true } = {}) => {
      setSelectedLocation(location);
      setErrorMessage('');

      if (refresh) {
        setIsRefreshing(true);
      } else {
        setStatus('loading');
      }

      if (scroll) {
        scrollToForecast();
      }

      try {
        const result = await fetchIndiaWeather(location.latitude, location.longitude);
        setWeatherData(result);
        setStatus('success');
      } catch (err) {
        setErrorMessage(
          err?.message || 'Unable to fetch live weather from Open-Meteo.'
        );
        setStatus('error');
      } finally {
        setIsRefreshing(false);
      }
    },
    [scrollToForecast]
  );

  // Clicking a city in "THE CITY LINEUP" runs a real India-only Geocoding lookup first
  const handlePickLineupCity = useCallback(
    async (cityName) => {
      setStatus('loading');
      setErrorMessage('');
      setSelectedLocation({ name: cityName, state: '', country: 'India' });
      scrollToForecast();

      try {
        const matches = await searchIndianCities(cityName);
        if (matches.length === 0) {
          throw new Error(`Could not find "${cityName}" in Open-Meteo India geocoding.`);
        }
        await loadWeatherForLocation(matches[0], { refresh: false, scroll: false });
      } catch (err) {
        setErrorMessage(err?.message || `Failed to load weather for ${cityName}.`);
        setStatus('error');
      }
    },
    [loadWeatherForLocation, scrollToForecast]
  );

  const handleRefresh = useCallback(() => {
    if (selectedLocation?.latitude != null && selectedLocation?.longitude != null) {
      loadWeatherForLocation(selectedLocation, { refresh: true, scroll: false });
    }
  }, [loadWeatherForLocation, selectedLocation]);

  const weatherVibe = useMemo(() => {
    if (!weatherData?.current) return null;
    return resolveWeatherVibe(weatherData.current);
  }, [weatherData]);

  return (
    <div id="top" className="min-h-screen w-full flex flex-col overflow-x-clip">
      <Header
        onJumpToSearch={focusSearch}
        hasWeather={status === 'success' && Boolean(weatherData)}
      />

      <main className="flex-1 w-full">
        {/* Hero + Live Open-Meteo India Search */}
        <HeroSearch
          onSelectLocation={(loc) => loadWeatherForLocation(loc, { scroll: true })}
          inputRef={searchInputRef}
          compact={status === 'success'}
        />

        {/* Weather Result / Status Area */}
        <div
          id="live-forecast"
          ref={forecastSectionRef}
          className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10 space-y-6 scroll-mt-24"
        >
          {status === 'loading' ? (
            <LoadingState cityName={selectedLocation?.name} />
          ) : null}

          {status === 'error' ? (
            <ErrorState
              message={errorMessage}
              onRetry={
                selectedLocation?.latitude != null
                  ? () => loadWeatherForLocation(selectedLocation, { scroll: false })
                  : selectedLocation?.name
                  ? () => handlePickLineupCity(selectedLocation.name)
                  : undefined
              }
              onSearchAgain={focusSearch}
            />
          ) : null}

          {status === 'idle' ? <EmptyState onFocusSearch={focusSearch} /> : null}

          {status === 'success' && weatherData && weatherVibe && selectedLocation ? (
            <div className="space-y-6">
              <MainWeatherCard
                location={selectedLocation}
                weather={weatherData}
                vibe={weatherVibe}
                onRefresh={handleRefresh}
                onNewCity={focusSearch}
                isRefreshing={isRefreshing}
              />

              <BentoWidgets weather={weatherData} vibe={weatherVibe} />

              <HourlyForecast
                hourly={weatherData.hourly}
                currentTime={weatherData.current.time}
              />

              <DailyForecast daily={weatherData.daily} />
            </div>
          ) : null}
        </div>

        {/* Playful India City Discovery Section (Zero Mock Readings) */}
        <CityLineup
          onPickCity={handlePickLineupCity}
          activeCityName={selectedLocation?.name}
          disabled={status === 'loading'}
        />
      </main>

      <Footer onJumpToSearch={focusSearch} />
    </div>
  );
}
