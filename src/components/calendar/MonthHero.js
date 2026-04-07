import { MONTHS } from "./constants";

export default function MonthHero({ month, year, theme, onNavigate }) {
  const imageName = MONTHS[month].toLowerCase();

  return (
    <div className="relative h-64 overflow-hidden group">
      <img
        src={`/images/calendar/${imageName}.jpg`}
        alt=""
        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
      />
      <div
        className={`absolute inset-0 bg-linear-to-br ${theme.gradient} opacity-60 mix-blend-multiply`}
      />
      <div className="absolute inset-0 z-20 flex items-center justify-between px-6 pointer-events-none">
        <button
          aria-label="Previous Month"
          onClick={() => onNavigate(-1)}
          className="p-4 rounded-full bg-black/60 text-white hover:bg-black/80 transition-all border border-white/30 pointer-events-auto shadow-lg"
        >
          <span className="text-3xl leading-none flex items-center justify-center w-6 h-6">
            ‹
          </span>
        </button>
        <button
          aria-label="Next Month"
          onClick={() => onNavigate(1)}
          className="p-4 rounded-full bg-black/60 text-white hover:bg-black/80 transition-all border border-white/30 pointer-events-auto shadow-lg"
        >
          <span className="text-3xl leading-none flex items-center justify-center w-6 h-6">
            ›
          </span>
        </button>
      </div>

      <div className="absolute bottom-6 right-8 text-right text-white drop-shadow-2xl z-10 select-none">
        <p
          className={`text-[12px] uppercase tracking-[0.3em] font-black mb-1 drop-shadow-md ${theme.accent}`}
        >
          {theme.label}
        </p>
        <h1 className="text-6xl font-serif font-bold italic leading-tight">
          {MONTHS[month]}
        </h1>
        <p className="text-white/90 tracking-[0.4em] text-sm font-bold mt-1 uppercase">
          {year}
        </p>
      </div>
    </div>
  );
}
