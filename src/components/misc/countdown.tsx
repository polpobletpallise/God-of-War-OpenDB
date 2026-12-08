'use client'

import { useEffect, useState } from "react"

function padStart(num: number) {
    return num.toString().padStart(2, '0')
}

// 'final_date' => 'YYYY-MM-DD'
export default function Countdown({ final_date, className }: { final_date: string, className?: string }) {
    const [d, setDays] = useState(0)
    const [h, setHours] = useState(0)
    const [m, setMinutes] = useState(0)
    const [s, setSeconds] = useState(0)

    useEffect(() => {
        const time = new Date(final_date).getTime()

        const update = () => {
            const now = Date.now();
            const difference = Math.max(0, time - now);

            setDays(Math.floor(difference / (1000 * 60 * 60 * 24)));
            setHours(Math.floor(difference / (1000 * 60 * 60) % 24));
            setMinutes(Math.floor((difference / (1000 * 60)) % 60));
            setSeconds(Math.floor((difference / 1000) % 60));
        };

        update();

        const interval = setInterval(update, 1000);

        return () => clearInterval(interval);
    }, [final_date])

    return (
        <div className={"flex items-center gap-1 " + className}>
            {d > 0 && <p>{d} d</p>}
            <p>{padStart(h)} h</p>
            <p>{padStart(m)} m</p>
            <p>{padStart(s)} s</p>
        </div >
    )
}