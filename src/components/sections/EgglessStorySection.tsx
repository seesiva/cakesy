import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { buttonVariants } from "@/components/ui/button";

export function EgglessStorySection() {
  return (
    <Section warm>
      <Reveal>
        <div className="mx-auto grid max-w-content gap-6 rounded-lg border border-border bg-surface p-6 sm:p-10 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <p className="eyebrow">The Cakesy Journal</p>
            <h2 className="mt-3 font-display text-3xl font-medium text-text">
              Why eggless? It&apos;s how we bake, every day.
            </h2>
            <p className="measure mt-4 text-text-secondary">
              Discover the thought behind our 100% eggless menu—and why eggless
              is a choice, not a health claim.
            </p>
          </div>
          <Link href="/why-eggless" className={buttonVariants({ variant: "link", className: "justify-self-start md:justify-self-end" })}>
            Read the story <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      </Reveal>
    </Section>
  );
}
