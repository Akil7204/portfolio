import { profile } from "@/lib/content";

const items = [
  { href: "#work", label: "Work" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <nav className="nav-bar" aria-label="Main">
        <div className="mx-auto flex h-16 max-w-[1180px] items-center justify-between gap-4 px-5 sm:px-8">
          <a href="#top" className="group flex items-center gap-2.5" aria-label="Akil A, back to top">
            <span className="grid size-8 place-items-center rounded-[10px] bg-ink text-[13px] font-semibold text-bg transition group-hover:rounded-full">
              AA
            </span>
            <span className="hidden text-[15px] font-medium sm:block">{profile.name}</span>
          </a>
          <ul className="hidden items-center gap-1 rounded-full border border-line bg-panel/60 p-1 text-[14px] text-mute md:flex">
            {items.map((i) => (
              <li key={i.href}>
                <a href={i.href} data-nav className="nav-link block rounded-full px-3.5 py-1.5 transition-colors hover:text-ink aria-[current=true]:bg-white/[0.06]">
                  {i.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2">
            <button
              type="button"
              data-open-palette
              className="hidden h-9 items-center gap-2 rounded-full border border-line px-3 text-[13.5px] text-mute transition hover:border-line-2 hover:text-ink sm:inline-flex"
              aria-label="Open command menu"
            >
              Quick menu
              <kbd className="rounded-md border border-line-2 px-1.5 font-mono text-[11.5px]" data-kbd>
                Ctrl K
              </kbd>
            </button>
            <button
              type="button"
              data-open-palette
              className="grid size-11 place-items-center rounded-full border border-line text-mute md:hidden"
              aria-label="Open menu"
            >
              <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                <path d="M4 9h16M4 15h16" />
              </svg>
            </button>
          </div>
        </div>
        <div id="progress" className="h-px bg-accent" aria-hidden="true" />
      </nav>
    </header>
  );
}
