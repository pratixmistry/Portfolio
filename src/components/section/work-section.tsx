import { DATA } from "@/data/resume";
import { ChevronDown, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const LOGO_CLASS =
  "size-8 md:size-10 p-1 border rounded-full shadow ring-2 ring-border flex-none";

function LogoImage({ src, alt }: { src: string; alt: string }) {
  // No logo file: an initials badge the same size and shape
  if (!src) {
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
      width={40}
      height={40}
      loading="lazy"
      decoding="async"
      className={cn(LOGO_CLASS, "overflow-hidden object-contain")}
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
                  "group-open:opacity-0 group-open:translate-x-0",
                )}
                aria-hidden
              />
              <ChevronDown
                className={cn(
                  "absolute h-3.5 w-3.5 shrink-0 text-muted-foreground stroke-2 transition-all duration-200",
                  "opacity-0 rotate-0",
                  "group-open:opacity-100 group-open:rotate-180",
                )}
                aria-hidden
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

// Native <details> accordion: expandable with zero JavaScript. The shared
// `name` keeps only one entry open at a time in supporting browsers.
export default function WorkSection() {
  return (
    <div className="w-full grid gap-6">
      {DATA.work.map((work, index) => (
        <details
          key={work.company}
          name="work"
          open={index === 0}
          className="group w-full"
        >
          <summary className="cursor-pointer list-none rounded-none transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden">
            <WorkSummary work={work} />
          </summary>
          <p className="ml-13 pt-2 text-sm text-muted-foreground">
            {work.description}
          </p>
        </details>
      ))}
    </div>
  );
}
