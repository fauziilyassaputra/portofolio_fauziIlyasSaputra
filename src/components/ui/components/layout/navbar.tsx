import { NAV_ITEMS } from "@/data/nav";
import Link from "next/link";
import { ThemeToggle } from "../../shared/theme-toggle";
import { Sheet, SheetClose, SheetContent, SheetTrigger } from "../../sheet";
import { Button } from "../../button";
import { Menu } from "lucide-react";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b-2 border-foreground bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/80">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 md:px-6">
        <Link href="#home" className="flex items-center gap-2 group">
          <span className="clip-corner flex h-8 items-center justify-center bg-primary font-heading text-sm font-bold text-primary-foreground">
            FI
          </span>
          <span className="font-heading text-sm font-semibold uppercase tracking-wider">
            Fauzi Ilyas
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="font-mono text-xs uppercase tracking-widest text-muted-foreground transition-colors hover:text-primary "
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          <ThemeToggle />
          <Sheet>
            <SheetTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  className=" rounded-none"
                  aria-label="Open menu"
                >
                  <Menu className="h-5 w-5" />
                </Button>
              }
            />

            <SheetContent
              side="right"
              className="w-72 border-1-2 border-foreground"
            >
              <nav className="mt-10 flex flex-col gap-6">
                {NAV_ITEMS.map((item) => (
                  <SheetClose key={item.href}>
                    <Link
                      href={item.href}
                      className="font-mono text-sm uppercase tracking-widest text-foreground hover:text-primary"
                    >
                      {item.label}
                    </Link>
                  </SheetClose>
                ))}
                <SheetClose
                  render={
                    <Button className="clip-corner mt-4 rounded-none font-mono text-xs uppercase tracking-wider">
                      <Link href="#contact">Hire Me</Link>
                    </Button>
                  }
                />
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
