"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { Plus } from "lucide-react";
import { faqs, type FaqItem } from "@/data/faq";

const GROUPS = ["Ordering", "Customization", "Delivery", "Payment"] as const;

export function FaqAccordion() {
  return (
    <div className="flex flex-col gap-12">
      {GROUPS.map((group) => {
        const items = faqs.filter((f) => f.group === group);
        if (items.length === 0) return null;
        return (
          <section key={group}>
            <h2 className="mb-4 font-display text-2xl font-medium text-text">{group}</h2>
            <Accordion.Root type="single" collapsible className="flex flex-col divide-y divide-border border-y border-border">
              {items.map((f: FaqItem, i) => (
                <Accordion.Item key={i} value={`${group}-${i}`}>
                  <Accordion.Header>
                    <Accordion.Trigger className="group flex w-full items-center justify-between gap-4 py-5 text-left font-display text-lg text-text focus-visible:outline-none">
                      {f.q}
                      <Plus className="size-5 shrink-0 text-accent transition-transform duration-slow ease-standard group-data-[state=open]:rotate-45" aria-hidden />
                    </Accordion.Trigger>
                  </Accordion.Header>
                  <Accordion.Content className="overflow-hidden data-[state=closed]:animate-none data-[state=open]:animate-fade-in">
                    <p className="measure pb-5 text-text-secondary">{f.a}</p>
                  </Accordion.Content>
                </Accordion.Item>
              ))}
            </Accordion.Root>
          </section>
        );
      })}
    </div>
  );
}
