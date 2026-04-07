import { MONTHS } from "./constants";

export default function Sidebar({
  theme,
  range,
  notes,
  setNotes,
  activeNote,
  setActiveNote,
  noteInput,
  setNoteInput,
  noteRef,
  monthKey,
  onSave,
}) {
  const noteKeys = Object.keys(notes).filter((k) => notes[k]);

  return (
    <div className="flex flex-col h-full p-6 space-y-8">
      <section aria-labelledby="range-title">
        <h2
          id="range-title"
          className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-4"
        >
          Selection
        </h2>
        <div className="p-4 rounded-xl bg-white border border-gray-200 shadow-sm min-h-15 flex items-center">
          {range.start ? (
            <p className={`text-sm font-semibold ${theme.accent}`}>
              {MONTHS[range.start.m]} {range.start.d}{" "}
              {range.end && `→ ${MONTHS[range.end.m]} ${range.end.d}`}
            </p>
          ) : (
            <p className="text-xs text-gray-400 italic font-medium">
              Select a range to add a note
            </p>
          )}
        </div>
      </section>
      <section
        className="flex-1 flex flex-col min-h-0"
        aria-labelledby="notes-title"
      >
        <div className="flex justify-between items-center mb-4">
          <h2
            id="notes-title"
            className="text-[10px] font-bold uppercase tracking-widest text-gray-400"
          >
            Notes
          </h2>
          <button
            aria-label="Add month note"
            onClick={() => {
              setActiveNote(monthKey);
              setNoteInput(notes[monthKey] || "");
            }}
            className={`text-[11px] font-bold ${theme.accent} hover:underline`}
          >
            + Month Note
          </button>
        </div>

        {activeNote && (
          <div className="mb-6 p-4 bg-white rounded-xl border-2 border-dashed border-gray-200">
            <textarea
              ref={noteRef}
              value={noteInput}
              onChange={(e) => setNoteInput(e.target.value)}
              className="w-full bg-transparent text-sm text-gray-700 outline-none resize-none h-24 mb-2"
              placeholder="Enter details..."
              aria-label="Note editor"
            />
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setActiveNote(null)}
                className="px-3 py-1 text-xs text-gray-500 font-medium"
              >
                Cancel
              </button>
              <button
                onClick={onSave}
                className={`px-4 py-1 text-xs rounded-lg ${theme.bgAccent} text-white font-bold shadow-md`}
              >
                Save
              </button>
            </div>
          </div>
        )}

        <div
          className="space-y-3 overflow-y-auto flex-1 pr-1 custom-scrollbar"
          role="list"
        >
          {noteKeys.map((key) => (
            <div
              key={key}
              role="listitem"
              className="p-4 bg-white rounded-xl border border-gray-100 shadow-sm group"
            >
              <div className="flex justify-between items-start mb-2">
                <span
                  className={`text-[9px] font-black uppercase ${theme.accent}`}
                >
                  {key.startsWith("month") ? "General" : "Selection"}
                </span>
                <button
                  aria-label="Delete note"
                  onClick={() =>
                    setNotes((prev) => {
                      const n = { ...prev };
                      delete n[key];
                      return n;
                    })
                  }
                  className="opacity-0 group-hover:opacity-100 text-[9px] font-bold text-red-400 transition-opacity"
                >
                  REMOVE
                </button>
              </div>
              <p className="text-xs text-gray-600 leading-relaxed font-medium">
                {notes[key]}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
