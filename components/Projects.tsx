import { miniProjects, projects, tech, type Tech } from "@/lib/content";
import Head from "./Head";
import { ArrowIcon, GitHubIcon } from "./Icons";
import { ShopVisual, TravelVisual } from "./Visuals";

const filterTags: Tech[] = ["react", "next", "node", "mongodb", "firebase", "socket", "payments", "aws"];

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-[1180px] px-5 py-24 sm:px-8 sm:py-32">
      <Head kicker="Featured projects" title="Two products I built and" serif="deployed on my own.">
        <p>I handled everything from the database to deployment.</p>
      </Head>

      <div data-reveal className="mb-10 flex flex-wrap items-center gap-2">
        <p className="mr-2 text-[13.5px] text-mute">Filter all work by tech</p>
        {filterTags.map((t) => (
          <button
            key={t}
            type="button"
            data-filter={t}
            aria-pressed="false"
            className="rounded-full border border-line px-3 py-1.5 text-[13.5px] text-mute transition hover:border-line-2 hover:text-ink"
          >
            {tech[t]}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {projects.map((p, idx) => (
          <article key={p.id} data-reveal data-tech={p.tech.join(" ")} className="panel spot overflow-hidden p-5 sm:p-8">
            <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-12">
              <div className={idx % 2 ? "lg:order-2" : ""}>
                {p.visual === "travel" ? <TravelVisual /> : <ShopVisual />}
                <p className="mt-3 text-[12.5px] text-mute">Illustration of the app, not a screenshot</p>
              </div>
              <div>
                <p className="text-[14px] text-mute">{p.kind}</p>
                <h3 className="display mt-1 text-[clamp(38px,4.6vw,56px)]">{p.name}</h3>

                <div role="tablist" aria-label={`${p.name} details`} className="mt-6 inline-flex gap-1 rounded-full border border-line p-1">
                  {["Overview", "Features", "Stack"].map((t, i) => (
                    <button
                      key={t}
                      type="button"
                      role="tab"
                      id={`${p.id}-tab-${i}`}
                      aria-controls={`${p.id}-panel-${i}`}
                      aria-selected={i === 0 ? "true" : "false"}
                      tabIndex={i === 0 ? 0 : -1}
                      data-tabs={p.id}
                      className="rounded-full border border-transparent px-4 py-1.5 text-[14px] text-mute transition hover:text-ink"
                    >
                      {t}
                    </button>
                  ))}
                </div>

                <div className="mt-6 min-h-[196px]">
                  <div role="tabpanel" id={`${p.id}-panel-0`} aria-labelledby={`${p.id}-tab-0`}>
                    <p className="text-[16.5px] text-ink/90">{p.blurb}</p>
                  </div>
                  <div role="tabpanel" id={`${p.id}-panel-1`} aria-labelledby={`${p.id}-tab-1`} hidden>
                    <ul className="space-y-2 text-[15.5px] text-mute">
                      {p.features.map((f) => (
                        <li key={f} className="flex gap-3">
                          <span className="mt-[11px] h-px w-3 shrink-0 bg-accent" aria-hidden="true" />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div role="tabpanel" id={`${p.id}-panel-2`} aria-labelledby={`${p.id}-tab-2`} hidden>
                    <ul className="flex flex-wrap gap-1.5">
                      {p.stack.map((s) => (
                        <li key={s} className="rounded-lg border border-line bg-panel px-2.5 py-1 text-[13.5px]">
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  {p.live ? (
                  <a
                    href={p.live.url}
                    target="_blank"
                    rel="noreferrer"
                    data-magnet
                    className="group inline-flex h-11 items-center gap-2 rounded-full bg-ink px-5 text-[14.5px] font-medium text-bg transition-colors hover:bg-white"
                  >
                    Visit {p.live.label}
                    <ArrowIcon className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                  ) : null}
                  <a
                    href={p.repo}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-11 items-center gap-2 rounded-full border border-line-2 px-5 text-[14.5px] font-medium transition hover:border-ink"
                  >
                    <GitHubIcon className="size-4" /> Source
                  </a>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-20 flex items-end justify-between gap-4" data-reveal>
        <h3 className="text-[24px] font-semibold tracking-tight">
          More things I&apos;ve <span className="serif text-[28px]">built</span>
        </h3>
        <a href="https://github.com/Akil7204" target="_blank" rel="noreferrer" className="group inline-flex items-center gap-1.5 text-[14px] text-mute hover:text-ink">
          <span className="grow-line">All repositories</span> <ArrowIcon className="size-3.5" />
        </a>
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {miniProjects.map((m, i) => (
          <a
            key={m.name}
            href={m.repo}
            target="_blank"
            rel="noreferrer"
            data-reveal
            data-tech={m.tech.join(" ")}
            style={{ ["--d" as string]: i }}
            className="panel spot group flex flex-col p-6 transition-transform hover:-translate-y-1"
          >
            <div className="flex items-start justify-between gap-3">
              <h4 className="text-[18px] font-semibold tracking-tight">{m.name}</h4>
              <span className="grid size-9 shrink-0 place-items-center rounded-full border border-line text-mute transition group-hover:border-accent group-hover:bg-accent group-hover:text-white">
                <ArrowIcon className="size-3.5" />
              </span>
            </div>
            <p className="mt-3 text-[15px] text-mute">{m.blurb}</p>
            <p className="mt-auto pt-6 text-[13px] text-mute">{m.stack.join(" · ")}</p>
          </a>
        ))}
      </div>
    </section>
  );
}
