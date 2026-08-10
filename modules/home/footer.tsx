import Link from "next/link";
import Image from "next/image";

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2">
          <Image src={"/logo.svg"} alt="Logo" height={22} width={22} />
          <span className="text-sm font-mono font-medium text-foreground">kiln</span>
        </Link>

        <div className="flex items-center gap-6 text-sm font-mono text-muted-foreground">
          <Link href="/#templates" className="hover:text-foreground transition-colors">
            templates
          </Link>
          <Link href="/#features" className="hover:text-foreground transition-colors">
            features
          </Link>
          <Link href="/dashboard" className="hover:text-foreground transition-colors">
            dashboard
          </Link>
        </div>

        <p className="text-sm font-mono text-muted-foreground">
          &copy; {new Date().getFullYear()} kiln
        </p>
      </div>
    </footer>
  );
}
