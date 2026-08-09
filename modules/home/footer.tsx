import Link from "next/link";
import Image from "next/image";

export function Footer() {
  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2">
          <Image src={"/logo.svg"} alt="Logo" height={28} width={28} />
          <span className="font-semibold text-sm">VibeCode Editor</span>
        </Link>

        <div className="flex items-center gap-6 text-sm text-zinc-500 dark:text-zinc-400">
          <Link href="/#templates" className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors">
            Templates
          </Link>
          <Link href="/#features" className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors">
            Features
          </Link>
          <Link href="/dashboard" className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors">
            Dashboard
          </Link>
        </div>

        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          &copy; {new Date().getFullYear()} VibeCode Editor
        </p>
      </div>
    </footer>
  );
}
