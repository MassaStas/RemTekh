import { cn } from "@/lib/cn";

export function SectionHeading({
  eyebrow,
  title,
  text,
  dark = false,
  className,
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  dark?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("max-w-2xl", className)}>
      {eyebrow && <p className={cn("eyebrow", dark && "text-[#ff9a6b]")}>{eyebrow}</p>}
      <h2
        className={cn(
          "mt-3 font-display text-[clamp(1.5rem,3vw,2.25rem)] font-bold leading-[1.15] tracking-tight",
          dark ? "text-white" : "text-ink",
        )}
      >
        {title}
      </h2>
      {text && (
        <p className={cn("mt-4 text-base leading-relaxed sm:text-lg", dark ? "text-white/70" : "text-muted")}>
          {text}
        </p>
      )}
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  text,
  children,
}: {
  eyebrow: string;
  title: string;
  text?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="glass-band relative overflow-hidden border-b">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_60%_at_100%_0%,rgba(228,87,30,0.14),transparent)]" />
      <div className="container-x relative py-12 lg:py-16">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl font-display text-[clamp(1.9rem,4vw,3rem)] font-bold leading-[1.1] tracking-tight text-ink">
          {title}
        </h1>
        {text && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{text}</p>}
        {children && <div className="mt-6">{children}</div>}
      </div>
    </section>
  );
}
