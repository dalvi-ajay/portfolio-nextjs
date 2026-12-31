type InspectFrameProps = {
  /** Frame name shown in Design mode, e.g. "Work". */
  name: string;
  /** Handoff details shown next to the name, e.g. "max-w-6xl · px-6". */
  spec?: string;
  /** Markup shown in Dev mode. */
  dev?: string;
  /** Positioning classes, e.g. to clear an overlapping fixed header. */
  className?: string;
};

/**
 * A frame label that only appears while the visitor has turned on Design or
 * Dev mode. It is decorative, so it is hidden from assistive tech and printed
 * pages, and it never intercepts clicks.
 */
export default function InspectFrame({
  name,
  spec,
  dev,
  className = "left-4 top-0 sm:left-6",
}: InspectFrameProps) {
  return (
    <span aria-hidden="true" className={`inspect-label ${className}`}>
      <span className="inspect-label-design">
        <span className="inspect-label-glyph">◇</span>
        <span>{name}</span>
        {spec ? <span className="inspect-label-meta">{spec}</span> : null}
      </span>
      <span className="inspect-label-dev">
        <span className="inspect-label-glyph">&lt;/&gt;</span>
        <code>{dev ?? `<section id="${name.toLowerCase()}">`}</code>
      </span>
    </span>
  );
}
