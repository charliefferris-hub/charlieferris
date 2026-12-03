import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { profile } from "@/content/profile";
import { site } from "@/content/site";

export function Header() {
  return (
    <header className="bg-cobalt text-cream">
      <div className="mx-auto flex w-full max-w-content flex-wrap items-center justify-between gap-x-4 gap-y-3 px-5 pt-6 sm:px-8 sm:pt-8">
        <Link
          href="/"
          className="headline focus-ring rounded-button text-2xl text-cream sm:text-3xl"
        >
          {profile.name}
        </Link>
        <nav className="flex items-center gap-4 sm:gap-6">
          <Link
            href="/touchpoint"
            className="focus-ring rounded-button font-bold text-cream underline-offset-4 hover:text-cobalt-light hover:underline"
          >
            {site.header.touchpoint}
          </Link>
          <Button href="#contact">{site.header.button}</Button>
        </nav>
      </div>
    </header>
  );
}
