import { cn } from "@/lib/utils";
import type { HTMLAttributes, ReactNode, Ref } from "react";

// Static dock: the previous magnification springs were pinned to a single
// size, so this keeps the same API and layout without Motion or mouse
// tracking. Extra props and ref are forwarded so DockIcon works as a Radix
// `asChild` trigger.
interface DockIconProps extends HTMLAttributes<HTMLDivElement> {
  className?: string;
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

const Dock = ({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) => (
  <div
    className={cn(
      "mx-auto w-max h-full flex items-end justify-center overflow-visible rounded-full border",
      className,
    )}
  >
    {children}
  </div>
);

const DockIcon = ({ className, children, ref, ...props }: DockIconProps) => (
  <div
    {...props}
    ref={ref}
    className={cn(
      "relative flex aspect-square size-12 items-center justify-center rounded-full shrink-0",
      className,
    )}
  >
    <div className="flex size-6 items-center justify-center">{children}</div>
  </div>
);

export { Dock, DockIcon };
export type { DockIconProps };
