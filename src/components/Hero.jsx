import { useState, useEffect, useMemo } from "react";
import BreathingOrb from "./BreathingOrb";
import citations from "../data/citations.json";

export default function Hero() {
  const [heroQuote, setHeroQuote] = useState(null);

  const heroQuotes = useMemo(
    () => citations.filter((c) => c.tone === "encouraging" && c.quote.length < 180),
    []
  );

  useEffect(() => {
    setHeroQuote(heroQuotes[Math.floor(Math.random() * heroQuotes.length)]);
  }, [heroQuotes]);

  return (
    <header className="pt-16 pb-12 px-6 text-center max-w-3xl mx-auto">
      <BreathingOrb />
      <h1 className="text-4xl font-serif font-light text-gray-800 mt-6 mb-3 tracking-tight">
        Grounded Voices on AI
      </h1>
      <p className="text-lg text-gray-500 font-light leading-relaxed mb-8">
        Real perspectives from people thinking deeply about how AI will change our lives.
        <br />
        <span className="text-base text-gray-400">Not hype. Not doom. Just grounded thinking.</span>
      </p>

      {heroQuote && (
        <div className="bg-white bg-opacity-60 backdrop-blur-sm border border-emerald-100 rounded-2xl p-8 mb-6 transition-all duration-700">
          <p className="text-xl font-serif italic text-gray-700 leading-relaxed mb-3">
            &ldquo;{heroQuote.quote}&rdquo;
          </p>
          <p className="text-sm text-gray-500">
            &mdash; {heroQuote.author}, {heroQuote.authorContext}
          </p>
        </div>
      )}
    </header>
  );
}
