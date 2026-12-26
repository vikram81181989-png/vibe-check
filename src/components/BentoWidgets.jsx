import {
  CloudRain,
  Droplets,
  Sparkles,
  Sunrise,
  Sunset,
  Thermometer,
  Wind,
} from 'lucide-react';
import { formatLocalClock } from '../utils/weatherCodes';

export default function BentoWidgets({ weather, vibe }) {
  const current = weather.current;
  const todaySunrise = weather.daily?.sunrise?.[0];
  const todaySunset = weather.daily?.sunset?.[0];

  const feelsLike = Number(current.apparent_temperature);
  const humidity = Number(current.relative_humidity_2m);
  const wind = Number(current.wind_speed_10m);
  const precip = Number(current.precipitation);

  const widgets = [
    {
      id: 'feels',
      label: 'Feels Like',
      value: `${Math.round(feelsLike)}°C`,
      detail:
        Math.abs(feelsLike - current.temperature_2m) >= 2
          ? feelsLike > current.temperature_2m
            ? 'Feels warmer than air temp'
            : 'Feels cooler than air temp'
          : 'Matches actual air temp',
      icon: Thermometer,
      gradient: 'from-[#FF5500] via-[#FF7A18] to-[#FF2E93]',
      textClass: 'text-white',
      tilt: 'lg:-rotate-1',
    },
    {
      id: 'humidity',
      label: 'Humidity',
      value: `${Math.round(humidity)}%`,
      detail:
        humidity >= 75
          ? 'High moisture in the air'
          : humidity <= 35
          ? 'Dry air — lip balm check'
          : 'Comfortable moisture level',
      icon: Droplets,
      gradient: 'from-[#0066FF] via-[#00A8FF] to-[#00E5FF]',
      textClass: 'text-white',
      tilt: 'lg:rotate-1',
    },
    {
      id: 'wind',
      label: 'Wind Speed',
      value: `${wind.toFixed(1)} km/h`,
      detail:
        wind >= 25
          ? 'Hold onto your cap'
          : wind >= 12
          ? 'Noticeable steady breeze'
          : 'Light & calm airflow',
      icon: Wind,
      gradient: 'from-[#6D28D9] via-[#9333EA] to-[#D946EF]',
      textClass: 'text-white',
      tilt: 'lg:-rotate-1',
    },
    {
      id: 'precip',
      label: 'Precipitation',
      value: `${precip.toFixed(1)} mm`,
      detail:
        precip > 0
          ? 'Active rain measured right now'
          : 'Dry conditions at observation',
      icon: CloudRain,
      gradient: 'from-[#0EA5E9] via-[#2563EB] to-[#4F46E5]',
      textClass: 'text-white',
      tilt: 'lg:rotate-1',
    },
  ];

  return (
    <section
      aria-label="Current weather metrics"
      className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5"
    >
      {widgets.map((item) => {
        const Icon = item.icon;
        return (
          <div
            key={item.id}
            className={`glossy-card bento-pop rounded-[28px] bg-gradient-to-br ${item.gradient} ${item.textClass} ${item.tilt} p-5 flex flex-col justify-between min-h-[150px]`}
          >
            <div className="relative z-10 flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-white/85">
                {item.label}
              </span>
              <span className="w-8 h-8 rounded-2xl bg-white/20 flex items-center justify-center shrink-0">
                <Icon className="w-4 h-4 text-white" strokeWidth={2.5} aria-hidden="true" />
              </span>
            </div>

            <div className="relative z-10 mt-5 space-y-1">
              <div className="font-display font-bold text-2xl sm:text-3xl leading-none tracking-tight tabular-nums">
                {item.value}
              </div>
              <p className="text-xs font-medium text-white/85 leading-snug">
                {item.detail}
              </p>
            </div>
          </div>
        );
      })}

      {/* Sunrise & Sunset wide bento card */}
      <div className="col-span-2 glossy-card bento-pop rounded-[28px] bg-gradient-to-r from-[#FF6B6B] via-[#FF9E2C] to-[#FFE600] text-[#220E00] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="relative z-10 flex items-center gap-3.5">
          <span className="w-11 h-11 rounded-2xl bg-white/45 flex items-center justify-center shrink-0">
            <Sunrise className="w-5 h-5 text-[#9A3412]" strokeWidth={2.5} aria-hidden="true" />
          </span>
          <div>
            <div className="font-mono text-[11px] font-bold uppercase tracking-wider opacity-75">
              Sunrise (IST)
            </div>
            <div className="font-display font-bold text-2xl leading-tight tabular-nums">
              {formatLocalClock(todaySunrise)}
            </div>
          </div>
        </div>

        <div className="hidden sm:block relative z-10 h-10 w-[1.5px] bg-[#220E00]/20" />

        <div className="relative z-10 flex items-center gap-3.5">
          <span className="w-11 h-11 rounded-2xl bg-[#220E00]/15 flex items-center justify-center shrink-0">
            <Sunset className="w-5 h-5 text-[#7C2D12]" strokeWidth={2.5} aria-hidden="true" />
          </span>
          <div>
            <div className="font-mono text-[11px] font-bold uppercase tracking-wider opacity-75">
              Sunset (IST)
            </div>
            <div className="font-display font-bold text-2xl leading-tight tabular-nums">
              {formatLocalClock(todaySunset)}
            </div>
          </div>
        </div>
      </div>

      {/* Weather Mood Indicator card with transparent rule */}
      <div className="col-span-2 glossy-card bento-pop rounded-[28px] bg-gradient-to-r from-[#A855F7] via-[#EC4899] to-[#FB7185] text-white p-5 sm:p-6 flex flex-col justify-between gap-2">
        <div className="relative z-10 flex items-center justify-between gap-2">
          <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-white/85">
            Weather Mood Indicator
          </span>
          <Sparkles className="w-4 h-4 text-[#FFE600] shrink-0" aria-hidden="true" />
        </div>
        <div className="relative z-10 space-y-1">
          <div className="font-display font-bold text-xl sm:text-2xl leading-tight">
            {vibe.moodLabel} — {vibe.moodTip}
          </div>
          <div className="font-mono text-[11px] text-white/80">
            Rule: {vibe.ruleReason}
          </div>
        </div>
      </div>
    </section>
  );
}
