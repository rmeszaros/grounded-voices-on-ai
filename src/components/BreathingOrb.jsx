export default function BreathingOrb() {
  return (
    <div className="flex items-center justify-center py-4">
      <div className="relative">
        <div className="w-3 h-3 rounded-full bg-emerald-300 opacity-60" style={{ animation: "breathe 6s ease-in-out infinite" }} />
        <div className="absolute inset-0 w-3 h-3 rounded-full bg-emerald-200 opacity-30" style={{ animation: "breathe 6s ease-in-out infinite 0.5s" }} />
      </div>
    </div>
  );
}
