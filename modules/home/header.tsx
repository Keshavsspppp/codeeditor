import Link from "next/link";
import Image from "next/image";
import UserButton from "../auth/components/user-button";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/90 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2">
          <Image src={"/logo.svg"} alt="Logo" height={28} width={28} />
          <span className="font-mono font-semibold">kiln</span>
        </Link>

        <nav className="hidden sm:flex items-center gap-8">
          <Link
            href="#templates"
            className="text-sm font-mono text-muted-foreground hover:text-foreground transition-colors"
          >
            templates
          </Link>
          <Link
            href="#features"
            className="text-sm font-mono text-muted-foreground hover:text-foreground transition-colors"
          >
            features
          </Link>
        </nav>

        <div className="flex items-center gap-4">
          <Link
            href="#templates"
            className="sm:hidden text-sm font-mono text-muted-foreground hover:text-foreground transition-colors"
          >
            templates
          </Link>
          <UserButton />
        </div>
      </div>
    </header>
  );
}
