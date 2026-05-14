/**
 * Dashboard Card Example
 * Data card with stats, chart area, and action buttons.
 */

export function DashboardCard() {
  return (
    <div className="border border-white/[0.06] rounded overflow-hidden">
      {/* Header */}
      <div className="px-3.5 py-3 border-b border-white/[0.04] flex items-center justify-between">
        <span className="text-[10px] font-bold text-[#8892a4] tracking-[0.1em] uppercase"
              style={{ fontFamily: "var(--font-mono)" }}>
          Trip Overview
        </span>
        <span className="text-[10px] text-[#8892a4] tabular-nums"
              style={{ fontFamily: "var(--font-mono)" }}>
          7 days
        </span>
      </div>

      {/* Stats Row */}
      <div className="px-3.5 py-3 grid grid-cols-3 gap-3 border-b border-white/[0.04]">
        <div>
          <div className="text-[20px] font-bold text-[#e8eaed] tabular-nums"
               style={{ fontFamily: "var(--font-mono)" }}>
            12
          </div>
          <div className="text-[10px] text-[#8892a4] tracking-[0.1em] uppercase mt-0.5">
            Places
          </div>
        </div>
        <div>
          <div className="text-[20px] font-bold text-[#00d4ff] tabular-nums"
               style={{ fontFamily: "var(--font-mono)" }}>
            3
          </div>
          <div className="text-[10px] text-[#8892a4] tracking-[0.1em] uppercase mt-0.5">
            Cities
          </div>
        </div>
        <div>
          <div className="text-[20px] font-bold text-[#e8eaed] tabular-nums"
               style={{ fontFamily: "var(--font-mono)" }}>
            28
          </div>
          <div className="text-[10px] text-[#8892a4] tracking-[0.1em] uppercase mt-0.5">
            Activities
          </div>
        </div>
      </div>

      {/* Chart Placeholder */}
      <div className="px-3.5 py-4 h-32 flex items-center justify-center">
        <div className="w-full h-full bg-white/[0.02] rounded flex items-center justify-center">
          <span className="text-[11px] text-[#8892a4]/50">Chart area</span>
        </div>
      </div>

      {/* Action Bar */}
      <div className="px-3.5 py-3 border-t border-white/[0.04] flex gap-2">
        <button className="h-9 flex-1 flex items-center justify-center text-[11px] font-semibold bg-white text-[#0b1a2e] hover:bg-white/90 transition-colors">
          View Itinerary
        </button>
        <button className="h-9 px-3 inline-flex items-center gap-1.5 text-[11px] font-semibold border border-white/15 text-white/60 hover:border-[#00d4ff]/30 hover:text-[#00d4ff] transition-colors">
          Export
        </button>
      </div>
    </div>
  );
}
