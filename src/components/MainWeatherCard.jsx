import { MapPin, RefreshCw, Search } from 'lucide-react';
import { formatISTDateTime } from '../utils/weatherCodes';
import WeatherMascot from './WeatherMascot';

export default function MainWeatherCard({
  location,
  weather,
  vibe,
  onRefresh,
  onNewCity,
  isRefreshing,
}) {
  const current = weather.current;
  const tempRounded = Math.round(current.temperature_2m);
  const feelsRounded = Math.round(current.apparent_temperature);
  const currentLocalLabel = formatISTDateTime(weather.fetchedAt);
  const obsTimeLabel = formatISTDateTime(current.time ? `${current.time}+05:30` : weather.fetchedAt);

  return (
    <article
      className={`glossy-card rounded-[32px] bg-gradient-to-br ${vibe.cardGradient} ${vibe.textClass} p-6 sm:p-8 lg:p-10`}
    >
      <div className="relative z-10 flex flex-col gap-6">
        {/* Top Row: Eyebrow + Location + Refresh */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5 min-w-0">
            <div className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-white/85">
              THE SKY RN · {weather.timezone}
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <MapPin className="w-5 h-5 shrink-0 text-[#FFE600]" strokeWidth={2.5} aria-hidden="true" />
              <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl tracking-tight leading-none">
                {location.name}
              </h2>
              <span className="text-base sm:text-lg font-semibold text-white/80">
                {[location.state, location.country].filter(Boolean).join(', ')}
              </span>
            </div>
            <div className="text-xs sm:text-sm font-medium text-white/80 tabular-nums">
              {obsTimeLabel} IST · {location.latitude.toFixed(2)}°N, {location.longitude.toFixed(2)}°E
            </div>
          </div>

          <button
            type="button"
            onClick={onRefresh}
            disabled={isRefreshing}
            aria-label="Refresh live weather"
            className="shrink-0 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-md border border-white/35 px-4 py-2 text-xs font-display font-bold uppercase tracking-wide text-white flex items-center gap-2 transition-all active:scale-95 cursor-pointer disabled:opacity-60"
          >
            <RefreshCw
              className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin' : ''}`}
              aria-hidden="true"
            />
            <span>{isRefreshing ? 'Refreshing' : 'Refresh'}</span>
          </button>
        </div>

        {/* Center Hero Split: Giant Temp & Personality + Large 3D Clay Mascot */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 items-center py-2">
          <div className="md:col-span-7 space-y-3">
            <div className="flex items-baseline gap-3 flex-wrap">
              <span className="font-display font-bold text-[clamp(4.25rem,11vw,7.5rem)] leading-[0.88] tracking-tight tabular-nums drop-shadow-[0_10px_24px_rgba(12,4,36,0.28)]">
                {tempRounded}°C
              </span>
            </div>

            <div className="text-lg sm:text-xl font-bold text-white/95">
              It&apos;s giving {tempRounded}°C.
              <span className="font-medium text-white/80 ml-2">
                Feels like {feelsRounded}°C
              </span>
            </div>

            <div className="pt-2 space-y-2">
              <div className="text-xs font-mono uppercase tracking-[0.14em] text-white/80">
                Today&apos;s mood · {vibe.conditionLabel}
              </div>
              <p className="font-display font-bold text-2xl sm:text-3xl lg:text-[2.1rem] leading-[1.06] tracking-tight text-balance">
                {vibe.headline}
              </p>
              <p className="text-sm sm:text-base text-white/88 max-w-xl leading-relaxed">
                {vibe.subline}
              </p>
            </div>
          </div>

          <div className="md:col-span-5 flex justify-center md:justify-end">
            <WeatherMascot
              mascot={vibe.mascot}
              className="w-52 h-52 sm:w-64 sm:h-64 lg:w-72 lg:h-72"
              roundedClass="rounded-[34px]"
            />
          </div>
        </div>

        {/* Playful Footer Bar with Source & Last-Updated Time */}
        <div className="pt-5 border-t border-white/25 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="font-display font-bold text-base sm:text-lg tracking-tight text-[#FFE600]">
              HOW&apos;S YOUR DAY LOOKING?
            </div>
            <div className="font-mono text-[11px] text-white/80 tabular-nums">
              Source: {weather.source} · Updated {currentLocalLabel} IST
            </div>
          </div>

          <button
            type="button"
            onClick={onNewCity}
            className="shrink-0 whitespace-nowrap rounded-full bg-white text-[#1A0B2E] hover:bg-[#FFE600] font-display font-bold text-xs sm:text-sm uppercase tracking-wide px-5 py-2.5 shadow-[0_10px_24px_-8px_rgba(0,0,0,0.4)] flex items-center justify-center gap-2 transition-all active:scale-95 cursor-pointer"
          >
            <Search className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
            <span>New City, New Vibe.</span>
          </button>
        </div>
      </div>
    </article>
  );
}
