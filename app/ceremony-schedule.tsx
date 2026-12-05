"use client";

import { useEffect, useRef, useState } from "react";
import type { ScheduleEvent } from "../invitation";

type CeremonyScheduleProps = {
  events: ScheduleEvent[];
  title: string;
  pendingNote: string;
};

export default function CeremonySchedule({ events, title, pendingNote }: CeremonyScheduleProps) {
  const scheduleRef = useRef<HTMLOListElement>(null);
  const [activeEvent, setActiveEvent] = useState(0);

  useEffect(() => {
    const schedule = scheduleRef.current;
    if (!schedule || events.length < 2) return;

    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    let frame = 0;

    const update = () => {
      if (frame) return;

      frame = requestAnimationFrame(() => {
        frame = 0;
        schedule.toggleAttribute("data-sequenced", motion.matches);
        if (!motion.matches) return;

        const remaining = document.documentElement.scrollHeight - window.innerHeight - window.scrollY;
        // Make the final row reachable even when the schedule is close to the page end.
        const listBottomAtEnd = schedule.getBoundingClientRect().bottom - remaining;
        const readingLine = Math.max(window.innerHeight * 0.46, listBottomAtEnd - 1);
        const next = Array.from(schedule.children).findIndex(
          (row) => row.getBoundingClientRect().bottom > readingLine,
        );
        setActiveEvent(next < 0 ? events.length - 1 : next);
      });
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    motion.addEventListener("change", update);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      motion.removeEventListener("change", update);
      schedule.removeAttribute("data-sequenced");
    };
  }, [events.length]);

  if (events.length === 0) return null;

  return (
    <section className="schedule" aria-labelledby="schedule-heading">
      <span className="geometric-star" aria-hidden="true" />
      <h2 id="schedule-heading" className="section-heading">{title}</h2>
      <ol className="schedule-list" role="list" ref={scheduleRef}>
        {events.map((event, index) => (
          <li className="schedule-event" key={`${event.label}-${index}`} data-active={index === activeEvent}>
            <span className="schedule-marker" aria-hidden="true" />
            <span className="schedule-event-label">{event.label}</span>
            {event.time && <span className="schedule-event-time">{event.time}</span>}
          </li>
        ))}
      </ol>
      {events.some((event) => !event.time) && <p className="details-note">{pendingNote}</p>}
    </section>
  );
}
