import {
  Cloud,
  CloudFog,
  CloudLightning,
  CloudRain,
  CloudSun,
  Droplets,
  Snowflake,
  Sun,
  Wind,
} from 'lucide-react';
import { buildDailyForecast, decodeWeatherCode } from '../utils/weatherCodes';

function DayConditionIcon({ code }) {
  const { category } = decodeWeatherCode(code);
  switch (category) {
    case 'thunder':
      return <CloudLightning className="w-5 h-5 text-[#FFE600]" />;
    case 'rain':
      return <CloudRain className="w-5 h-5 text-[#7DF9FF]" />;
    case 'cold':
      return <Snowflake className="w-5 h-5 text-[#BAE6FD]" />;
    case 'fog':
      return <CloudFog className="w-5 h-5 text-white/80" />;
    case 'clear':
      return <Sun className="w-5 h-5 text-[#FFE600]" />;
    case 'cloudy':
      return <CloudSun className="w-5 h-5 text-[#FDE68A]" />;
    default:
      return <Cloud className="w-5 h-5 text-white" />;
  }
}

export default function DailyForecast({ daily }) {
  const days = buildDailyForecast(daily);
  if (days.length === 0) return null;

  const weekMin = Math.min(...days.map((d) => Number(d.minTemp ?? 0)));
  const weekMax = Math.max(...days.map((d) => Number(d.maxTemp ?? 0)));
  const rangeSpan = Math.max(weekMax - weekMin, 1);

  return (
    <section
      aria-label="7-day weather forecast"
      className="glossy-glass rounded-[30px] p-5 sm:p-7 space-y-5"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#FFE600] mb-1">
            7-Day Outlook · Open-Meteo
          </p>
          <h3 className="font-display font-bold text-2xl sm:text-3xl uppercase tracking-tight text-white">
            THE WEEK AHEAD
          </h3>
        </div>
        <span className="text-xs font-medium text-white/70">
          Celsius · mm rain · km/h max wind
        </span>
      </div>

      <div className="divide-y divide-white/15">
        {days.map((day, idx) => {
          const decoded = decodeWeatherCode(day.weatherCode);
          const min = Number(day.minTemp ?? weekMin);
          const max = Number(day.maxTemp ?? weekMax);
          const leftPercent = ((min - weekMin) / rangeSpan) * 100;
          const widthPercent = Math.max(((max - min) / rangeSpan) * 100, 8);

          return (
            <div
              key={day.date}
              className={`py-3.5 sm:py-4 grid grid-cols-12 items-center gap-3 ${
                idx === 0 ? 'font-bold' : ''
              }`}
            >
              {/* Day Name + Icon + Condition */}
              <div className="col-span-5 sm:col-span-4 flex items-center gap-3 min-w-0">
                <span className="w-9 h-9 rounded-2xl bg-white/15 flex items-center justify-center shrink-0">
                  <DayConditionIcon code={day.weatherCode} />
                </span>
                <div className="min-w-0">
                  <div className="font-display font-semibold text-sm sm:text-base text-white truncate">
                    {day.dayLabel}
                  </div>
                  <div className="text-[11px] text-white/70 truncate">
                    {decoded.label}
                  </div>
                </div>
              </div>

              {/* Rain + Wind metadata */}
              <div className="hidden sm:flex sm:col-span-3 items-center gap-3 font-mono text-[11px] text-white/80 tabular-nums">
                <span className="flex items-center gap-1 whitespace-nowrap">
                  <Droplets className="w-3.5 h-3.5 text-[#7DF9FF]" aria-hidden="true" />
                  {day.precipSum != null ? `${Number(day.precipSum).toFixed(1)} mm` : '—'}
                </span>
                <span className="flex items-center gap-1 whitespace-nowrap">
                  <Wind className="w-3.5 h-3.5 text-[#FFE600]" aria-hidden="true" />
                  {day.windMax != null ? `${Math.round(day.windMax)} km/h` : '—'}
                </span>
              </div>

              {/* Min Temp + Gradient Bar + Max Temp */}
              <div className="col-span-7 sm:col-span-5 flex items-center gap-2.5 sm:gap-3 tabular-nums">
                <span className="font-mono text-xs sm:text-sm font-semibold text-white/75 w-9 text-right shrink-0">
                  {Math.round(min)}°
                </span>

                <div className="relative flex-1 h-2.5 rounded-full bg-white/15 overflow-hidden">
                  <div
                    style={{
                      left: `${leftPercent}%`,
                      width: `${widthPercent}%`,
                    }}
                    className="absolute top-0 bottom-0 rounded-full bg-gradient-to-r from-[#00D4FF] via-[#FFE600] to-[#FF2E93]"
                  />
                </div>

                <span className="font-display font-bold text-sm sm:text-base text-white w-9 shrink-0">
                  {Math.round(max)}°
                </span>
              </div>

              {/* Mobile-only compact precip & wind line */}
              <div className="col-span-12 sm:hidden flex items-center gap-4 pl-12 -mt-1 font-mono text-[11px] text-white/75 tabular-nums">
                <span>
                  Rain: {day.precipSum != null ? `${Number(day.precipSum).toFixed(1)} mm` : '—'}
                </span>
                <span>
                  Wind: {day.windMax != null ? `${Math.round(day.windMax)} km/h` : '—'}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
