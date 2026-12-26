import { Cloud, CloudLightning, CloudRain, Flame, Snowflake, Sun } from 'lucide-react';
import { useState } from 'react';

const FALLBACK_ICONS = {
  sun: Sun,
  flame: Flame,
  rain: CloudRain,
  thunder: CloudLightning,
  cold: Snowflake,
  cloud: Cloud,
};

/**
 * Renders a glossy 3D clay weather mascot image with soft glow,
 * floating animation, and a crisp icon fallback if the image fails to load.
 */
export default function WeatherMascot({
  mascot,
  className = 'w-44 h-44',
  float = true,
  roundedClass = 'rounded-[28px]',
}) {
  const [failed, setFailed] = useState(false);

  const Icon = FALLBACK_ICONS[mascot?.fallbackEmoji] || Sun;

  return (
    <div
      className={`relative shrink-0 ${className} ${roundedClass} ${
        float ? 'mascot-float' : ''
      } overflow-hidden border-2 border-white/45 shadow-[0_22px_42px_-12px_rgba(12,4,36,0.55),inset_0_2px_4px_rgba(255,255,255,0.5)] bg-white/15`}
    >
      {!failed && mascot?.src ? (
        <img
          src={mascot.src}
          alt={mascot.alt || '3D clay weather mascot'}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="w-full h-full object-cover select-none"
          draggable="false"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-bright-cyan via-purple-500 to-hot-pink">
          <Icon className="w-1/2 h-1/2 text-white drop-shadow-lg" strokeWidth={2.2} />
        </div>
      )}
    </div>
  );
}
