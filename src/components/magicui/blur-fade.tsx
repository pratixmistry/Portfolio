interface BlurFadeProps {
  children: React.ReactNode;
  className?: string;
  // Accepted for API compatibility; the reveal animation was removed in the
  // Phase 2 de-hydration so sections render as static HTML with no JS.
  variant?: unknown;
  duration?: number;
  delay?: number;
  yOffset?: number;
  inViewMargin?: string;
  blur?: string;
}

const BlurFade = ({ children, className }: BlurFadeProps) => (
  <div className={className}>{children}</div>
);

export default BlurFade;
