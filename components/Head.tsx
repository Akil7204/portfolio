import type { ReactNode } from "react";

export default function Head({ kicker, title, serif, children }: { kicker: string; title: string; serif?: string; children?: ReactNode }) {
  return (
    <div className="mb-12 grid gap-6 md:grid-cols-[1fr_auto] md:items-end" data-reveal>
      <div>
        <p className="flex items-center gap-2 text-[14px] text-mute">
          <span className="h-px w-6 bg-accent" aria-hidden="true" />
          {kicker}
        </p>
        <h2 className="display mt-4 max-w-[20ch] text-[clamp(32px,4.4vw,54px)]">
          {title} {serif ? <span className="serif">{serif}</span> : null}
        </h2>
      </div>
      {children ? <div className="max-w-[26rem] text-mute md:text-right">{children}</div> : null}
    </div>
  );
}
