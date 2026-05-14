/**
 * Input Patterns
 * Dark surface, thin border, cyan focus ring.
 */

// ── Standard Input ──
<input
  type="text"
  placeholder="Search places..."
  className="h-9 w-full bg-[#111827] border border-white/[0.06] px-3 text-[12px] text-[#e8eaed] placeholder-[#8892a4]/50 outline-none focus:border-[#00d4ff]/40 transition-colors"
  style={{ fontFamily: "Inter, system-ui, sans-serif" }}
/>

// ── Input with icon ──
<div className="relative">
  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#8892a4]" />
  <input
    type="text"
    placeholder="Search..."
    className="h-9 w-full bg-[#111827] border border-white/[0.06] pl-9 pr-3 text-[12px] text-[#e8eaed] placeholder-[#8892a4]/50 outline-none focus:border-[#00d4ff]/40 transition-colors"
  />
</div>

// ── Number Input (monospace) ──
<input
  type="number"
  min={1}
  max={30}
  value={value}
  className="w-12 h-7 bg-[#111827] border border-[#00d4ff]/30 text-[#00d4ff] text-[12px] text-center outline-none"
  style={{ fontFamily: "var(--font-mono)" }}
/>

// ── Select / Dropdown Trigger ──
<button className="h-9 inline-flex items-center gap-1.5 px-3 bg-[#111827] border border-white/[0.06] text-[12px] text-[#e8eaed] hover:border-white/20 transition-colors">
  <span>Selected Option</span>
  <ChevronDown className="w-3 h-3 text-[#8892a4]" />
</button>

// ── Textarea ──
<textarea
  placeholder="Describe your trip..."
  rows={4}
  className="w-full bg-[#111827] border border-white/[0.06] px-3 py-2.5 text-[12px] text-[#e8eaed] placeholder-[#8892a4]/50 outline-none focus:border-[#00d4ff]/40 transition-colors resize-none"
  style={{ fontFamily: "Inter, system-ui, sans-serif" }}
/>
