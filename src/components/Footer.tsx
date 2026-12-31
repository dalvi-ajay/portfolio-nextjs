import Link from "next/link";
import { profile } from "@/data/portfolio";
import FooterWordmark from "./FooterWordmark";
import TerminalTrigger from "./TerminalTrigger";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line-soft">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-subtle sm:flex-row">
        <p>© {profile.name}. All rights reserved.</p>
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
          <Link
            href="/writing"
            transitionTypes={["nav-forward"]}
            className="font-mono text-xs text-muted transition-colors hover:text-accent"
          >
            Writing
          </Link>
          <a
            href="#packages"
            className="font-mono text-xs text-muted transition-colors hover:text-accent"
          >
            Packages
          </a>
          <TerminalTrigger className="rounded-sm text-xs text-muted transition-colors hover:text-accent" />
          <p className="font-mono text-xs">Built with Next.js &amp; Tailwind CSS</p>
          <a
            href="#home"
            className="font-mono text-xs text-muted transition-colors hover:text-accent"
          >
            Back to top ↑
          </a>
        </div>
      </div>

      {/* Decorative oversized wordmark, cropped like a printed masthead */}
      <FooterWordmark />
    </footer>
  );
}
