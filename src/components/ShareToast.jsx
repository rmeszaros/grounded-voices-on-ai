import { useEffect } from "react";

export default function ShareToast({ onClose }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 2500);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div
      className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-gray-800 text-white px-5 py-3 rounded-xl shadow-xl z-50 text-sm"
      style={{ animation: "slideUp 0.3s ease-out" }}
    >
      Link copied to clipboard
    </div>
  );
}
