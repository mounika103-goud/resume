import React from "react";

/**
 * Renders subtle inspector label ONLY when ?debug=1 is present in the URL.
 * Zero visual footprint in normal production browsing.
 */
export function DebugTag({ label, active, className = "" }) {
  if (!active) return null;
  return (
    <span className={`debug-badge ${className}`} aria-hidden="true">
      {label}
    </span>
  );
}

export function DebugBanner({ active, reelMode, onToggleReel }) {
  if (!active) return null;
  return (
    <div className="fixed bottom-4 left-4 z-[95] flex items-center gap-3 rounded-full border border-[#38BDF8]/50 bg-[#0C1322]/95 px-4 py-2 font-mono text-[11px] text-[#93C5FD] shadow-card-dark backdrop-blur-md">
      <span className="h-2 w-2 rounded-full bg-[#3B82F6]" />
      <span>DEBUG OVERLAY (?debug=1)</span>
      <button
        type="button"
        onClick={onToggleReel}
        className="rounded-full border border-[#3B82F6]/40 bg-[#3B82F6]/15 px-2.5 py-0.5 text-[10px] font-medium text-[#F1F5F9] hover:bg-[#3B82F6]/30 transition-colors"
      >
        {reelMode ? "Exit 3D Reel" : "3D Reel Frame"}
      </button>
    </div>
  );
}
