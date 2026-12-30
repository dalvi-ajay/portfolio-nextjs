"use client";

import { useEffect, useState } from "react";

type LocalTimeProps = {
  location: string;
  timeZone?: string;
  zoneLabel?: string;
};

/**
 * Live local clock rendered in the visitor's browser, so the server HTML never
 * goes stale. Shows only the location until it hydrates.
 */
export default function LocalTime({
  location,
  timeZone = "Asia/Kolkata",
  zoneLabel = "IST",
}: LocalTimeProps) {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
      timeZone,
    });

    const update = () => setTime(formatter.format(new Date()));
    const kickoff = window.setTimeout(update, 0);
    const timer = window.setInterval(update, 10_000);
    return () => {
      window.clearTimeout(kickoff);
      window.clearInterval(timer);
    };
  }, [timeZone]);

  return (
    <span className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-subtle">
      <span
        aria-hidden="true"
        className="animate-pulse-dot inline-block h-1.5 w-1.5 rounded-full bg-accent"
      />
      <span>
        {location}
        {time ? (
          <>
            {" "}
            · <span className="tabular-nums text-muted">{time}</span>{" "}
            {zoneLabel}
          </>
        ) : null}{" "}
        · <span className="text-muted">Available</span>
      </span>
    </span>
  );
}
