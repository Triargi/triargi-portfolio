"use client";

import { motion } from "framer-motion";
import { PageHeader } from "@/components/PageHeader";
import { calendarEvents, nextEvent } from "@/data/content";

export default function CalendarPage() {
  const sorted = [...calendarEvents].sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
  );

  return (
    <main>
      <PageHeader
        label="Schedule"
        title="Event"
        highlight="Calendar"
        description="Upcoming talks, workshops, conferences, and community events."
      />

      <section className="mx-auto max-w-7xl px-6 pb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl border border-accent/30 bg-accent/5 p-8"
        >
          <p className="text-xs uppercase tracking-[0.3em] text-accent">{nextEvent.label}</p>
          <h2 className="font-display mt-2 text-3xl font-bold">{nextEvent.name}</h2>
          <p className="mt-2 text-muted">
            {nextEvent.location} ·{" "}
            {new Date(nextEvent.date).toLocaleDateString("en-US", {
              weekday: "long",
              month: "long",
              day: "numeric",
              year: "numeric",
            })}
          </p>
        </motion.div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-32">
        <div className="divide-y divide-border rounded-2xl border border-border">
          {sorted.map((event, i) => (
            <motion.div
              key={event.title}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="flex flex-col gap-4 px-6 py-6 md:flex-row md:items-center md:justify-between"
            >
              <div className="flex items-center gap-6">
                <div className="text-center">
                  <p className="font-display text-3xl font-bold text-accent">
                    {new Date(event.date).getDate()}
                  </p>
                  <p className="text-xs uppercase text-muted">
                    {new Date(event.date).toLocaleDateString("en-US", { month: "short" })}
                  </p>
                </div>
                <div>
                  <p className="font-display text-lg font-bold">{event.title}</p>
                  <p className="text-sm text-muted">{event.location}</p>
                </div>
              </div>
              <span className="w-fit rounded-full border border-border px-4 py-1 text-xs uppercase tracking-wider text-muted">
                {event.type}
              </span>
            </motion.div>
          ))}
        </div>
      </section>
    </main>
  );
}
