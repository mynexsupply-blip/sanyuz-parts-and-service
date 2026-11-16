export function SectionHeading({
  eyebrow,
  title,
  lead,
  tone = "dark",
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  tone?: "dark" | "light";
}) {
  return (
    <div className="max-w-2xl">
      <p className="eyebrow flex items-center gap-3 text-primary">
        <span className="h-px w-8 bg-primary" aria-hidden />
        {eyebrow}
      </p>
      <h2
        className={`mt-3 text-2xl font-bold leading-tight md:text-4xl ${tone === "light" ? "text-steel-foreground" : "text-foreground"}`}
      >
        {title}
      </h2>
      {lead && (
        <p className={`mt-4 ${tone === "light" ? "text-steel-muted" : "text-muted-foreground"}`}>
          {lead}
        </p>
      )}
    </div>
  );
}
