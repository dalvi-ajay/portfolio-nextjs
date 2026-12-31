import { ViewTransition, type ReactNode } from "react";

/**
 * Page-level transitions. Ordinary navigation cross-fades the page body while
 * the header, footer and grain layer snap instantly (see globals.css); links
 * tagged with `nav-forward` / `nav-back` slide in the matching direction.
 */
const TYPES = {
  "nav-forward": "nav-forward",
  "nav-back": "nav-back",
  default: "page-fade",
} as const;

export default function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter={TYPES} exit={TYPES} default="none">
      {children}
    </ViewTransition>
  );
}
