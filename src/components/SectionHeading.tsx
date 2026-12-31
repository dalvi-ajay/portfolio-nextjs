import AccentText from "./AccentText";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="max-w-2xl">
      <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-accent">
        <span className="h-px w-6 bg-accent/60" />
        {eyebrow}
      </p>
      <h2 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-[2.6rem] lg:leading-[1.1]">
        <AccentText text={title} />
      </h2>
      {description ? (
        <p className="mt-4 leading-relaxed text-muted">{description}</p>
      ) : null}
    </div>
  );
}
