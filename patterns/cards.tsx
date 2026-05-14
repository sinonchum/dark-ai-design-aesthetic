/**
 * Card Patterns
 * Sharp corners, thin borders, no shadows.
 * Content hierarchy through border-top/divider, not background.
 */

// ── Standard Card ──
<div className="border border-white/[0.06] rounded overflow-hidden">
  <div className="px-3.5 py-3 border-b border-white/[0.04]">
    <span className="text-[10px] font-bold text-[#8892a4] tracking-[0.1em] uppercase"
          style={{ fontFamily: "var(--font-mono)" }}>
      Section Title
    </span>
  </div>
  <div className="px-3.5 py-3">
    <p className="text-[12px] text-[#e8eaed]">Content here</p>
  </div>
</div>

// ── Accordion Item ──
<div className="border border-white/[0.06] rounded overflow-hidden">
  <button className="w-full flex items-center gap-3 px-3 py-2.5 hover:bg-white/[0.02] transition-colors text-left">
    <div className="w-7 h-7 rounded flex items-center justify-center shrink-0 text-[10px] font-bold tabular-nums bg-[#00d4ff]/15 text-[#00d4ff]">
      1
    </div>
    <div className="flex-1 min-w-0">
      <div className="text-[12px] font-semibold text-[#e8eaed] truncate">Title</div>
      <div className="text-[10px] text-[#8892a4] truncate">Subtitle</div>
    </div>
    <ChevronDown className="w-3.5 h-3.5 text-[#8892a4]" />
  </button>
  {/* Expanded content below, separated by border-t */}
</div>

// ── Inline Card (suggestion / compact) ──
<div className="border border-white/[0.06] rounded px-3.5 py-3 hover:bg-white/[0.02] transition-colors cursor-pointer">
  <div className="flex items-center justify-between">
    <div className="text-[12px] font-medium text-[#e8eaed]">Place Name</div>
    <button className="h-7 px-2 text-[10px] font-semibold bg-[#00d4ff]/15 text-[#00d4ff] border border-[#00d4ff]/20">
      Add
    </button>
  </div>
  <p className="text-[11px] text-[#8892a4] mt-1">Brief description</p>
</div>

// ── Section Divider ──
<div className="px-4 sm:px-5 py-3 sm:py-4 border-b border-white/[0.06] shrink-0">
  <div className="flex items-center justify-between">
    <h2 className="text-[12px] font-bold text-[#e8eaed] tracking-[0.15em] uppercase"
        style={{ fontFamily: "Inter, system-ui, sans-serif" }}>
      Section
    </h2>
    <span className="text-[10px] text-[#8892a4] tabular-nums"
          style={{ fontFamily: "var(--font-mono)" }}>
      3/7
    </span>
  </div>
</div>
