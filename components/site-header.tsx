import Link from "next/link";
import { NavLinks } from "./nav-links";
import { ThemeToggle } from "./theme-toggle";

export function SiteHeader() {
  return (
    <header className="site-header no-print sticky top-0 z-50 border-b border-line bg-ground/90 backdrop-blur-md">
      <div className="header-row wrap flex items-stretch justify-between gap-6">
        <Link href="/" aria-label="Shubh Ghiya home" className="group flex shrink-0 items-center gap-2 self-center text-fg transition-colors hover:text-alert">
          <span className="font-sans text-[clamp(13px,1.2vw,20px)] leading-none font-bold tracking-[-0.04em]">THE</span>
          <span className="font-sans text-[clamp(19px,2.2vw,34px)] leading-[0.9] font-extrabold tracking-[-0.045em]">SHUBH</span>
          <span className="border-[2px] border-current px-[0.14em] py-[0.12em] font-sans text-[clamp(19px,2.2vw,34px)] leading-[0.9] font-black tracking-[-0.055em] whitespace-nowrap">
            GHIYA
          </span>
        </Link>

        <div className="hidden items-stretch gap-2 md:flex lg:gap-4">
          {/* Folder tabs sit on the header's bottom rule; the open file is manila */}
          <nav aria-label="Primary" className="flex items-end">
            <NavLinks />
          </nav>
          <div className="flex items-center gap-2 lg:gap-3">
            <span aria-hidden className="hidden h-6 w-px bg-line lg:block" />
            <ThemeToggle />
            <Link
              href="/contact"
              className="label inline-flex h-11 items-center gap-2.5 bg-[#9e1b2c] px-4 text-[#fbf6ea] transition-colors hover:bg-[#b3253a]"
            >
              <span className="!text-[10px] opacity-75" aria-hidden>
                08
              </span>
              Contact
            </Link>
          </div>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            popoverTarget="menu"
            className="label inline-flex h-11 items-center gap-3 border border-line px-4"
          >
            Menu
            <span aria-hidden className="flex flex-col gap-[5px]">
              <span className="block h-px w-5 bg-fg" />
              <span className="block h-px w-5 bg-fg" />
            </span>
          </button>
        </div>
      </div>
      <span className="progress" aria-hidden />

      <div id="menu" popover="auto" className="menu-sheet md:hidden">
        <div className="wrap flex h-16 items-center justify-between border-b border-line">
          <span className="label text-muted">Index</span>
          <button
            type="button"
            popoverTarget="menu"
            popoverTargetAction="hide"
            className="label inline-flex min-h-11 items-center border border-line px-4"
          >
            Close
          </button>
        </div>
        <nav aria-label="Mobile" className="wrap flex flex-col py-6">
          <NavLinks mobile />
          <Link href="/contact" className="display flex items-baseline gap-4 border-b border-line py-4 text-5xl text-alert">
            <span className="label text-faint">08</span>Contact
          </Link>
        </nav>
      </div>
    </header>
  );
}
