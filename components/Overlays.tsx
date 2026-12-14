import { commands } from "@/lib/content";

/** Command menu, copy toast and the active-filter pill. Wired up by lib/enhance.ts. */
export default function Overlays() {
  const groups = [...new Set(commands.map((c) => c.group))];
  return (
    <>
      <div id="palette" hidden className="fixed inset-0 z-[60] grid items-start justify-items-center bg-black/60 px-4 pt-[14vh] backdrop-blur-sm">
        <div className="sheet panel w-full max-w-[560px] overflow-hidden bg-panel shadow-2xl" role="dialog" aria-modal="true" aria-label="Quick menu">
          <div className="flex items-center gap-3 border-b border-line px-4">
            <svg viewBox="0 0 24 24" className="size-4 text-mute" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <input
              id="palette-input"
              type="text"
              placeholder="Jump to a section, copy email, open a link"
              autoComplete="off"
              spellCheck={false}
              role="combobox"
              aria-expanded="true"
              aria-controls="palette-list"
              className="h-14 w-full bg-transparent text-[16px] outline-none placeholder:text-mute"
            />
            <kbd className="rounded-md border border-line-2 px-1.5 font-mono text-[11px] text-mute">Esc</kbd>
          </div>
          <ul id="palette-list" role="listbox" className="max-h-[52vh] overflow-y-auto p-2">
            {groups.map((g) => (
              <li key={g} role="presentation">
                <p className="px-3 pt-3 pb-1.5 text-[12px] text-mute" data-group>
                  {g}
                </p>
                <ul role="presentation">
                  {commands
                    .filter((c) => c.group === g)
                    .map((c) => (
                      <li
                        key={c.label}
                        role="option"
                        aria-selected="false"
                        data-cmd={c.action}
                        className="flex cursor-pointer items-center justify-between rounded-xl px-3 py-2.5 text-[15px] text-mute"
                      >
                        {c.label}
                        <span className="text-[12px] text-mute/70">{c.action.startsWith("http") ? "Opens in new tab" : c.action === "copy-email" ? "Copy" : "Jump"}</span>
                      </li>
                    ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div
        id="filter-pill"
        hidden
        className="fixed bottom-5 left-1/2 z-50 flex w-max max-w-[calc(100vw-2rem)] -translate-x-1/2 items-center gap-3 rounded-full border border-line-2 bg-panel/90 py-1.5 pr-1.5 pl-4 text-[14px] shadow-2xl backdrop-blur"
      >
        <span>
          Showing work with <strong className="font-medium text-accent-soft" data-filter-name></strong>
        </span>
        <button type="button" data-clear-filter className="rounded-full bg-white/[0.08] px-3 py-1.5 text-[13px] hover:bg-white/[0.14]">
          Clear
        </button>
      </div>

      <div id="toast" hidden role="status" aria-live="polite" className="fixed top-20 left-1/2 z-[70] -translate-x-1/2 rounded-full bg-ink px-4 py-2 text-[14px] font-medium text-bg shadow-xl" />
    </>
  );
}
