import {
  Cloud,
  CloudFog,
  CloudLightning,
  CloudRain,
  CloudSun,
  Droplets,
  Moon,
  Snowflake,
  Sun,
  Wind,
} from 'lucide-react';
import { buildNext24Hours, decodeWeatherCode } from '../utils/weatherCodes';

function MiniWeatherIcon({ code, isDay = 1 }) {
  const { category } = decodeWeatherCode(code);
  const iconClass = 'w-6 h-6 text-white';

  switch (category) {
    case 'thunder':
      return <CloudLightning className={iconClass} />;
    case 'rain':
      return <CloudRain className={iconClass} />;
    case 'cold':
      return <Snowflake className={iconClass} />;
    case 'fog':
      return <CloudFog className={iconClass} />;
    case 'clear':
      return isDay ? (
        <Sun className="w-6 h-6 text-[#FFE600]" />
      ) : (
        <Moon className="w-6 h-6 text-[#C4B5FD]" />
      );
    case 'cloudy':
      return code === 2 ? (
        <CloudSun className="w-6 h-6 text-[#FFE600]" />
      ) : (
        <Cloud className={iconClass} />
      );
    default:
      return <CloudSun className={iconClass} />;
  }
}

export default function HourlyForecast({ hourly, currentTime }) {
  const hours = buildNext24Hours(hourly, currentTime);

  if (hours.length === 0) return null;

  return (
    <section
      aria-label="Next 24 hours forecast"
      className="glossy-glass rounded-[30px] p-5 sm:p-7 space-y-5"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#00D4FF] mb-1">
            Hour By Hour · Asia/Kolkata
          </p>
          <h3 className="font-display font-bold text-2xl sm:text-3xl uppercase tracking-tight text-white">
            NEXT 24 HOURS
          </h3>
        </div>
        <span className="text-xs font-medium text-white/70">
          Swipe horizontally to preview the shift
        </span>
      </div>

      <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
        {hours.map((slot, idx) => {
          const isNow = idx === 0;
          const decoded = decodeWeatherCode(slot.weatherCode);

          return (
            <div
              key={slot.time}
              className={`shrink-0 w-[108px] rounded-[24px] p-3.5 flex flex-col items-center text-center gap-2.5 border transition-transform hover:-translate-y-1 ${
                isNow
                  ? 'bg-gradient-to-b from-[#FF2E93] to-[#7C3AED] border-white/55 shadow-[0_12px_28px_-8px_rgba(255,46,147,0.65)]'
                  : 'bg-white/12 border-white/20 hover:bg-white/20'
              }`}
            >
              <span className="font-mono text-xs font-bold uppercase text-white/90">
                {slot.label}
              </span>

              <div title={decoded.label} className="my-0.5">
                <MiniWeatherIcon code={slot.weatherCode} isDay={slot.isDay} />
              </div>

              <div className="font-display font-bold text-2xl text-white tabular-nums leading-none">
                {slot.temperature != null ? `${Math.round(slot.temperature)}°` : '—'}
              </div>

              <div className="space-y-1 w-full pt-1.5 border-t border-white/15 font-mono text-[10px] text-white/80 tabular-nums">
                <div className="flex items-center justify-center gap-1">
                  <Droplets className="w-3 h-3 text-[#7DF9FF]" aria-hidden="true" />
                  <span>{slot.precipProb != null ? `${slot.precipProb}%` : '—'}</span>
                </div>
                <div className="flex items-center justify-center gap-1">
                  <Wind className="w-3 h-3 text-[#FFE600]" aria-hidden="true" />
                  <span>
                    {slot.windSpeed != null ? `${Math.round(slot.windSpeed)}` : '—'} km/h
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
