'use client'

import Countdown from "@/components/misc/countdown";
import { Button } from "@/components/ui/button";
import { Game } from "@/data/games";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useState } from "react";
import { TooltipProvider, TooltipContent, TooltipTrigger, Tooltip } from "../ui/tooltip";

// Made by AI
export default function Carousel({ games, autoplayMs = 6000, className = "" }: {
    games: Game[]
    autoplayMs?: number
    className?: string
}) {
    const [index, setIndex] = useState(0)
    const [paused, setPaused] = useState(false)
    const [reduced, setReduced] = useState(false)

    const count = games.length

    const go = useCallback(
        (i: number) => setIndex(((i % count) + count) % count),
        [count]
    )

    return (
        <div
            role="region"
            aria-roledescription="carousel"
            aria-label="Featured games"
            tabIndex={0}
            className={`relative isolate overflow-hidden bg-muted aspect-4/5 sm:aspect-video lg:aspect-21/9 ${className}`}
            onPointerEnter={() => setPaused(true)}
            onPointerLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
            onKeyDown={(e) => {
                if (e.key === "ArrowRight") go(index + 1)
                if (e.key === "ArrowLeft") go(index - 1)
            }}
        >
            <style>{`@keyframes hero-progress { from { width: 0 } to { width: 100% } }`}</style>

            {/* Slides */}
            {games.map((g, i) => {
                const active = i === index
                return (
                    <div
                        key={g.name + i}
                        aria-hidden={!active}
                        aria-roledescription="slide"
                        aria-label={`${i + 1} de ${count}`}
                        className={`absolute inset-0 transition-opacity duration-700 motion-reduce:transition-none ${active ? "opacity-100 z-10" : "opacity-0 pointer-events-none"
                            }`}
                    >
                        <div className="absolute inset-0 will-change-transform transition-transform duration-300 ease-out">
                            <img
                                src={g.background}
                                alt=""
                                draggable={false}
                                className="h-full w-full object-cover"
                            />
                        </div>

                        {/* Gradients */}
                        <div className="absolute inset-0 bg-linear-to-t from-background via-background/50 to-transparent" />
                        <div className="absolute inset-0 bg-linear-to-r from-background/80 via-background/20 to-transparent" />

                        <div className="absolute inset-0 flex items-end p-5 pb-20 sm:p-10 sm:pb-24 will-change-transform transition-transform duration-300 ease-out">
                            <div
                                className={`flex max-w-xl flex-col gap-3 transition-all duration-700 motion-reduce:transition-none ${active ? "translate-y-0 opacity-100 delay-300" : "translate-y-4 opacity-0"
                                    }`}
                            >
                                {g.upcoming && (
                                    <Countdown
                                        final_date={g.release}
                                        className="mt-1 w-fit rounded-md bg-background/30 p-3 text-sm backdrop-blur"
                                    />
                                )}

                                <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
                                    {g.name}
                                </h2>

                                {g.description && (
                                    <p className="line-clamp-3 text-sm leading-relaxed text-foreground/80 sm:text-base">
                                        {g.description}
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>
                )
            })}

            {/* Controller */}
            <div className="absolute inset-x-5 bottom-4 z-20 flex items-center justify-between gap-6 sm:inset-x-10 sm:bottom-6">
                <div className="flex w-44 gap-2 sm:w-72">
                    <TooltipProvider>
                        {games.map((g, i) => (
                            <Tooltip key={i}>
                                <TooltipTrigger
                                    type="button"
                                    onClick={() => go(i)}
                                    aria-label={`Go to ${g.name}`}
                                    aria-current={i === index}
                                    className="group flex h-6 flex-1 items-center"
                                >
                                    <span className="relative h-1 w-full overflow-hidden rounded-full bg-foreground/20 transition-all group-hover:h-1.5">
                                        <span
                                            key={i === index ? `active-${index}` : `idle-${i}`}
                                            className="absolute inset-y-0 left-0 rounded-full bg-foreground"
                                            style={
                                                i < index || (i === index && reduced)
                                                    ? { width: "100%" }
                                                    : i === index
                                                        ? {
                                                            animation: `hero-progress ${autoplayMs}ms linear forwards`,
                                                            animationPlayState: paused ? "paused" : "running",
                                                        }
                                                        : { width: 0 }
                                            }
                                            onAnimationEnd={i === index ? () => go(index + 1) : undefined}
                                        />
                                        </span>
                                </TooltipTrigger>
                                <TooltipContent className={'relative h-24 aspect-video rounded-md p-0! overflow-hidden outline [&_.arrow]:hidden'}>
                                    <img src={games[i].background} className="absolute! inset-0!" />
                                </TooltipContent>
                            </Tooltip>
                        ))}
                    </TooltipProvider>
                </div>

                {/* Arrows */}
                <div className="flex gap-2">
                    <Button
                        variant="ghost"
                        size="icon"
                        aria-label="Previous"
                        onClick={() => go(index - 1)}
                        className="rounded-full border border-border/60 bg-background/40 backdrop-blur hover:bg-background/70"
                    >
                        <ChevronLeft className="h-5 w-5" />
                    </Button>
                    <Button
                        variant="ghost"
                        size="icon"
                        aria-label="Next"
                        onClick={() => go(index + 1)}
                        className="rounded-full border border-border/60 bg-background/40 backdrop-blur hover:bg-background/70"
                    >
                        <ChevronRight className="h-5 w-5" />
                    </Button>
                </div>
            </div>
        </div >
    )
}