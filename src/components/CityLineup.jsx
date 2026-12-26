import { ArrowUpRight, MapPin } from 'lucide-react';
import { INDIAN_CITY_LINEUP } from '../data/indianCityLineup';

/**
 * Colorful city discovery section.
 * Strictly zero hardcoded temperatures or weather conditions — clicking triggers real Open-Meteo lookup.
 */
export default function CityLineup({ onPickCity, activeCityName, disabled }) {
  return (
    <section
      id="city-lineup"
      className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10 py-10 sm:py-14 scroll-mt-24"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
        <div>
          <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#00D4FF] mb-1.5">
            Quick Lookup · India Only
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl uppercase tracking-tight text-white">
            THE CITY LINEUP
          </h2>
        </div>
        <p className="text-sm text-white/75 max-w-xs">
          Tap any city to pull its live Open-Meteo coordinates and forecast right now.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
        {INDIAN_CITY_LINEUP.map((city) => {
          const isActive =
            activeCityName &&
            activeCityName.toLowerCase() === city.name.toLowerCase();

          return (
            <button
              key={city.name}
              type="button"
              disabled={disabled}
              onClick={() => onPickCity(city.name)}
              className={`group glossy-card bento-pop text-left rounded-[26px] p-5 flex flex-col justify-between min-h-[136px] bg-gradient-to-br ${
                city.gradient
              } ${city.textClass} ${city.tilt} cursor-pointer disabled:opacity-60 disabled:cursor-wait ${
                isActive ? 'ring-4 ring-[#FFE600] ring-offset-2 ring-offset-[#1d1244]' : ''
              }`}
            >
              <div className="relative z-10 flex items-center justify-between gap-2 w-full">
                <MapPin className="w-4 h-4 opacity-90 shrink-0" aria-hidden="true" />
                <ArrowUpRight
                  className="w-5 h-5 opacity-85 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0"
                  aria-hidden="true"
                />
              </div>

              <div className="relative z-10 mt-6">
                <div className="font-display font-bold text-xl sm:text-2xl leading-tight tracking-tight">
                  {city.name}
                </div>
                <div className="text-xs font-semibold opacity-85 mt-0.5">
                  {city.state} · {city.tag}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
