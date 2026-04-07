"use client";

import { useState, useEffect, useRef } from "react";
import MonthHero from "./MonthHero";
import DayGrid from "./DayGrid";
import Sidebar from "./Sidebar";
import { MONTH_THEMES, toKey } from "./constants";

export default function WallCalendar() {
  const today = new Date();

  const [notes, setNotes] = useState({});
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("calendar-notes");
    if (saved) {
      setNotes(JSON.parse(saved));
    }
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (isHydrated) {
      localStorage.setItem("calendar-notes", JSON.stringify(notes));
    }
  }, [notes, isHydrated]);
  const [date, setDate] = useState({
    month: today.getMonth(),
    year: today.getFullYear(),
  });

  const [range, setRange] = useState({
    start: null,
    end: null,
    selecting: false,
  });

  const [activeNote, setActiveNote] = useState(null);
  const [noteInput, setNoteInput] = useState("");
  const noteRef = useRef(null);

  useEffect(() => {
    localStorage.setItem("calendar-notes", JSON.stringify(notes));
  }, [notes]);

  const navigate = (dir) => {
    setDate((prev) => {
      let nm = prev.month + dir;
      let ny = prev.year;
      if (nm < 0) {
        nm = 11;
        ny -= 1;
      } else if (nm > 11) {
        nm = 0;
        ny += 1;
      }
      return { month: nm, year: ny };
    });
    setRange({ start: null, end: null, selecting: false });
    setActiveNote(null);
  };

  const handleDayClick = (d) => {
    const cell = { y: date.year, m: date.month, d };
    if (!range.selecting) {
      setRange({ start: cell, end: null, selecting: true });
    } else {
      setRange((prev) => ({ ...prev, end: cell, selecting: false }));
      const key = `range-${toKey(date.year, date.month, range.start.d)}-${toKey(date.year, date.month, d)}`;
      setActiveNote(key);
      setNoteInput(notes[key] || "");
      setTimeout(() => noteRef.current?.focus(), 50);
    }
  };

  const theme = MONTH_THEMES[date.month];
  const monthKey = `month-${date.year}-${date.month}`;

  return (
    <div className="min-h-screen bg-gray-200 flex items-center justify-center p-4 md:p-10 font-sans">
      <div className="w-full max-w-5xl bg-white rounded-4xl shadow-2xl overflow-hidden border border-gray-300 flex flex-col">
        <div
          className="h-8 bg-gray-100 border-b flex justify-center items-center gap-4"
          aria-hidden="true"
        >
          {[...Array(15)].map((_, i) => (
            <div
              key={i}
              className="w-3 h-3 rounded-full bg-gray-300 border border-gray-400"
            />
          ))}
        </div>

        <MonthHero
          month={date.month}
          year={date.year}
          theme={theme}
          onNavigate={navigate}
        />

        <div className="flex flex-col md:grid md:grid-cols-12 min-h-137.5">
          <main className="md:col-span-8 p-8 border-r border-gray-100 bg-white">
            <DayGrid
              month={date.month}
              year={date.year}
              theme={theme}
              range={range}
              onDayClick={handleDayClick}
            />
          </main>
          <aside className="md:col-span-4 bg-gray-50">
            {isHydrated ? (
              <Sidebar
                theme={theme}
                range={range}
                notes={notes}
                setNotes={setNotes}
                activeNote={activeNote}
                setActiveNote={setActiveNote}
                noteInput={noteInput}
                setNoteInput={setNoteInput}
                noteRef={noteRef}
                monthKey={monthKey}
                onSave={() => {
                  setNotes((n) => ({ ...n, [activeNote]: noteInput }));
                  setActiveNote(null);
                }}
              />
            ) : (
              <div className="p-6 text-gray-400 italic">Loading notes...</div>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
}
