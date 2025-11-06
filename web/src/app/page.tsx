"use client";

import { useMemo, useState } from "react";
import { danceStyles, days, lessons, type DanceStyle, type DayKey } from "@/data/schedule";

export default function Home() {
  const [activeStyles, setActiveStyles] = useState<Set<DanceStyle>>(
    () => new Set(danceStyles.map((style) => style.id)),
  );
  const [activeDays, setActiveDays] = useState<Set<DayKey>>(
    () => new Set(days.map((day) => day.id)),
  );

  const toggleStyle = (style: DanceStyle) => {
    setActiveStyles((prev) => {
      const next = new Set(prev);
      if (next.has(style)) {
        next.delete(style);
      } else {
        next.add(style);
      }
      return next;
    });
  };

  const toggleDay = (day: DayKey) => {
    setActiveDays((prev) => {
      const next = new Set(prev);
      if (next.has(day)) {
        next.delete(day);
      } else {
        next.add(day);
      }
      return next;
    });
  };

  const filteredLessonsByDay = useMemo(() => {
    const data = new Map<DayKey, typeof lessons>();
    lessons.forEach((lesson) => {
      if (!activeStyles.has(lesson.style) || !activeDays.has(lesson.day)) {
        return;
      }
      if (!data.has(lesson.day)) {
        data.set(lesson.day, []);
      }
      data.get(lesson.day)!.push(lesson);
    });
    return data;
  }, [activeStyles, activeDays]);

  const noResults = useMemo(() => filteredLessonsByDay.size === 0, [filteredLessonsByDay]);

  return (
    <div className="min-h-screen pb-20 text-white">
      <header className="relative isolate overflow-hidden bg-transparent py-16">
        <div className="absolute inset-0 -z-10 opacity-90">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(116,42,53,0.55),transparent_60%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(216,156,60,0.35),transparent_65%)]" />
        </div>
        <div className="mx-auto flex max-w-6xl flex-col gap-10 px-6 md:flex-row md:items-center">
          <div className="flex-1 space-y-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#d89c3c]/40 bg-[#161821]/70 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-[#f5f1e6]/80">
              The Latin Dance Studio
            </span>
            <h1 className="text-4xl font-bold leading-tight text-[#fdf9f2] md:text-5xl">
              Lesrooster Salsa, Bachata &amp; Kizomba
            </h1>
            <p className="max-w-2xl text-base text-[#f5f1e6]/80 md:text-lg">
              Ontdek jouw perfecte dansavond. Filter op dansstijl en dag om direct te zien welke
              lessen bij jouw niveau en vibe passen. Iedere les is samengesteld door ons team van
              gepassioneerde docenten in de huiselijke sfeer van onze studio in Eindhoven.
            </p>
          </div>
          <div className="flex-1 rounded-3xl border border-[#d89c3c]/25 bg-[#161821]/80 p-6 shadow-[0_30px_80px_rgba(0,0,0,0.45)] backdrop-blur">
            <p className="text-sm uppercase tracking-[0.25em] text-[#d89c3c]">
              Deze week highlight
            </p>
            <h2 className="mt-3 text-2xl font-bold text-[#fdf9f2]">
              Bachata Sensual Pro – dinsdag 20:30
            </h2>
            <p className="mt-3 text-sm text-[#f5f1e6]/75">
              Laat je meenemen in de nieuwste combinaties, dips en waves door Eveline &amp; Miguel.
              Perfect voor dansers die hun musicality willen verdiepen.
            </p>
            <div className="mt-6 flex items-center gap-4 text-sm font-semibold">
              <span className="rounded-full bg-[#d89c3c] px-4 py-2 text-[#161821]">
                Reserveer je plek
              </span>
              <span className="text-[#f5f1e6]/70">Studio B · Eindhoven Centrum</span>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto mt-6 flex max-w-6xl flex-col gap-10 px-6">
        <section className="rounded-3xl border border-[#d89c3c]/20 bg-[#161821]/70 p-8 shadow-[0_20px_60px_rgba(0,0,0,0.4)] backdrop-blur">
          <h2 className="text-xl font-bold text-[#fdf9f2]">Filter je avond uit</h2>
          <p className="mt-2 text-sm text-[#f5f1e6]/70">
            Combineer stijlen en dagen om precies te zien welke lessen bij jouw agenda passen.
            Alle toggles zijn optioneel — speel met de filters tot je de perfecte match vindt.
          </p>
          <div className="mt-8 flex flex-col gap-8 lg:flex-row">
            <div className="flex-1 space-y-4">
              <h3 className="text-sm font-semibold uppercase tracking-[0.28em] text-[#d89c3c]">
                Dansstijlen
              </h3>
              <div className="flex flex-wrap gap-3">
                {danceStyles.map((style) => {
                  const isActive = activeStyles.has(style.id);
                  return (
                    <button
                      key={style.id}
                      type="button"
                      onClick={() => toggleStyle(style.id)}
                      aria-pressed={isActive}
                      className={`group rounded-full border px-5 py-2 text-sm font-semibold uppercase tracking-wide transition-all ${
                        isActive
                          ? "border-transparent bg-[#d89c3c] text-[#161821] shadow-[0_15px_35px_rgba(216,156,60,0.35)]"
                          : "border-[#d89c3c]/40 bg-transparent text-[#f5f1e6]/75 hover:border-[#d89c3c] hover:text-[#fdf9f2]"
                      }`}
                    >
                      {style.label}
                    </button>
                  );
                })}
              </div>
              <div className="rounded-2xl border border-[#d89c3c]/15 bg-[#1b1e2a]/70 p-4 text-sm text-[#f5f1e6]/75">
                {danceStyles.map((style) => (
                  <p key={`blurb-${style.id}`} className="mt-2 first:mt-0">
                    <span className="font-semibold text-[#d89c3c]">{style.label} · </span>
                    {style.blurb}
                  </p>
                ))}
              </div>
            </div>

            <div className="flex-1 space-y-4">
              <h3 className="text-sm font-semibold uppercase tracking-[0.28em] text-[#d89c3c]">
                Dagen
              </h3>
              <div className="flex flex-wrap gap-3">
                {days.map((day) => {
                  const isActive = activeDays.has(day.id);
                  return (
                    <button
                      key={day.id}
                      type="button"
                      onClick={() => toggleDay(day.id)}
                      aria-pressed={isActive}
                      className={`rounded-full border px-5 py-2 text-sm font-semibold uppercase tracking-wide transition-all ${
                        isActive
                          ? "border-transparent bg-[#742a35] text-[#fdf9f2] shadow-[0_15px_35px_rgba(116,42,53,0.35)]"
                          : "border-[#742a35]/50 bg-transparent text-[#f5f1e6]/75 hover:border-[#742a35] hover:text-[#fdf9f2]"
                      }`}
                    >
                      {day.label}
                    </button>
                  );
                })}
              </div>
              <div className="rounded-2xl border border-[#742a35]/25 bg-[#1c1d26]/70 p-4 text-sm text-[#f5f1e6]/70">
                <p>
                  Tip: Combineer meerdere dagen om je week te plannen of klik alles uit behalve jouw
                  favoriete avond voor een gefocuste weergave.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-8">
          {noResults ? (
            <div className="rounded-3xl border border-dashed border-[#d89c3c]/40 bg-[#161821]/70 p-16 text-center shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur">
              <p className="text-lg font-semibold text-[#fdf9f2]">
                Geen lessen gevonden met deze combinatie.
              </p>
              <p className="mt-2 text-sm text-[#f5f1e6]/70">
                Zet minimaal één dansstijl en één dag aan om weer beschikbaarheid te zien.
              </p>
            </div>
          ) : (
            days
              .filter((day) => filteredLessonsByDay.has(day.id))
              .map((day) => {
                const lessonsForDay = filteredLessonsByDay.get(day.id)!;
                return (
                  <article
                    key={`day-${day.id}`}
                    className="rounded-3xl border border-[#d89c3c]/15 bg-[#161821]/80 p-8 shadow-[0_20px_60px_rgba(0,0,0,0.4)] backdrop-blur"
                  >
                    <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <h2 className="text-2xl font-bold text-[#fdf9f2]">{day.label}</h2>
                        <p className="text-sm text-[#f5f1e6]/70">
                          {lessonsForDay.length}{" "}
                          {lessonsForDay.length === 1 ? "les" : "lessen"} geselecteerd
                        </p>
                      </div>
                      <div className="rounded-full bg-[#d89c3c]/15 px-5 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-[#d89c3c]">
                        Studio geopend 17:30 – 22:30
                      </div>
                    </header>

                    <div className="mt-8 grid gap-6 md:grid-cols-2">
                      {lessonsForDay.map((lesson) => (
                        <div
                          key={lesson.id}
                          className="relative overflow-hidden rounded-2xl border border-[#d89c3c]/15 bg-[#1b1e2a]/80 p-6 transition-transform duration-300 hover:-translate-y-1 hover:border-[#d89c3c]/40 hover:shadow-[0_20px_45px_rgba(0,0,0,0.45)]"
                        >
                          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(216,156,60,0.18),transparent_70%)] opacity-80" />
                          <div className="relative z-10 space-y-3">
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-semibold uppercase tracking-[0.25em] text-[#d89c3c]">
                                {lesson.style === "salsa"
                                  ? "Salsa"
                                  : lesson.style === "bachata"
                                    ? "Bachata"
                                    : "Kizomba"}
                              </span>
                              <span className="rounded-full bg-[#d89c3c]/15 px-3 py-1 text-xs font-semibold text-[#fdf9f2]">
                                {lesson.level}
                              </span>
                            </div>
                            <h3 className="text-xl font-bold text-[#fdf9f2]">{lesson.title}</h3>
                            <p className="text-sm text-[#f5f1e6]/75">{lesson.description}</p>
                            <dl className="mt-4 grid grid-cols-2 gap-3 text-sm text-[#fdf9f2]/80">
                              <div>
                                <dt className="text-xs uppercase tracking-[0.25em] text-[#f5f1e6]/50">
                                  Tijd
                                </dt>
                                <dd className="mt-1 font-semibold">{lesson.time}</dd>
                              </div>
                              <div>
                                <dt className="text-xs uppercase tracking-[0.25em] text-[#f5f1e6]/50">
                                  Studio
                                </dt>
                                <dd className="mt-1 font-semibold">{lesson.studio}</dd>
                              </div>
                              <div className="col-span-2">
                                <dt className="text-xs uppercase tracking-[0.25em] text-[#f5f1e6]/50">
                                  Docenten
                                </dt>
                                <dd className="mt-1 font-semibold">{lesson.teachers}</dd>
                              </div>
                            </dl>
                          </div>
                        </div>
                      ))}
                    </div>
                  </article>
                );
              })
          )}
        </section>
      </main>
    </div>
  );
}
