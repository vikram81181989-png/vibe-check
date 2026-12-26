import { Search } from 'lucide-react';

export default function Header({ onJumpToSearch, hasWeather }) {
  return (
    <header className="sticky top-0 z-40 w-full px-4 sm:px-6 lg:px-10 pt-3">
      <div className="mx-auto max-w-6xl glossy-glass rounded-full px-5 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#top"
          className="font-display font-bold text-xl sm:text-2xl tracking-tight text-white whitespace-nowrap shrink-0 hover:text-neon-yellow transition-colors"
        >
          VibeCheck
        </a>

        {/* Zone 2: Concise single-line nav links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-semibold text-white/85"
        >
          <a
            href="#search-hub"
            className="hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            Search
          </a>
          {hasWeather ? (
            <a
              href="#live-forecast"
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Forecast
            </a>
          ) : null}
          <a
            href="#city-lineup"
            className="hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            City Lineup
          </a>
          <a
            href="#source-info"
            className="hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            Data Source
          </a>
        </nav>

        {/* Zone 3: Single primary action */}
        <button
          type="button"
          onClick={onJumpToSearch}
          className="shrink-0 whitespace-nowrap rounded-full bg-gradient-to-r from-[#FFE600] via-[#FF8A00] to-[#FF2E93] text-[#1A0B2E] font-display font-bold text-xs sm:text-sm px-4 sm:px-5 py-2 shadow-[0_8px_20px_-6px_rgba(255,46,147,0.6)] hover:brightness-110 active:scale-95 transition-all flex items-center gap-1.5 cursor-pointer"
        >
          <Search className="w-3.5 h-3.5 stroke-[2.75]" aria-hidden="true" />
          <span>Search City</span>
        </button>
      </div>
    </header>
  );
}
