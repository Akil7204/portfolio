import { facts, layers, profile } from "@/lib/content";
import { ArrowIcon, GitHubIcon, LeetCodeIcon, LinkedInIcon } from "./Icons";

export default function Hero() {
  const socials = [
    { href: profile.links.github, label: "GitHub", handle: "Akil7204", Icon: GitHubIcon },
    { href: profile.links.linkedin, label: "LinkedIn", handle: "akil-aki01", Icon: LinkedInIcon },
    { href: profile.links.leetcode, label: "LeetCode", handle: "Akil01", Icon: LeetCodeIcon },
  ];
  return (
    <section id="top" className="relative pt-28 pb-10 sm:pt-32">
      <div className="aura pointer-events-none absolute inset-x-0 top-0 h-[720px]" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-[1180px] gap-4 px-5 sm:px-8 lg:grid-cols-12">
        {/* Intro */}
        <div className="panel spot flex flex-col p-7 sm:p-10 lg:col-span-7 lg:row-span-2">
          <p className="rise inline-flex w-fit items-center gap-2 rounded-full border border-line bg-panel px-3 py-1 text-[13.5px] text-mute">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-accent" />
            </span>
            {profile.role} at ATTS Technology
          </p>
          <h1 className="display mt-8 text-[clamp(36px,5.6vw,74px)]">
            <span className="line"><span style={{ ["--d" as string]: 0 }}>I build full stack</span></span>
            <span className="line"><span style={{ ["--d" as string]: 1 }}>web apps, <span className="serif font-normal">from schema</span></span></span>
            <span className="line"><span style={{ ["--d" as string]: 2 }} className="serif font-normal">to screen.</span></span>
          </h1>
          <p className="rise mt-7 max-w-[34rem] text-[17px] text-mute" style={{ ["--d" as string]: 4 }}>
            I&apos;m {profile.first}, a MERN stack developer in {profile.location}. I build business software people rely on every
            day: a large jewellery ERP, a loan platform, and the CI/CD that ships them.
          </p>
          <div className="rise mt-auto flex flex-wrap items-center gap-3 pt-9" style={{ ["--d" as string]: 5 }}>
            <a
              href="#work"
              data-magnet
              className="group inline-flex h-12 items-center gap-2 rounded-full bg-ink px-6 text-[15px] font-medium text-bg transition-colors hover:bg-white"
            >
              See my work
              <ArrowIcon className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <button
              type="button"
              data-copy-email
              className="inline-flex h-12 items-center gap-2 rounded-full border border-line-2 px-6 text-[15px] font-medium transition hover:border-ink"
            >
              <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <rect x="8" y="8" width="12" height="12" rx="2.5" />
                <path d="M16 8V6.5A2.5 2.5 0 0 0 13.5 4h-7A2.5 2.5 0 0 0 4 6.5v7A2.5 2.5 0 0 0 6.5 16H8" />
              </svg>
              Copy email
            </button>
          </div>
        </div>

        {/* Stack explorer */}
        <div className="panel rise p-6 sm:p-7 lg:col-span-5 lg:row-span-2" style={{ ["--d" as string]: 3 }}>
          <div className="flex items-baseline justify-between gap-3">
            <h2 className="text-[15px] font-medium">How I build</h2>
            <p className="text-[13px] text-mute">Pick a layer</p>
          </div>
          <div className="mt-5" role="group" aria-label="Stack layers">
            {layers.map((l, i) => (
              <div key={l.id}>
                {i > 0 ? <div className="wire" style={{ ["--d" as string]: i }} aria-hidden="true" /> : null}
                <button
                  type="button"
                  data-layer={l.id}
                  aria-pressed={i === 1 ? "true" : "false"}
                  className="flex w-full items-center gap-4 rounded-2xl border border-line bg-panel px-4 py-3.5 text-left text-mute transition hover:border-line-2"
                >
                  <span className="layer-dot size-2.5 shrink-0 rounded-full bg-line-2 transition" aria-hidden="true" />
                  <span className="w-12 shrink-0 text-[13px]">{l.name}</span>
                  <span className="text-[16px] font-medium text-ink">{l.title}</span>
                </button>
              </div>
            ))}
          </div>
          {layers.map((l, i) => (
            <div key={l.id + "p"} data-layer-panel={l.id} hidden={i !== 1} className="mt-5 border-t border-line pt-5" aria-live="polite">
              <p className="text-[13px] text-mute">Tools</p>
              <p className="mt-1 text-[15px]">{l.tools.join(" · ")}</p>
              <p className="mt-3 text-[13px] text-mute">Used in</p>
              <p className="mt-1 text-[15px]">{l.usedIn.join(", ")}</p>
            </div>
          ))}
        </div>

        {/* Local time */}
        <div className="panel rise p-6 lg:col-span-4" style={{ ["--d" as string]: 5 }}>
          <p className="text-[13px] text-mute">Local time in {profile.location}</p>
          <p className="display mt-2 text-[40px] tabular-nums" data-clock data-tz={profile.timeZone}>
            --:--
          </p>
          <p className="mt-1 text-[13.5px] text-mute">India Standard Time, UTC+5:30</p>
        </div>

        {/* Numbers */}
        <div className="panel rise grid grid-cols-3 gap-3 p-6 lg:col-span-4" style={{ ["--d" as string]: 6 }}>
          {facts.map((f) => (
            <div key={f.label}>
              <p className="display text-[40px] tabular-nums" data-count={f.value}>
                {f.value}
              </p>
              <p className="mt-1 text-[12.5px] leading-snug text-mute">{f.label}</p>
            </div>
          ))}
        </div>

        {/* Profiles */}
        <ul className="panel rise divide-y divide-line px-2 lg:col-span-4" style={{ ["--d" as string]: 7 }}>
          {socials.map(({ href, label, handle, Icon }) => (
            <li key={label}>
              <a href={href} target="_blank" rel="noreferrer" className="group flex items-center gap-3 rounded-xl px-4 py-3.5 transition hover:bg-white/[0.03]">
                <Icon className="size-[18px] text-mute transition group-hover:text-ink" />
                <span className="text-[15px] font-medium">{label}</span>
                <span className="ml-auto truncate text-[13.5px] text-mute">{handle}</span>
                <ArrowIcon className="size-3.5 text-mute transition group-hover:text-accent" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
