import Link from "next/link";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b-2 border-foreground bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/80">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 md:px-6">
        <Link href="#home" className="flex items-center gap-2 group">
          <span className="clip-corner flex h-8">FI</span>
        </Link>
      </div>
    </header>
  );
}
