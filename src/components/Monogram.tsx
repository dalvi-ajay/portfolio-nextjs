type MonogramProps = {
  className?: string;
  /** Accessible label. Omit when the mark sits next to the visible name. */
  title?: string;
};

/**
 * The AD mark: a lime tile with a folded (D-shaped) corner and a geometric A.
 * Kept as inline SVG so it stays crisp at any size and matches src/app/icon.svg.
 */
export default function Monogram({ className = "h-7 w-7", title }: MonogramProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={`shrink-0 ${className}`}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      <rect width="64" height="64" rx="14" fill="#0b0d10" />
      <path d="M10 10h44v30L40 54H10z" fill="#c8f56a" />
      <path d="M40 54V42a2 2 0 0 1 2-2h12z" fill="#93c53b" />
      <path
        d="M20 45 30.5 19h3L44 45h-5.6l-1.9-4.9H25.6L23.6 45zM28.8 35.2h5.4L31.5 27.8z"
        fill="#0b0d10"
        fillRule="evenodd"
      />
    </svg>
  );
}
