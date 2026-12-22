import { useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { DATA } from "@/data/resume";
import { ChevronDown, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const LOGO_CLASS =
  "size-8 md:size-10 p-1 border rounded-full shadow ring-2 ring-border flex-none";

function LogoImage({ src, alt }: { src: string; alt: string }) {
  const [imageError, setImageError] = useState(false);

  // No logo (or it failed to load): an initials badge the same size and shape
  if (!src || imageError) {
    return (
      <div
        className={cn(
          LOGO_CLASS,
          "flex items-center justify-center bg-muted text-sm font-semibold text-muted-foreground",
        )}
        aria-hidden
      >
        {alt.charAt(0).toUpperCase()}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={cn(LOGO_CLASS, "overflow-hidden object-contain")}
      onError={() => setImageError(true)}
    />
  );
}

type Work = (typeof DATA.work)[number];

function WorkSummary({ work }: { work: Work }) {
  return (
    <div className="flex items-center gap-x-3 justify-between w-full text-left">
      <div className="flex items-center gap-x-3 flex-1 min-w-0">
        <LogoImage src={work.logoUrl} alt={work.company} />
        <div className="flex-1 min-w-0 gap-0.5 flex flex-col">
          <div className="font-medium text-base leading-none flex items-center gap-2">
            {work.company}
            <span className="relative inline-flex items-center w-3.5 h-3.5">
                <ChevronRight
                  className={cn(
                    "absolute h-3.5 w-3.5 shrink-0 text-muted-foreground stroke-2 transition-all duration-300 ease-out",
                    "translate-x-0 opacity-0",
                    "group-hover:translate-x-1 group-hover:opacity-100",
                    "group-data-[state=open]:opacity-0 group-data-[state=open]:translate-x-0",
                  )}
                />
                <ChevronDown
                  className={cn(
                    "absolute h-3.5 w-3.5 shrink-0 text-muted-foreground stroke-2 transition-all duration-200",
                    "opacity-0 rotate-0",
                    "group-data-[state=open]:opacity-100 group-data-[state=open]:rotate-180",
                  )}
              />
            </span>
          </div>
          <div className="font-sans text-sm text-muted-foreground">
            {work.title}
          </div>
        </div>
      </div>
      <div className="flex items-center gap-1 text-sm tabular-nums text-muted-foreground text-right flex-none">
        <span>
          {work.start} - {work.end ?? DATA.sections.work.presentLabel}
        </span>
      </div>
    </div>
  );
}

export default function WorkSection() {
  return (
    <Accordion type="single" collapsible className="w-full grid gap-6">
      {DATA.work.map((work) => (
        <AccordionItem
          key={work.company}
          value={work.company}
          className="w-full border-b-0 grid gap-2"
        >
          <AccordionTrigger className="hover:no-underline p-0 cursor-pointer transition-colors rounded-none group [&>svg]:hidden">
            <WorkSummary work={work} />
          </AccordionTrigger>
          <AccordionContent
            forceMount
            className="p-0 ml-13 text-sm text-muted-foreground"
          >
            {work.description}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
