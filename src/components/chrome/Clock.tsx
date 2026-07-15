import { useEffect, useState } from "react";

/*
  Live Faisalabad clock (CLAUDE.md §SITE STRUCTURE, Monolith-style). Time is read
  in Asia/Karachi so it is correct for any visitor regardless of their own zone.
  A one-second tick is functional data, not decorative motion, so it keeps running
  under prefers-reduced-motion.
*/

const fmt = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Karachi",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
});

const now = () => fmt.format(new Date());

export default function Clock() {
  const [time, setTime] = useState(now);

  useEffect(() => {
    const id = window.setInterval(() => setTime(now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    // Charcoal on the hero's light steel panel (this clock only renders there).
    <div className="flex flex-col items-start gap-1 text-charcoal-soft">
      <time className="tnum font-display text-2xl leading-none text-charcoal">
        {time}
      </time>
      <span className="text-xs uppercase tracking-[0.25em]">
        Faisalabad · PKT · UTC+5
      </span>
    </div>
  );
}
