/**
 * Typography Examples
 * The hierarchy: uppercase labels → body text → monospace data.
 */

// ── Page Title ──
<h1 className="text-[11px] sm:text-[12px] font-bold text-[#e8eaed] tracking-[0.2em] uppercase"
    style={{ fontFamily: "Inter, system-ui, sans-serif" }}>
  BRAND NAME
</h1>

// ── Section Label (mono, secondary) ──
<span className="text-[10px] font-bold text-[#8892a4] tracking-[0.1em] uppercase"
      style={{ fontFamily: "var(--font-mono)" }}>
  Section Title
</span>

// ── Card Title ──
<h3 className="text-[12px] font-semibold text-[#e8eaed]"
    style={{ fontFamily: "Inter, system-ui, sans-serif" }}>
  Card Title
</h3>

// ── Body Text ──
<p className="text-[12px] text-[#8892a4] leading-relaxed"
   style={{ fontFamily: "Inter, system-ui, sans-serif" }}>
  Description or body content.
</p>

// ── Data / Counter ──
<span className="text-[10px] text-[#8892a4] tabular-nums"
      style={{ fontFamily: "var(--font-mono)" }}>
  3/7 days
</span>

// ── Coordinates ──
<span className="text-[10px] text-[#8892a4] tabular-nums"
      style={{ fontFamily: "var(--font-mono)" }}>
  27.4728, 89.6393
</span>

// ── Timestamp ──
<span className="text-[10px] font-bold text-[#00d4ff] tabular-nums"
      style={{ fontFamily: "var(--font-mono)" }}>
  09:00
</span>

// ── Large Local Script (CJK) ──
<p className="text-[28px] font-bold text-[#e8eaed] leading-tight"
   style={{ fontFamily: "var(--font-cjk)" }}>
  パロ
</p>
