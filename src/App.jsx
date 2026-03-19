import { useState, useMemo, useEffect } from "react";
import citations from "./data/citations.json";
import Hero from "./components/Hero";
import SearchBar from "./components/SearchBar";
import FilterBar from "./components/FilterBar";
import CitationCard from "./components/CitationCard";
import ShareToast from "./components/ShareToast";
import BreathingOrb from "./components/BreathingOrb";

const allThemes = [...new Set(citations.flatMap((c) => c.themes))].sort();

export default function App() {
  const [search, setSearch] = useState("");
  const [selectedThemes, setSelectedThemes] = useState([]);
  const [selectedTone, setSelectedTone] = useState(null);
  const [toast, setToast] = useState(false);
  const [highlightedId, setHighlightedId] = useState(null);

  // Read hash on mount and on hash change
  useEffect(() => {
    const readHash = () => {
      const id = window.location.hash.replace("#", "");
      if (id && citations.some((c) => c.id === id)) {
        setHighlightedId(id);
      }
    };
    readHash();
    window.addEventListener("hashchange", readHash);
    return () => window.removeEventListener("hashchange", readHash);
  }, []);

  const filtered = useMemo(() => {
    return citations.filter((c) => {
      const matchesSearch =
        !search ||
        c.quote.toLowerCase().includes(search.toLowerCase()) ||
        c.author.toLowerCase().includes(search.toLowerCase());
      const matchesThemes =
        selectedThemes.length === 0 || selectedThemes.some((t) => c.themes.includes(t));
      const matchesTone = !selectedTone || c.tone === selectedTone;
      return matchesSearch && matchesThemes && matchesTone;
    });
  }, [search, selectedThemes, selectedTone]);

  const toggleTheme = (theme) => {
    setSelectedThemes((prev) =>
      prev.includes(theme) ? prev.filter((t) => t !== theme) : [...prev, theme]
    );
  };

  const handleShare = (citation) => {
    const url = `${window.location.origin}${window.location.pathname}#${citation.id}`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(url);
    }
    window.location.hash = citation.id;
    setHighlightedId(citation.id);
    setToast(true);
  };

  const clearFilters = () => {
    setSearch("");
    setSelectedThemes([]);
    setSelectedTone(null);
  };

  const hasFilters = search || selectedThemes.length > 0 || selectedTone;

  return (
    <div className="min-h-screen bg-gradient-to-b from-stone-50 via-white to-emerald-50">
      <Hero />

      <div className="sticky top-0 z-40 bg-white bg-opacity-80 backdrop-blur-md border-b border-gray-100 py-4 px-6">
        <div className="max-w-4xl mx-auto space-y-3">
          <SearchBar value={search} onChange={setSearch} />
          <FilterBar
            allThemes={allThemes}
            selectedThemes={selectedThemes}
            selectedTone={selectedTone}
            onToggleTheme={toggleTheme}
            onToggleTone={(tone) => setSelectedTone(selectedTone === tone ? null : tone)}
            onClear={clearFilters}
            hasFilters={hasFilters}
            filteredCount={filtered.length}
            totalCount={citations.length}
          />
        </div>
      </div>

      <main className="max-w-4xl mx-auto px-6 py-10">
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-400 text-lg font-light">No citations match your filters.</p>
            <button onClick={clearFilters} className="mt-3 text-sm text-emerald-600 hover:text-emerald-700 underline">
              Clear filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filtered.map((citation) => (
              <CitationCard
                key={citation.id}
                citation={citation}
                onShare={handleShare}
                highlighted={citation.id === highlightedId}
              />
            ))}
          </div>
        )}
      </main>

      <footer className="text-center py-12 px-6 border-t border-gray-100">
        <BreathingOrb />
        <p className="text-sm text-gray-400 mt-4 font-light">
          Curated with care. Every quote links to its original source.
        </p>
        <p className="text-xs text-gray-300 mt-2">
          8 voices / 4 sources / {citations.length} citations
        </p>
      </footer>

      {toast && <ShareToast onClose={() => setToast(false)} />}
    </div>
  );
}
