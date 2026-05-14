/**
 * Header & Navigation Patterns
 * Single toolbar row, horizontal scroll on overflow.
 */

// ── App Header ──
<header className="h-11 sm:h-12 border-b border-white/[0.06] bg-[#0a0e1a] flex items-center justify-between px-4 sm:px-5 shrink-0 z-30">
  {/* Left: Brand */}
  <div className="flex items-center gap-2">
    <div className="w-1.5 h-1.5 rounded-full bg-[#00d4ff]" />
    <h1 className="text-[11px] sm:text-[12px] font-bold text-[#e8eaed] tracking-[0.2em] uppercase"
        style={{ fontFamily: "Inter, system-ui, sans-serif" }}>
      BRAND
    </h1>
  </div>

  {/* Right: Actions — h-full for cross-axis alignment */}
  <div className="flex items-center gap-1.5 sm:gap-3 overflow-x-auto scrollbar-none h-full">
    {/* All children must be h-9 or wrapped in h-9 */}
  </div>
</header>

// ── Section Header ──
<div className="px-4 sm:px-5 py-3 sm:py-4 border-b border-white/[0.06] shrink-0">
  <div className="flex items-center justify-between">
    <h2 className="text-[12px] font-bold text-[#e8eaed] tracking-[0.15em] uppercase"
        style={{ fontFamily: "Inter, system-ui, sans-serif" }}>
      Section Title
    </h2>
    <span className="text-[10px] text-[#8892a4] tabular-nums"
          style={{ fontFamily: "var(--font-mono)" }}>
      3/7
    </span>
  </div>
</div>

// ── Tab Bar (desktop) ──
<div className="flex items-center border-b border-white/[0.06] shrink-0">
  {tabs.map(tab => (
    <button key={tab.key}
      className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 text-[10px] sm:text-[11px] font-semibold tracking-[0.1em] uppercase border-b-2 transition-colors ${
        isActive
          ? "text-[#00d4ff] border-[#00d4ff]"
          : "text-[#8892a4] border-transparent hover:text-[#e8eaed] hover:border-white/10"
      }`}
      style={{ fontFamily: "Inter, system-ui, sans-serif" }}>
      <tab.icon className="w-3.5 h-3.5" />
      {tab.label}
    </button>
  ))}
</div>

// ── Bottom Tab Bar (mobile) ──
<div className="md:hidden flex border-t border-white/[0.06] bg-[#0a0e1a] shrink-0">
  {tabs.map(tab => (
    <button key={tab.key}
      className={`flex-1 py-3 flex items-center justify-center gap-1.5 text-[9px] sm:text-[10px] font-semibold tracking-[0.1em] uppercase transition-colors ${
        isActive ? "text-[#00d4ff]" : "text-[#8892a4]"
      }`}>
      <tab.icon className="w-3.5 h-3.5" />
      {tab.label}
    </button>
  ))}
</div>
