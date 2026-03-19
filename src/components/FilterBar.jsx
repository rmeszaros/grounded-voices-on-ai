import { toneColors, toneDescriptions } from "../data/constants";

export default function FilterBar({
  allThemes,
  selectedThemes,
  selectedTone,
  onToggleTheme,
  onToggleTone,
  onClear,
  hasFilters,
  filteredCount,
  totalCount,
}) {
  return (
    <>
      <div className="flex flex-wrap items-center gap-2">
        {Object.entries(toneColors).map(([tone, colors]) => (
          <button
            key={tone}
            onClick={() => onToggleTone(tone)}
            className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full border transition-all duration-200 ${
              selectedTone === tone
                ? `${colors.badge} border-current font-semibold shadow-sm`
                : "bg-white text-gray-500 border-gray-200 hover:border-gray-300"
            }`}
          >
            <div className={`w-1.5 h-1.5 rounded-full ${colors.dot}`} />
            {tone}
            <span className="text-gray-400 font-normal ml-0.5">{toneDescriptions[tone]}</span>
          </button>
        ))}

        <div className="w-px h-5 bg-gray-200 mx-1" />

        {allThemes.map((theme) => (
          <button
            key={theme}
            onClick={() => onToggleTheme(theme)}
            className={`text-xs px-2.5 py-1.5 rounded-full border transition-all duration-200 ${
              selectedThemes.includes(theme)
                ? "bg-gray-800 text-white border-gray-800 font-semibold"
                : "bg-white text-gray-500 border-gray-200 hover:border-gray-300"
            }`}
          >
            {theme}
          </button>
        ))}

        {hasFilters && (
          <button onClick={onClear} className="text-xs text-gray-400 hover:text-gray-600 ml-2 underline">
            clear all
          </button>
        )}
      </div>

      <p className="text-xs text-gray-400">
        {filteredCount} of {totalCount} citations
        {hasFilters && " (filtered)"}
      </p>
    </>
  );
}
