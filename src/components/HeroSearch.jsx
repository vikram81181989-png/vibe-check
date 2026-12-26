import { Loader2, MapPin, Search, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { searchIndianCities } from '../services/weatherApi';
import { MASCOT_ASSETS } from '../utils/weatherCodes';
import WeatherMascot from './WeatherMascot';

export default function HeroSearch({
  onSelectLocation,
  inputRef,
  compact = false,
}) {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(0);
  const [hasSearchedOnce, setHasSearchedOnce] = useState(false);
  const wrapperRef = useRef(null);

  // Close dropdown on outside click
  useEffect(() => {
    function handleOutside(event) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  // Debounced live Open-Meteo Geocoding search scoped strictly to India (IN)
  useEffect(() => {
    const trimmed = query.trim();
    if (trimmed.length < 2) {
      setSuggestions([]);
      setSearchError('');
      setIsSearching(false);
      setHasSearchedOnce(false);
      return undefined;
    }

    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      setIsSearching(true);
      setSearchError('');
      try {
        const results = await searchIndianCities(trimmed, controller.signal);
        setSuggestions(results);
        setHighlightedIndex(0);
        setHasSearchedOnce(true);
      } catch (err) {
        if (err.name === 'AbortError') return;
        setSuggestions([]);
        setHasSearchedOnce(true);
        setSearchError('Could not reach city search right now. Please try again.');
      } finally {
        setIsSearching(false);
      }
    }, 280);

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  const handleChoose = (city) => {
    setQuery(city.state ? `${city.name}, ${city.state}` : city.name);
    setIsOpen(false);
    setSuggestions([]);
    onSelectLocation(city);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const trimmed = query.trim();
    if (trimmed.length < 2) return;

    if (suggestions.length > 0 && isOpen) {
      handleChoose(suggestions[highlightedIndex] || suggestions[0]);
      return;
    }

    // Immediate lookup on Enter if suggestions aren't loaded yet
    setIsSearching(true);
    setSearchError('');
    setIsOpen(true);
    try {
      const results = await searchIndianCities(trimmed);
      setHasSearchedOnce(true);
      if (results.length > 0) {
        handleChoose(results[0]);
      } else {
        setSuggestions([]);
      }
    } catch {
      setSearchError('Could not reach city search right now. Please try again.');
    } finally {
      setIsSearching(false);
    }
  };

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setIsOpen(true);
      if (suggestions.length > 0) {
        setHighlightedIndex((prev) => (prev + 1) % suggestions.length);
      }
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setIsOpen(true);
      if (suggestions.length > 0) {
        setHighlightedIndex((prev) => (prev - 1 + suggestions.length) % suggestions.length);
      }
    } else if (event.key === 'Escape') {
      setIsOpen(false);
    }
  };

  const clearInput = () => {
    setQuery('');
    setSuggestions([]);
    setSearchError('');
    setHasSearchedOnce(false);
    setIsOpen(false);
    inputRef?.current?.focus();
  };

  return (
    <section
      id="search-hub"
      className={`relative w-full scroll-mt-24 px-4 sm:px-6 lg:px-10 ${
        compact ? 'pt-8 pb-6' : 'pt-10 pb-10 sm:pt-14 sm:pb-14'
      }`}
    >
      <div className="relative mx-auto max-w-4xl text-center">
        {/* Decorative floating 3D clay mascots on wider viewports */}
        {!compact ? (
          <>
            <div className="hidden lg:block absolute -left-24 top-2 -rotate-12 pointer-events-none">
              <WeatherMascot mascot={MASCOT_ASSETS.sunny} className="w-28 h-28" />
            </div>
            <div className="hidden lg:block absolute -right-24 top-8 rotate-12 pointer-events-none">
              <WeatherMascot
                mascot={MASCOT_ASSETS.rain}
                className="w-28 h-28"
                roundedClass="rounded-[30px]"
              />
            </div>
          </>
        ) : null}

        <p className="font-mono text-xs sm:text-[13px] font-bold uppercase tracking-[0.18em] text-[#FFE600] mb-3">
          India Live Sky · Open-Meteo
        </p>

        <h1
          className={`font-display font-bold uppercase text-white leading-[0.98] tracking-tight text-balance drop-shadow-[0_6px_24px_rgba(14,4,40,0.45)] ${
            compact
              ? 'text-3xl sm:text-4xl'
              : 'text-[clamp(2.6rem,7vw,5rem)]'
          }`}
        >
          WHAT&apos;S THE VIBE{' '}
          <span className="bg-gradient-to-r from-[#FFE600] via-[#FF7A00] to-[#FF2E93] bg-clip-text text-transparent">
            TODAY?
          </span>
        </h1>

        <p className="mt-3 sm:mt-4 text-base sm:text-lg font-medium text-white/85 max-w-xl mx-auto">
          Your city. Your weather. Your daily vibe. Search any city across India
          for real live skies, hourly drops, and a 7-day outlook.
        </p>

        {/* Prominent Rainbow-Outlined Search Bar */}
        <div ref={wrapperRef} className="relative mx-auto max-w-2xl mt-7 sm:mt-8 text-left">
          <form onSubmit={handleSubmit} role="search">
            <div className="rainbow-search-ring rounded-full p-[3px]">
              <div className="flex items-center bg-[#180B33]/95 backdrop-blur-xl rounded-full pl-5 pr-2 py-2 gap-2">
                <Search
                  className="w-5 h-5 text-[#00D4FF] shrink-0"
                  strokeWidth={2.5}
                  aria-hidden="true"
                />

                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onFocus={() => {
                    if (query.trim().length >= 2) setIsOpen(true);
                  }}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setIsOpen(true);
                  }}
                  onKeyDown={handleKeyDown}
                  placeholder="Drop your city..."
                  aria-label="Search Indian city for live weather"
                  aria-autocomplete="list"
                  aria-expanded={isOpen}
                  aria-controls="india-city-suggestions"
                  autoComplete="off"
                  className="w-full min-w-0 bg-transparent text-white placeholder:text-white/55 font-body text-base sm:text-lg font-semibold focus:outline-none py-1.5"
                />

                {isSearching ? (
                  <Loader2
                    className="w-5 h-5 text-[#FFE600] animate-spin shrink-0 mr-1"
                    aria-label="Searching Indian cities"
                  />
                ) : query ? (
                  <button
                    type="button"
                    onClick={clearInput}
                    aria-label="Clear city search"
                    className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                ) : null}

                <button
                  type="submit"
                  className="shrink-0 whitespace-nowrap rounded-full bg-gradient-to-r from-[#00D4FF] via-[#3B82F6] to-[#FF2E93] text-white font-display font-bold text-sm sm:text-base px-5 sm:px-6 py-2.5 shadow-[0_8px_18px_-6px_rgba(0,212,255,0.6)] hover:brightness-110 active:scale-95 transition-all cursor-pointer"
                >
                  Check
                </button>
              </div>
            </div>
          </form>

          {/* Autocomplete Dropdown */}
          {isOpen && (suggestions.length > 0 || searchError || (hasSearchedOnce && !isSearching)) ? (
            <div
              id="india-city-suggestions"
              role="listbox"
              aria-label="Indian city search suggestions"
              className="absolute left-0 right-0 top-[calc(100%+12px)] z-30 rounded-[26px] bg-[#1A0D38]/95 backdrop-blur-2xl border border-white/25 shadow-[0_24px_60px_-12px_rgba(6,2,20,0.85)] overflow-hidden"
            >
              {searchError ? (
                <div className="px-5 py-4 text-sm font-medium text-[#FFB4C8]">
                  {searchError}
                </div>
              ) : suggestions.length > 0 ? (
                <ul className="divide-y divide-white/10 max-h-80 overflow-y-auto">
                  {suggestions.map((city, idx) => {
                    const active = idx === highlightedIndex;
                    return (
                      <li key={city.id} role="option" aria-selected={active}>
                        <button
                          type="button"
                          onMouseEnter={() => setHighlightedIndex(idx)}
                          onClick={() => handleChoose(city)}
                          className={`w-full text-left px-5 py-3.5 flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                            active
                              ? 'bg-gradient-to-r from-[#FF2E93]/35 to-[#00D4FF]/35 text-white'
                              : 'text-white/90 hover:bg-white/10'
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span className="w-9 h-9 rounded-2xl bg-white/15 flex items-center justify-center shrink-0">
                              <MapPin className="w-4 h-4 text-[#FFE600]" aria-hidden="true" />
                            </span>
                            <div className="min-w-0">
                              <div className="font-display font-semibold text-base truncate">
                                {city.name}
                              </div>
                              <div className="text-xs text-white/65 truncate">
                                {[city.state, 'India'].filter(Boolean).join(', ')}
                              </div>
                            </div>
                          </div>

                          <span className="font-mono text-[11px] text-white/60 tabular-nums shrink-0">
                            {city.latitude.toFixed(2)}°N, {city.longitude.toFixed(2)}°E
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <div className="px-5 py-5 text-center space-y-1">
                  <div className="font-display text-base text-white">
                    No Indian city found for &ldquo;{query.trim()}&rdquo;
                  </div>
                  <p className="text-xs text-white/65">
                    Search is currently scoped to India (country code IN). Try Mumbai, Pune, Kochi, or Gangtok.
                  </p>
                </div>
              )}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
