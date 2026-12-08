'use client'

import { useEffect, useState } from "react";
import { Separator } from "./ui/separator"

interface Contributor {
    login: string // name
    avatar_url: string // avatar url
    html_url: string // profile url
}

export default function Footer() {
    const [contributors, setContributors] = useState<Contributor[]>([])

    useEffect(() => {
        async function fetchContributors() {
            await fetch("https://api.github.com/repos/polpobletpallise/gow-db/contributors")
                .then(res => res.json())
                .then(data => {
                    setContributors(data)
                })
                .catch(err => console.error(err))
        }

        fetchContributors()
    }, [])

    return (
        <footer className="bg-card p-8 mt-auto flex flex-col gap-5">

            {/* DEFAULT */}
            <section className="flex justify-evenly gap-3 w-full">
                <div className="w-1/4">
                    <p className="font-semibold mb-2">Title</p>
                    <a href="/#">Link</a>
                </div>
                <Separator orientation="vertical" />
                <div className="w-1/4">
                    <p className="font-semibold mb-2">Title</p>
                    <a href="/#">Link</a>
                </div>
                <Separator orientation="vertical" />
                <div className="w-1/4">
                    <p className="font-semibold mb-2">Title</p>
                    <a href="/#">Link</a>
                </div>
            </section>

            <div className="text-center">
                <p className="text-sm text-muted-foreground">2026 @ Community Database</p>
            </div>

            {/* CONTRIBUTORS */}
            <section className="border rounded-lg bg-background/30 p-4 flex flex-col gap-3">
                <p className="text-center font-semibold">Contributors</p>
                <div className="flex gap-2 flex-wrap items-center justify-center">
                    {contributors.map((c, i) => (
                        <a
                            key={i}
                            href={c.html_url}
                            aria-label={c.login}
                            target="_blank"
                            rel="no-follow no-opener"
                            className="w-9 aspect-square rounded border overflow-hidden"
                        >
                            <img src={c.avatar_url} />
                        </a>
                    ))}
                </div>
            </section>
        </footer>
    )
}