import { DAYS, INDIAN_HOLIDAYS, MONTHS } from "./constants";

export default function DayGrid({ month, year, theme, range, onDayClick }) {
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay();
  // Adjusting for Monday start if preferred, otherwise Sunday
  const startOffset = firstDay === 0 ? 6 : firstDay - 1;
  const cells = [
    ...Array(startOffset).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  return (
    <div className="bg-white p-2 rounded-xl shadow-inner border border-gray-100">
      {/* Weeknames - Darkened for readability */}
      <div className="grid grid-cols-7 mb-4 border-b border-gray-100 pb-2">
        {DAYS.map((day, i) => (
          <div key={day} className="text-center">
            <span
              className={`text-[12px] font-black tracking-tighter ${i >= 5 ? "text-red-600" : "text-gray-900"}`}
            >
              {day}
            </span>
          </div>
        ))}
      </div>

      {/* Date Numbers */}
      <div className="grid grid-cols-7 gap-1" role="grid">
        {cells.map((day, i) => {
          if (!day) return <div key={`empty-${i}`} className="aspect-square" />;

          const holiday = INDIAN_HOLIDAYS[`${month + 1}-${day}`];
          const isSelected =
            (range.start?.d === day && range.start?.m === month) ||
            (range.end?.d === day && range.end?.m === month);

          // Logic for range selection visual state [cite: 29]
          const isInRange =
            range.start &&
            range.end &&
            day > Math.min(range.start.d, range.end.d) &&
            day < Math.max(range.start.d, range.end.d);

          return (
            <button
              key={day}
              onClick={() => onDayClick(day)}
              aria-label={`Select ${day} ${MONTHS[month]}`}
              className={`
                aspect-square flex flex-col items-center justify-center rounded-lg transition-all relative
                ${isSelected ? "bg-gray-900 text-white font-black scale-95 shadow-lg" : "hover:bg-gray-100"}
                ${isInRange ? "bg-blue-50 border-y-2 border-blue-100" : ""}
                ${!isSelected ? "text-gray-800 font-bold" : ""}
              `}
            >
              <span className="text-base z-10">{day}</span>
              {holiday && !isSelected && (
                <span
                  className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1"
                  aria-hidden="true"
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
