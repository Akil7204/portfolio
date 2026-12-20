import { path } from "@/lib/content";
import Head from "./Head";
import { ArrowIcon } from "./Icons";

export default function Path() {
  return (
    <section id="about" className="mx-auto max-w-[1180px] px-5 py-24 sm:px-8 sm:py-32">
      <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Head kicker="About" title="From building sites to" serif="building software." />
          <p className="-mt-4 max-w-[30rem] text-[16.5px] text-mute" data-reveal>
            I studied mechanical engineering and supervised construction work on site in Saudi Arabia. That taught me to plan
            carefully, work to spec and deliver with a team. I then retrained as a full stack developer, and now bring the
            same habits to business software.
          </p>
        </div>
        <ol className="relative space-y-4">
          {path.map((p, i) => (
            <li key={p.when} data-reveal style={{ ["--d" as string]: i }} className="panel spot p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-[19px] font-semibold tracking-tight">{p.what}</h3>
                <p className={`font-mono text-[12.5px] ${i === 0 ? "text-accent-soft" : "text-mute"}`}>{p.when}</p>
              </div>
              <p className="mt-0.5 text-[15px] text-mute">{p.where}</p>
              <p className="mt-3 text-[15px] text-ink/85">{p.note}</p>
              {p.link ? (
                <a
                  href={p.link.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group mt-4 inline-flex h-10 items-center gap-2 rounded-full border border-line-2 px-4 text-[14px] font-medium transition hover:border-accent hover:text-ink"
                >
                  {p.link.label}
                  <ArrowIcon className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              ) : null}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
