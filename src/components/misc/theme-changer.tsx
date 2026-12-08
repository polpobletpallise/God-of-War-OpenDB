'use client'

import { useEffect, useState } from "react"
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "../ui/select"
import { useTheme } from "next-themes"
import { Flame, LucideIcon, Moon, QuestionMark, Snowflake, Sun } from "lucide-react"

const themes = [
    { id: "light", icon: Sun },
    { id: "dark", icon: Moon },
    { id: "greek", icon: Flame },
    { id: "norse", icon: Snowflake },
];

export const ThemeChanger = () => {
    const [mounted, setMounted] = useState(false)
    const { theme, setTheme } = useTheme()

    const [Icon, setIcon] = useState<LucideIcon>(QuestionMark)

    useEffect(() => {
        const icon = themes.find(t => t.id == theme)!.icon
        setIcon(icon)
    }, [theme])

    // useEffect only runs on the client, so now we can safely show the UI
    useEffect(() => {
        setMounted(true)
    }, [])

    if (!mounted) {
        return null
    }

    return (
        <Select onValueChange={(val) => setTheme(val as string)}>
            <SelectTrigger>
                <Icon />
                <p className="capitalize">{theme}</p>
            </SelectTrigger>
            <SelectContent className={'relative z-999'}>
                <SelectGroup>
                    <SelectLabel>Theme</SelectLabel>
                    {themes.map(op => (
                        <SelectItem key={op.id} value={op.id} className={'capitalize'}><op.icon /> {op.id}</SelectItem>
                    ))}
                </SelectGroup>
            </SelectContent>
        </Select>
    )
}
