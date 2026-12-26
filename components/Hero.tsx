
import Link from "next/link";
import { ArrowDownRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Reveal from "@/components/Reveal";

export default function Hero() {
  return (
    <section className="relative">
      <div className="mx-auto flex max-w-6xl flex-col px-6 pb-12 pt-14 sm:pb-16 sm:pt-20 lg:pb-20 lg:pt-24">
        <Reveal>
        <p className="mb-5 text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
          Software Developer
        </p>

        <h1 className="max-w-5xl text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
          I build modern digital experiences for businesses.
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
          I&apos;m Kanak Chouhan, a software developer building modern
          websites, web applications, and AI-powered tools for businesses.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Button
            nativeButton={false}
            render={<Link href="#work" />}
            size="lg"
          >
            View my work
            <ArrowDownRight className="size-4" />
          </Button>

          <Button
            nativeButton={false}
            render={<Link href="#contact" />}
            variant="outline"
            size="lg"
          >
            Let&apos;s talk
          </Button>
        </div>

        <div className="mt-12 border-t border-border pt-6">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
            Working with
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted-foreground">
            <span>Next.js</span>
            <span>React</span>
            <span>TypeScript</span>
            <span>AI Integration</span>
          </div>
        </div>
        </Reveal>
      </div>
    </section>
  );
}
