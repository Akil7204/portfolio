import { work } from "@/lib/content";
import Head from "./Head";

export default function Work() {
  const { erp, nloan, cicd } = work;
  return (
    <section id="work" className="mx-auto max-w-[1180px] px-5 py-24 sm:px-8 sm:py-32">
      <Head kicker="Experience" title="At ATTS Technology, I build the software" serif="jewellers run on.">
        <p className="text-[17px] font-medium text-ink">{work.role}</p>
        <p className="text-[15px]">
          {work.period} · {work.place}
        </p>
      </Head>

      <div className="grid gap-4 lg:grid-cols-12">
        {/* ERP with module explorer */}
        <article data-reveal data-tech={erp.tech.join(" ")} className="panel spot p-6 sm:p-9 lg:col-span-12">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
            <div>
              <div className="flex flex-wrap gap-2">
                {erp.tags.map((t) => (
                  <span key={t} className="rounded-full border border-line px-2.5 py-0.5 text-[12.5px] text-mute">
                    {t}
                  </span>
                ))}
              </div>
              <h3 className="display mt-5 text-[clamp(34px,4vw,48px)]">{erp.title}</h3>
              <p className="mt-4 text-[16.5px] text-mute">{erp.summary}</p>
              <ul className="mt-7 space-y-3">
                {erp.points.map((p) => (
                  <li key={p} className="flex gap-3 text-[15.5px]">
                    <span className="mt-[11px] h-px w-3 shrink-0 bg-accent" aria-hidden="true" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-line bg-bg/70 p-2">
              <div className="flex items-center justify-between px-3 pt-2 pb-3">
                <p className="text-[13px] text-mute">Modules I worked on</p>
                <p className="text-[13px] text-mute">{erp.modules.length} modules</p>
              </div>
              <div className="grid gap-2 sm:grid-cols-[190px_1fr]">
                <div role="tablist" aria-label="ERP modules" aria-orientation="vertical" className="scroll-x flex gap-1 sm:flex-col">
                  {erp.modules.map((m, i) => (
                    <button
                      key={m.name}
                      type="button"
                      role="tab"
                      id={`mod-tab-${i}`}
                      aria-controls={`mod-panel-${i}`}
                      aria-selected={i === 0 ? "true" : "false"}
                      tabIndex={i === 0 ? 0 : -1}
                      data-tabs="modules"
                      className="shrink-0 rounded-xl border border-transparent px-3 py-2 text-left text-[14px] whitespace-nowrap text-mute transition hover:text-ink"
                    >
                      {m.name}
                    </button>
                  ))}
                </div>
                <div className="relative min-h-[210px] rounded-xl border border-line bg-panel p-5">
                  {erp.modules.map((m, i) => (
                    <div key={m.name} role="tabpanel" id={`mod-panel-${i}`} aria-labelledby={`mod-tab-${i}`} hidden={i !== 0}>
                      <p className="text-[13px] text-mute">
                        Module {i + 1} of {erp.modules.length}
                      </p>
                      <h4 className="mt-3 text-[22px] font-semibold tracking-tight">{m.name}</h4>
                      <p className="mt-2 text-[15.5px] text-mute">{m.desc}</p>
                      <div className="mt-6 flex flex-wrap gap-1.5 text-[12.5px] text-mute">
                        {["React UI", "Express API", "MongoDB schema"].map((x) => (
                          <span key={x} className="rounded-md bg-white/[0.04] px-2 py-1">
                            {x}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </article>

        {/* N-Loan with lifecycle */}
        <article data-reveal data-tech={nloan.tech.join(" ")} className="panel spot p-6 sm:p-8 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="display text-[34px]">{nloan.title}</h3>
            <div className="flex gap-2">
              {nloan.tags.map((t) => (
                <span key={t} className="rounded-full border border-line px-2.5 py-0.5 text-[12.5px] text-mute">
                  {t}
                </span>
              ))}
            </div>
          </div>
          <p className="mt-3 max-w-[52ch] text-[16px] text-mute">{nloan.summary}</p>
          <p className="mt-7 text-[13px] text-mute">Loan lifecycle, step through it</p>
          <div className="mt-3 grid grid-cols-3 gap-2" role="group" aria-label="Loan lifecycle">
            {nloan.steps.map((s, i) => (
              <button
                key={s.name}
                type="button"
                data-step={i}
                aria-pressed={i === 0 ? "true" : "false"}
                className="flex min-w-0 flex-col items-start gap-1.5 rounded-xl border border-line bg-panel px-2.5 py-2.5 text-left text-[13.5px] font-medium text-mute transition hover:border-line-2 sm:flex-row sm:items-center sm:gap-2 sm:px-3 sm:py-3 sm:text-[14.5px]"
              >
                <span className="grid size-6 shrink-0 place-items-center rounded-full border border-line-2 font-mono text-[11.5px]">{i + 1}</span>
                <span className="min-w-0 break-words">{s.name}</span>
              </button>
            ))}
          </div>
          <div className="mt-3 rounded-xl border border-line bg-bg/70 px-4 py-4 text-[15px]" aria-live="polite">
            {nloan.steps.map((s, i) => (
              <p key={s.name} data-step-panel={i} hidden={i !== 0}>
                {s.desc}
              </p>
            ))}
          </div>
        </article>

        {/* CI/CD with a running log */}
        <article data-reveal data-tech={cicd.tech.join(" ")} className="panel spot p-6 sm:p-8 lg:col-span-5">
          <div className="flex items-center justify-between gap-3">
            <h3 className="display text-[34px]">{cicd.title}</h3>
            <span className="rounded-full border border-line px-2.5 py-0.5 text-[12.5px] text-mute">GitHub Actions</span>
          </div>
          <p className="mt-3 text-[16px] text-mute">{cicd.summary}</p>
          <div className="mt-6 overflow-hidden rounded-xl border border-line bg-bg font-mono text-[12.5px]">
            <div className="flex items-center gap-1.5 border-b border-line px-3 py-2 text-mute">
              <span className="size-2 rounded-full bg-white/15" />
              <span className="size-2 rounded-full bg-white/15" />
              <span className="size-2 rounded-full bg-white/15" />
              <span className="ml-2">release.yml</span>
            </div>
            <ol className="log space-y-1.5 px-4 py-3.5" data-log>
              {cicd.log.map((l) => (
                <li key={l} className="flex items-center gap-2.5">
                  <span className="tick text-accent-soft" aria-hidden="true">✓</span>
                  {l}
                </li>
              ))}
            </ol>
          </div>
        </article>
      </div>
    </section>
  );
}
