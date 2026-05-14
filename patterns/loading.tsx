/**
 * Empty State & Loading Patterns
 * Centered, minimal, consistent.
 */

// ── Empty State ──
<div className="flex flex-col items-center justify-center h-full text-center px-6 py-12">
  <div className="w-10 h-10 rounded bg-[#00d4ff]/10 flex items-center justify-center mb-4">
    <Calendar className="w-5 h-5 text-[#00d4ff]" />
  </div>
  <h3 className="text-sm font-semibold text-[#e8eaed] mb-2"
      style={{ fontFamily: "Inter, system-ui, sans-serif" }}>
    No items yet
  </h3>
  <p className="text-[12px] text-[#8892a4] max-w-[240px] leading-relaxed"
     style={{ fontFamily: "Inter, system-ui, sans-serif" }}>
    Start by adding items to see them here.
  </p>
</div>

// ── Loading Spinner (inline) ──
<div className="inline-flex items-center gap-1">
  <Loader2 className="w-3 h-3 text-[#00d4ff] animate-spin" />
  <span className="text-[11px] text-[#00d4ff]/70">Loading</span>
</div>

// ── Loading Spinner (standalone) ──
<div className="flex items-center justify-center py-12">
  <Loader2 className="w-5 h-5 text-[#00d4ff] animate-spin" />
</div>

// ── Streaming Indicator (AI typing) ──
<div className="flex items-center gap-1.5 px-3 py-2">
  <div className="flex gap-1">
    <span className="w-1.5 h-1.5 rounded-full bg-[#00d4ff] animate-[pulse-dot_1.4s_ease-in-out_infinite]" style={{ animationDelay: "0s" }} />
    <span className="w-1.5 h-1.5 rounded-full bg-[#00d4ff] animate-[pulse-dot_1.4s_ease-in-out_infinite]" style={{ animationDelay: "0.2s" }} />
    <span className="w-1.5 h-1.5 rounded-full bg-[#00d4ff] animate-[pulse-dot_1.4s_ease-in-out_infinite]" style={{ animationDelay: "0.4s" }} />
  </div>
  <span className="text-[11px] text-[#8892a4]">Thinking...</span>
</div>

// ── Skeleton Placeholder ──
<div className="space-y-2 animate-pulse">
  <div className="h-3 bg-white/[0.06] rounded w-3/4" />
  <div className="h-3 bg-white/[0.06] rounded w-1/2" />
  <div className="h-3 bg-white/[0.06] rounded w-2/3" />
</div>
