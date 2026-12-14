import { profile } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-[1180px] flex-col gap-3 px-5 py-8 text-[14px] text-mute sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>
          © {new Date().getFullYear()} {profile.name}. Built with Next.js and Tailwind CSS.
        </p>
        <p className="flex items-center gap-2">
          Press
          <kbd className="rounded-md border border-line-2 px-1.5 font-mono text-[11.5px]" data-kbd>
            Ctrl K
          </kbd>
          to jump anywhere
        </p>
      </div>
    </footer>
  );
}
