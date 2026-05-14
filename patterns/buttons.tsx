/**
 * Button Patterns
 * All variants use h-9 for consistent height alignment.
 */

// ── Ghost / Outline (header toolbar) ──
<button className="h-9 inline-flex items-center gap-1.5 px-3 text-[11px] font-semibold border border-white/15 text-white/60 hover:border-[#00d4ff]/30 hover:text-[#00d4ff] transition-colors shrink-0"
  style={{ fontFamily: "Inter, system-ui, sans-serif" }}>
  <Icon className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
  <span className="hidden sm:inline">Label</span>
</button>

// ── Primary CTA (white button, high contrast) ──
<button className="w-full h-11 flex items-center justify-center gap-2 text-[13px] font-semibold bg-white text-[#0b1a2e] hover:bg-white/90 active:bg-white/80 transition-colors"
  style={{ fontFamily: "Inter, system-ui, sans-serif", letterSpacing: "0.3px" }}>
  <Sparkles className="w-4 h-4" />
  Primary Action
</button>

// ── Accent (selected / active state) ──
<button className="h-9 inline-flex items-center gap-1.5 px-3 text-[11px] font-semibold bg-[#00d4ff]/15 text-[#00d4ff] border border-[#00d4ff]/30 transition-colors shrink-0">
  Active State
</button>

// ── Danger (delete / destructive) ──
<button className="h-9 inline-flex items-center gap-1.5 px-3 text-[11px] font-semibold bg-red-400/15 text-red-400 border border-red-400/20 transition-colors shrink-0">
  Delete
</button>

// ── Success state ──
<button className="h-9 inline-flex items-center gap-1.5 px-3 text-[11px] font-semibold bg-[#22c55e]/15 text-[#22c55e] border border-[#22c55e]/30 transition-colors shrink-0">
  Saved
</button>

// ── Loading state (swap icon) ──
const [loading, setLoading] = useState(false);
<button disabled={loading} className="h-9 ... disabled:opacity-25 disabled:cursor-not-allowed">
  {loading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
  {loading ? "Saving..." : "Save"}
</button>

// ── Icon-only (square) ──
<button className="w-8 h-8 flex items-center justify-center text-[#8892a4] hover:text-white transition-colors">
  <X className="w-4 h-4" />
</button>

// ── Disabled ──
<button className="h-9 ... disabled:opacity-25 disabled:cursor-not-allowed" disabled>
  Disabled
</button>
