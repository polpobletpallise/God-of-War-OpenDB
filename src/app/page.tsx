'use client'

import Countdown from "@/components/misc/countdown";
import Carousel from "@/components/misc/carousel";
import { GAMES, Game } from "@/data/games";
import { useMemo } from "react";

export default function Home() {
  const games = useMemo(
    () => [...GAMES].sort((a, b) => b.release.localeCompare(a.release)),
    []
  )

  return (
    <div className="flex flex-col gap-10">
      {/* HERO */}
      <header>
        <Carousel games={games.slice(0, 4)} />
      </header>

      {/* GAMES */}
      <section className="flex flex-col gap-4 p-10">
        <h2 className="text-xl font-semibold tracking-tight">Games</h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
          {games.map((g: Game, i: number) => (
            <div
              key={i}
              className="group relative flex aspect-video flex-col justify-end gap-2 overflow-hidden rounded-xl border border-border/60 p-3 shadow shadow-accent transition hover:shadow-lg"
            >
              <img
                src={g.background}
                alt={g.name}
                className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-110"
              />

              {g.upcoming && (
                <Countdown
                  final_date={g.release}
                  className="relative w-fit rounded-md bg-background/30 p-3 text-sm backdrop-blur"
                />
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}