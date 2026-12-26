export default function Footer({ onJumpToSearch }) {
  return (
    <footer
      id="source-info"
      className="mt-10 px-4 sm:px-6 lg:px-10 pb-10 scroll-mt-24"
    >
      <div className="mx-auto max-w-6xl glossy-glass rounded-[30px] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 text-white">
        <div className="space-y-1.5 max-w-lg">
          <div className="font-display font-bold text-xl tracking-tight">
            VibeCheck — Your Day, Decoded.
          </div>
          <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
            Powered by live Open-Meteo Geocoding (filtered to India / IN) and
            Open-Meteo Forecast API using timezone <span className="font-mono text-white/95">Asia/Kolkata</span>.
            No hardcoded weather data.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm font-semibold">
          <button
            type="button"
            onClick={onJumpToSearch}
            className="text-[#FFE600] hover:underline cursor-pointer whitespace-nowrap"
          >
            Search City
          </button>
          <a
            href="https://open-meteo.com/"
            target="_blank"
            rel="noreferrer"
            className="text-white/85 hover:text-white hover:underline whitespace-nowrap"
          >
            Open-Meteo Docs
          </a>
          <span className="font-mono text-[11px] text-white/60 whitespace-nowrap">
            Stage 1 · React + Vite
          </span>
        </div>
      </div>
    </footer>
  );
}
