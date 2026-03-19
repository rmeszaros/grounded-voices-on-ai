import { useState, useEffect, useRef } from "react";
import { toneColors } from "../data/constants";

export default function CitationCard({ citation, onShare, highlighted }) {
  const [expanded, setExpanded] = useState(false);
  const colors = toneColors[citation.tone];
  const isShort = citation.quote.length < 120;
  const cardRef = useRef(null);

  useEffect(() => {
    if (highlighted) {
      setExpanded(true);
      cardRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [highlighted]);

  return (
    <div
      ref={cardRef}
      id={citation.id}
      className={`${colors.bg} ${colors.border} border rounded-2xl p-6 cursor-pointer transition-all duration-500 ease-out hover:shadow-lg hover:-translate-y-0.5 ${
        highlighted ? "ring-2 ring-emerald-400 ring-offset-2" : ""
      }`}
      onClick={() => setExpanded(!expanded)}
    >
      <div className="flex items-start gap-3 mb-4">
        <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${colors.dot}`} />
        <p className={`${isShort ? "text-xl" : "text-base"} leading-relaxed text-gray-800 font-serif italic`}>
          &ldquo;{citation.quote}&rdquo;
        </p>
      </div>

      <div className="flex items-center justify-between mt-4">
        <div>
          <p className="text-sm font-semibold text-gray-700">{citation.author}</p>
          <p className="text-xs text-gray-500">{citation.authorContext}</p>
        </div>
        <span className={`${colors.badge} text-xs px-2.5 py-1 rounded-full font-medium`}>
          {citation.tone}
        </span>
      </div>

      {expanded && (
        <div className="mt-4 pt-4 border-t border-gray-200 space-y-3" style={{ animation: "fadeIn 0.3s ease-out" }}>
          <div className="flex flex-wrap gap-1.5">
            {citation.themes.map((t) => (
              <span key={t} className="bg-white bg-opacity-70 text-gray-600 text-xs px-2.5 py-1 rounded-full border border-gray-200">
                {t}
              </span>
            ))}
          </div>
          <a
            href={citation.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-sm text-blue-600 hover:text-blue-800 transition-colors"
            onClick={(e) => e.stopPropagation()}
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
            {citation.sourceTitle}
          </a>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onShare(citation);
            }}
            className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-700 transition-colors"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
            </svg>
            Share this quote
          </button>
        </div>
      )}
    </div>
  );
}
