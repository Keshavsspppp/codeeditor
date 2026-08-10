import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const frameworks = [
  { name: "React", icon: "/react.svg" },
  { name: "Next.js", icon: "/nextjs-icon.svg" },
  { name: "Vue", icon: "/vuejs-icon.svg" },
  { name: "Angular", icon: "/angular-2.svg" },
  { name: "Express", icon: "/expressjs-icon.svg" },
  { name: "Hono", icon: "/hono.svg" },
];

const features = [
  {
    field: "boot",
    title: "Boots in seconds",
    description:
      "No local setup, no installs. Every playground runs a real Node.js environment in your browser.",
  },
  {
    field: "assist",
    title: "AI-assisted coding",
    description:
      "Context-aware completions as you type, so you spend less time on boilerplate.",
  },
  {
    field: "stack",
    title: "Six starters, one click",
    description:
      "React, Next.js, Vue, Angular, Express, or Hono — pre-wired and ready to edit.",
  },
];

export default function Home() {
  return (
    <div className="flex flex-col items-center">
      {/* Hero */}
      <section className="w-full max-w-3xl px-4 sm:px-6 pt-24 pb-20 flex flex-col items-center text-center">
        <div className="font-mono text-sm text-muted-foreground mb-6 space-y-1">
          <p>
            <span className="text-brand">$</span> kiln init
          </p>
        </div>

        <h1 className="font-mono text-4xl sm:text-5xl font-bold tracking-tight leading-[1.15] text-foreground">
          Fire up your code
          <span className="inline-block w-[0.55ch] h-[0.9em] bg-brand ml-2 translate-y-[0.1em] animate-pulse" />
        </h1>

        <p className="mt-5 text-lg text-muted-foreground max-w-xl">
          A browser-based playground with AI-assisted completions. Pick a
          framework, start typing, and ship.
        </p>

        <div className="mt-8 flex items-center gap-6">
          <Link href={"/dashboard"}>
            <Button variant={"brand"} size={"lg"}>
              Get Started
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Button>
          </Link>
          <Link
            href={"#templates"}
            className="text-sm font-mono text-muted-foreground hover:text-foreground transition-colors"
          >
            view templates
          </Link>
        </div>
      </section>

      <section className="w-full max-w-4xl px-4 sm:px-6 pb-24">
        <Image
          src={"/hero-editor.svg"}
          alt="Kiln showing an AI-assisted React file and a live localhost preview"
          height={440}
          width={640}
          className="w-full h-auto"
          priority
        />
      </section>

      {/* Framework showcase */}
      <section id="templates" className="w-full max-w-3xl px-4 sm:px-6 py-16 scroll-mt-24 border-t border-border">
        <p className="text-center text-sm font-mono text-muted-foreground mb-10">
          {"// works with your stack"}
        </p>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-8">
          {frameworks.map((framework) => (
            <div
              key={framework.name}
              className="flex flex-col items-center gap-2 grayscale opacity-70 hover:opacity-100 hover:grayscale-0 transition-all"
            >
              <Image src={framework.icon} alt={framework.name} height={32} width={32} />
              <span className="text-xs font-mono text-muted-foreground">{framework.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Features — spec sheet */}
      <section id="features" className="w-full max-w-3xl px-4 sm:px-6 py-16 scroll-mt-24 border-t border-border">
        <div className="divide-y divide-border border border-border rounded-lg overflow-hidden">
          {features.map(({ field, title, description }) => (
            <div key={field} className="flex flex-col sm:flex-row gap-2 sm:gap-8 p-6">
              <span className="font-mono text-sm text-brand shrink-0 sm:w-24">{"// "}{field}</span>
              <div>
                <h3 className="font-medium text-foreground mb-1">{title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="w-full max-w-3xl px-4 sm:px-6 py-20 flex flex-col items-center text-center border-t border-border">
        <h2 className="font-mono text-2xl font-bold tracking-tight text-foreground">
          Start your first playground
        </h2>
        <p className="mt-2 text-muted-foreground">
          Sign in and you&apos;ll have a running project in under a minute.
        </p>
        <Link href={"/dashboard"} className="mt-6">
          <Button variant={"brand"} size={"lg"}>
            Get Started
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Button>
        </Link>
      </section>
    </div>
  );
}
