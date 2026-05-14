/**
 * Full Page Layout Example
 * Complete responsive layout with header, sidebar, and main content.
 */

export default function AppLayout() {
  return (
    <div className="h-[100dvh] flex flex-col bg-[#0a0e1a] overflow-hidden">

      {/* ── Header ── */}
      <header className="h-11 sm:h-12 border-b border-white/[0.06] flex items-center justify-between px-4 sm:px-5 shrink-0 z-30">
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-[#00d4ff]" />
          <h1 className="text-[11px] sm:text-[12px] font-bold text-[#e8eaed] tracking-[0.2em] uppercase"
              style={{ fontFamily: "Inter, system-ui, sans-serif" }}>
            BRAND
          </h1>
        </div>
        <div className="flex items-center gap-1.5 sm:gap-3 h-full">
          <button className="h-9 inline-flex items-center gap-1.5 px-3 text-[11px] font-semibold border border-white/15 text-white/60 hover:border-[#00d4ff]/30 hover:text-[#00d4ff] transition-colors shrink-0">
            Action
          </button>
        </div>
      </header>

      {/* ── Main Content ── */}
      <div className="flex-1 overflow-hidden flex flex-col md:grid md:grid-cols-[380px_1fr] lg:grid-cols-[420px_1fr]">

        {/* Left Panel */}
        <div className="hidden md:flex flex-col border-r border-white/[0.06] min-h-0">
          {/* Tab Bar */}
          <div className="hidden md:flex items-center border-b border-white/[0.06] shrink-0">
            {["Tab 1", "Tab 2", "Tab 3"].map((tab, i) => (
              <button key={tab}
                className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 text-[10px] sm:text-[11px] font-semibold tracking-[0.1em] uppercase border-b-2 transition-colors ${
                  i === 0
                    ? "text-[#00d4ff] border-[#00d4ff]"
                    : "text-[#8892a4] border-transparent hover:text-[#e8eaed]"
                }`}>
                {tab}
              </button>
            ))}
          </div>
          {/* Tab Content */}
          <div className="flex-1 min-h-0 overflow-y-auto p-4">
            <p className="text-[12px] text-[#8892a4]">Panel content here</p>
          </div>
        </div>

        {/* Right Panel — always visible on desktop */}
        <div className="hidden md:flex items-center justify-center bg-[#111827]/30">
          <p className="text-[12px] text-[#8892a4]">Main content area</p>
        </div>

        {/* Mobile: single active panel */}
        <div className="flex-1 min-h-0 md:hidden p-4">
          <p className="text-[12px] text-[#8892a4]">Mobile content</p>
        </div>
      </div>

      {/* ── Bottom Tab Bar (mobile only) ── */}
      <div className="md:hidden flex border-t border-white/[0.06] bg-[#0a0e1a] shrink-0">
        {["Tab 1", "Tab 2", "Tab 3"].map((tab, i) => (
          <button key={tab}
            className={`flex-1 py-3 flex items-center justify-center gap-1.5 text-[9px] sm:text-[10px] font-semibold tracking-[0.1em] uppercase transition-colors ${
              i === 0 ? "text-[#00d4ff]" : "text-[#8892a4]"
            }`}>
            {tab}
          </button>
        ))}
      </div>
    </div>
  );
}
