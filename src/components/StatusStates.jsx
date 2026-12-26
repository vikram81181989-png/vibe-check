import { AlertTriangle, RefreshCw, Search } from 'lucide-react';
import { MASCOT_ASSETS } from '../utils/weatherCodes';
import WeatherMascot from './WeatherMascot';

export function LoadingState({ cityName }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="glossy-card rounded-[32px] bg-gradient-to-br from-[#6D28D9] via-[#9333EA] to-[#06B6D4] p-8 sm:p-12 text-center text-white flex flex-col items-center gap-5"
    >
      <div className="relative z-10">
        <WeatherMascot mascot={MASCOT_ASSETS.cloudy} className="w-32 h-32 sm:w-40 sm:h-40" />
      </div>
      <div className="relative z-10 space-y-2">
        <div className="font-display font-bold text-2xl sm:text-3xl tracking-tight">
          Checking the sky rn...
        </div>
        <p className="text-sm sm:text-base text-white/85 max-w-md">
          Pulling live current weather, hourly drops, and a 7-day outlook
          {cityName ? ` for ${cityName}` : ''} from Open-Meteo (Asia/Kolkata).
        </p>
      </div>
    </div>
  );
}

export function ErrorState({ message, onRetry, onSearchAgain }) {
  return (
    <div
      role="alert"
      className="glossy-card rounded-[32px] bg-gradient-to-br from-[#BE123C] via-[#E11D48] to-[#FF6B00] p-8 sm:p-10 text-center text-white flex flex-col items-center gap-5"
    >
      <div className="relative z-10 w-16 h-16 rounded-3xl bg-white/20 flex items-center justify-center">
        <AlertTriangle className="w-8 h-8 text-[#FFE600]" strokeWidth={2.5} aria-hidden="true" />
      </div>
      <div className="relative z-10 space-y-2 max-w-md">
        <h2 className="font-display font-bold text-2xl sm:text-3xl uppercase tracking-tight">
          OOPS, THE SKY WENT OFFLINE.
        </h2>
        <p className="text-sm sm:text-base text-white/90">
          {message || 'Unable to load live weather data right now. Check your connection and try again.'}
        </p>
      </div>
      <div className="relative z-10 flex flex-wrap items-center justify-center gap-3">
        {onRetry ? (
          <button
            type="button"
            onClick={onRetry}
            className="rounded-full bg-[#FFE600] text-[#1D0D36] font-display font-bold text-sm px-5 py-2.5 flex items-center gap-2 hover:brightness-105 active:scale-95 transition-all cursor-pointer"
          >
            <RefreshCw className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
            <span>Try Again</span>
          </button>
        ) : null}
        <button
          type="button"
          onClick={onSearchAgain}
          className="rounded-full bg-white/20 hover:bg-white/30 text-white border border-white/35 font-display font-bold text-sm px-5 py-2.5 flex items-center gap-2 active:scale-95 transition-all cursor-pointer"
        >
          <Search className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
          <span>New City</span>
        </button>
      </div>
    </div>
  );
}

export function EmptyState({ onFocusSearch }) {
  return (
    <div className="glossy-glass rounded-[32px] p-7 sm:p-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
      <div className="md:col-span-7 space-y-3 text-center md:text-left">
        <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#FFE600]">
          Live India Weather · Zero Mock Numbers
        </p>
        <h2 className="font-display font-bold text-2xl sm:text-3xl text-white leading-tight">
          Pick any city in India to decode the sky.
        </h2>
        <p className="text-sm sm:text-base text-white/80 max-w-lg mx-auto md:mx-0">
          Every temperature, wind speed, rain chance, and 7-day forecast comes
          straight from Open-Meteo in Celsius, km/h, mm, and IST (Asia/Kolkata).
        </p>
        <div className="pt-2 flex flex-wrap justify-center md:justify-start gap-3">
          <button
            type="button"
            onClick={onFocusSearch}
            className="rounded-full bg-gradient-to-r from-[#FF2E93] to-[#FF7A00] text-white font-display font-bold text-sm px-5 py-2.5 shadow-[0_10px_24px_-8px_rgba(255,46,147,0.65)] hover:brightness-110 active:scale-95 transition-all cursor-pointer"
          >
            Drop Your City
          </button>
        </div>
      </div>

      <div className="md:col-span-5 flex items-center justify-center gap-3 sm:gap-4">
        <WeatherMascot
          mascot={MASCOT_ASSETS.hot}
          className="w-24 h-24 sm:w-28 sm:h-28 -rotate-6"
          roundedClass="rounded-[24px]"
        />
        <WeatherMascot
          mascot={MASCOT_ASSETS.thunder}
          className="w-24 h-24 sm:w-28 sm:h-28 translate-y-4 rotate-3"
          roundedClass="rounded-[24px]"
        />
        <WeatherMascot
          mascot={MASCOT_ASSETS.cold}
          className="hidden sm:block w-24 h-24 sm:w-28 sm:h-28 -rotate-3"
          roundedClass="rounded-[24px]"
        />
      </div>
    </div>
  );
}
