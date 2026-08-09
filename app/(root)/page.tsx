import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardTitle,
} from "@/components/ui/card";
import { ArrowUpRight, Bot, LayoutGrid, Zap } from "lucide-react";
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
    icon: Zap,
    title: "Boots in seconds",
    description:
      "No local setup, no installs. Every playground runs a real Node.js environment in your browser via WebContainers.",
  },
  {
    icon: Bot,
    title: "AI-assisted coding",
    description:
      "Context-aware completions as you type, so you spend less time on boilerplate and more time on the interesting part.",
  },
  {
    icon: LayoutGrid,
    title: "Six starters, one click",
    description:
      "Pick React, Next.js, Vue, Angular, Express, or Hono and get a working project instantly — pre-wired and ready to edit.",
  },
];

export default function Home() {
  return (
    <div className="flex flex-col items-center">
      {/* Hero */}
      <section className="w-full max-w-6xl px-4 sm:px-6 pt-16 pb-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="flex flex-col items-start text-left">
          <span className="font-mono text-xs text-[#E93F3F] border border-[#E93F3F]/30 bg-[#E93F3F]/5 rounded-full px-3 py-1 mb-6">
            ~/vibecode $ create playground
          </span>

          <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tight leading-[1.1] bg-clip-text text-transparent bg-gradient-to-r from-rose-500 via-red-500 to-pink-500 dark:from-rose-400 dark:via-red-400 dark:to-pink-400">
            Vibe code with intelligence
          </h1>

          <p className="mt-6 text-lg text-gray-600 dark:text-gray-400 max-w-lg">
            VibeCode Editor is a browser-based playground with AI-assisted
            completions. Pick a framework, start typing, and ship — no
            terminal required.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href={"/dashboard"}>
              <Button variant={"brand"} size={"lg"}>
                Get Started
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Button>
            </Link>
            <Link href={"#templates"}>
              <Button variant={"outline"} size={"lg"}>
                View templates
              </Button>
            </Link>
          </div>
        </div>

        <div className="w-full flex justify-center lg:justify-end">
          <Image
            src={"/hero-editor.svg"}
            alt="VibeCode Editor showing an AI-assisted React file and a live localhost preview"
            height={480}
            width={640}
            className="w-full max-w-xl h-auto"
            priority
          />
        </div>
      </section>

      {/* Framework showcase */}
      <section id="templates" className="w-full max-w-6xl px-4 sm:px-6 py-14 scroll-mt-24">
        <p className="text-center text-sm font-mono text-gray-500 dark:text-gray-500 mb-8">
          {"// works with your stack"}
        </p>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-6">
          {frameworks.map((framework) => (
            <div
              key={framework.name}
              className="flex flex-col items-center gap-2 grayscale hover:grayscale-0 opacity-70 hover:opacity-100 transition-all"
            >
              <Image src={framework.icon} alt={framework.name} height={36} width={36} />
              <span className="text-xs text-gray-500 dark:text-gray-400">{framework.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="w-full max-w-6xl px-4 sm:px-6 py-14 scroll-mt-24">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {features.map(({ icon: Icon, title, description }) => (
            <Card key={title} className="border-zinc-200 dark:border-zinc-800">
              <CardContent className="pt-2">
                <div className="w-10 h-10 rounded-lg bg-[#E93F3F]/10 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-[#E93F3F]" />
                </div>
                <CardTitle className="text-base mb-2">{title}</CardTitle>
                <CardDescription>{description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="w-full max-w-6xl px-4 sm:px-6 py-16 flex flex-col items-center text-center">
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
          Start your first playground
        </h2>
        <p className="mt-3 text-gray-600 dark:text-gray-400 max-w-md">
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
