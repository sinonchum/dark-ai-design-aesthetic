/**
 * Modal, Drawer, Overlay Patterns
 * Backdrop blur + sharp-cornered panels.
 */

// ── Centered Modal ──
<div className="fixed inset-0 z-[90] flex items-center justify-center p-4">
  <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
  <div className="relative w-full max-w-md bg-[#0a0e1a] border border-white/[0.08] shadow-2xl animate-fade-in max-h-[85vh] flex flex-col">
    {/* Header */}
    <div className="flex items-center justify-between px-5 py-4 border-b border-white/[0.06] shrink-0">
      <h2 className="text-[14px] font-bold text-[#e8eaed]">Modal Title</h2>
      <button onClick={onClose} className="text-[#8892a4] hover:text-white transition-colors">
        <X className="w-4 h-4" />
      </button>
    </div>
    {/* Body */}
    <div className="flex-1 overflow-y-auto px-5 py-5">
      {/* Content */}
    </div>
    {/* Footer */}
    <div className="px-5 py-4 border-t border-white/[0.06] shrink-0">
      <button className="w-full h-11 bg-white text-[#0b1a2e] text-[13px] font-semibold">
        Confirm
      </button>
    </div>
  </div>
</div>

// ── Right-side Drawer ──
<div className="fixed inset-0 z-50 flex justify-end">
  <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
  <div className="relative w-full max-w-sm bg-[#0a0e1a] border-l border-white/[0.06] animate-slide-in-right overflow-y-auto">
    <div className="px-4 py-3 border-b border-white/[0.06] flex items-center justify-between shrink-0">
      <span className="text-[12px] font-bold tracking-[0.15em] uppercase text-[#e8eaed]">Drawer</span>
      <button onClick={onClose} className="text-[#8892a4] hover:text-white transition-colors">
        <X className="w-4 h-4" />
      </button>
    </div>
    <div className="p-4">{/* Content */}</div>
  </div>
</div>

// ── Z-index Scale ──
// z-30   — header, bottom bar
// z-50   — drawer, feature overlay
// z-90   — modal, primary drawer
// z-100  — nested dialogs, onboarding
