import type { ReactNode } from "react";

export function PageHero({
  eyebrow,
  title,
  lead,
  image,
  children,
}: {
  eyebrow: string;
  title: string;
  lead: string;
  image?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-steel text-steel-foreground">
      {image ? (
        <>
          <img
            src={image}
            alt=""
            aria-hidden
            className="absolute inset-0 size-full object-cover"
            width={1600}
            height={900}
          />
          <div className="bg-hero-overlay absolute inset-0" aria-hidden />
        </>
      ) : (
        <div className="blueprint absolute inset-0 opacity-40" aria-hidden />
      )}
      <div className="container-site relative py-16 md:py-24">
        <p className="eyebrow animate-rise text-primary-glow">{eyebrow}</p>
        <h1 className="animate-rise mt-4 max-w-3xl text-3xl font-bold leading-[1.1] md:text-5xl">
          {title}
        </h1>
        <p className="animate-rise mt-5 max-w-xl text-base text-steel-muted md:text-lg">{lead}</p>
        {children && <div className="animate-rise mt-8">{children}</div>}
      </div>
    </section>
  );
}
