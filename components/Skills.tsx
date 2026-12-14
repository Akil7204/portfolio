import { skills, techCount } from "@/lib/content";
import Head from "./Head";

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-[1180px] px-5 py-24 sm:px-8 sm:py-32">
      <Head kicker="Skills" title="The stack I reach for," serif="end to end.">
        <p>Skills with a number are linked to my work. Pick one to see where I used it.</p>
      </Head>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((g, i) => (
          <div key={g.group} data-reveal style={{ ["--d" as string]: i }} className="panel spot p-6">
            <h3 className="text-[15px] font-medium text-mute">{g.group}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {g.items.map((s) => (
                <li key={s.name}>
                  {s.tag ? (
                    <button
                      type="button"
                      data-skill={s.tag}
                      className="group inline-flex items-center gap-2 rounded-full border border-line-2 bg-panel py-1.5 pr-1.5 pl-3.5 text-[14px] transition hover:border-accent"
                      aria-label={`${s.name}: show work that uses it`}
                    >
                      {s.name}
                      <span className="grid h-5 min-w-5 place-items-center rounded-full bg-white/[0.07] px-1.5 font-mono text-[11px] text-mute transition group-hover:bg-accent group-hover:text-white">
                        {techCount(s.tag)}
                      </span>
                    </button>
                  ) : (
                    <span className="inline-flex rounded-full border border-line px-3.5 py-1.5 text-[14px] text-mute">{s.name}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
