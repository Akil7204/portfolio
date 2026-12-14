import { profile } from "@/lib/content";
import { ArrowIcon, GitHubIcon, LeetCodeIcon, LinkedInIcon } from "./Icons";

export default function Contact() {
  const links = [
    { href: profile.links.linkedin, label: "LinkedIn", Icon: LinkedInIcon },
    { href: profile.links.github, label: "GitHub", Icon: GitHubIcon },
    { href: profile.links.leetcode, label: "LeetCode", Icon: LeetCodeIcon },
  ];
  return (
    <section id="contact" className="mx-auto max-w-[1180px] px-5 pt-12 pb-24 sm:px-8 sm:pb-32">
      <div className="panel relative overflow-hidden p-7 sm:p-12 lg:p-16" data-reveal>
        <div className="aura pointer-events-none absolute inset-0 opacity-80" aria-hidden="true" />
        <div className="relative">
          <p className="flex items-center gap-2 text-[14px] text-mute">
            <span className="h-px w-6 bg-accent" aria-hidden="true" />
            Contact
          </p>
          <h2 className="display mt-5 max-w-[15ch] text-[clamp(38px,6.4vw,84px)]">
            Have a role or a project in mind? <span className="serif">Let&apos;s talk.</span>
          </h2>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a href={`mailto:${profile.email}`} className="group inline-flex items-center gap-3 text-[clamp(19px,2.4vw,28px)] font-medium break-all">
              <span className="grow-line">{profile.email}</span>
            </a>
            <button
              type="button"
              data-copy-email
              data-magnet
              className="inline-flex h-11 w-fit items-center gap-2 rounded-full bg-ink px-5 text-[14.5px] font-medium text-bg transition-colors hover:bg-white"
            >
              Copy email
            </button>
          </div>
          <p className="mt-4 text-[14px] text-mute">
            It&apos;s <span data-clock data-tz={profile.timeZone} data-short>--:--</span> in {profile.location} right now.
          </p>
          <ul className="mt-12 grid gap-3 border-t border-line pt-8 sm:grid-cols-3">
            {links.map(({ href, label, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center gap-3 rounded-2xl border border-line px-4 py-3.5 transition hover:border-line-2 hover:bg-white/[0.03]"
                >
                  <Icon className="size-[18px] text-mute group-hover:text-ink" />
                  <span className="font-medium">{label}</span>
                  <ArrowIcon className="ml-auto size-3.5 text-mute transition group-hover:text-accent" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
