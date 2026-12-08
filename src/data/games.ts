enum Platforms {
    PS2,
    Mobile,
    PSP,
    PS3,
    PS_Vita,
    PS4,
    PS5,
    PC
}

export interface Game {
    name: string
    upcoming?: boolean
    release: string // YYYY-MM-DD
    mythology: "greek" | "norse"
    background: string
    platforms: Platforms[],
    description?: string
}

export const GAMES: Game[] = [
    {
        name: "God of War Laufey",
        upcoming: true,
        release: "2027-05-20",
        mythology: "norse",
        background: "https://image.api.playstation.com/vulcan/ap/rnd/202609/1800/7454842dd52463181d493ffe0c029c3e6f54c233606d0119.jpg",
        platforms: [Platforms.PS5],
        description: "God of War Laufey sheds light on Faye, a character whose story has long remained untold."
    },
    {
        name: "God of War Sons of Sparta",
        release: "2026-02-12",
        mythology: "greek",
        background: "https://image.api.playstation.com/vulcan/ap/rnd/202602/0618/f3c34cc57a06b92202855c34861533798fdccd7f882b7469.jpg",
        platforms: [Platforms.PS5, Platforms.PS4],
        description: "Every legend has a beginning – before he was a God, before he was a afther, Kartos was a young Spartan."
    },
    {
        name: "God of War Ragnarök",
        release: "2022-09-09",
        mythology: "norse",
        background: "https://image.api.playstation.com/vulcan/ap/rnd/202503/2016/9c66234099a4c6dc39a12c4101746f7dc9d87babbca5efe4.jpg",
        platforms: [Platforms.PS4, Platforms.PS5, Platforms.PC],
        description: "Kratos and Atreus journey to each of the Nine Realms in search of answaers as they prepare for the prophesied battle that will end the world."
    },
    {
        name: "God of War",
        release: "2018-04-20",
        mythology: "norse",
        background: "https://image.api.playstation.com/vulcan/img/rnd/202010/2217/LsaRVLF2IU2L1FNtu9d3MKLq.jpg",
        platforms: [Platforms.PS4, Platforms.PC],
        description: "Kratos, together with his son Atreus, ventures into the brutal Norse wilds to fulfill a deeply personal quest."
    },
    {
        name: "God of War: Ascension",
        release: "2013-03-12",
        mythology: "greek",
        background: "https://2.bp.blogspot.com/-T736IJPaQ4k/T56zTn5c1XI/AAAAAAAAAYo/BudBJ3krHqE/s1600/god.jpg",
        platforms: [Platforms.PS3]
    },
    {
        name: "God of War: Ghost of Sparta",
        release: "2010-11-02",
        mythology: "greek",
        background: "https://i.ytimg.com/vi/V_5ms63vbLs/maxresdefault.jpg",
        platforms: [Platforms.PSP]
    },
    {
        name: "God of War III",
        release: "2010-03-16",
        mythology: "greek",
        background: "https://wallpaperaccess.com/full/137083.jpg",
        platforms: [Platforms.PS3, Platforms.PS4]
    },
    {
        name: "God of War: Chains of Olympus",
        release: "2008-03-04",
        mythology: "greek",
        background: "https://tse3.mm.bing.net/th/id/OIP.TAuPXkPxZt-OmavAD4RI7wHaEo?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
        platforms: [Platforms.PSP]
    },
    {
        name: "God of War II",
        release: "2007-03-03",
        mythology: "greek",
        background: "https://www.liveabout.com/thmb/9NY0vAE8LO_lH32bJ5_seel0IwM=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/GodofWar2-268c531a8246408ba674d18ebca1b636.jpg",
        platforms: [Platforms.PS2]
    },
    {
        name: "God of War",
        release: "2005-03-22",
        mythology: "greek",
        background: "https://assets.altarofgaming.com/wp-content/uploads/2022/01/god-of-war-ps2-cover-altar-of-gaming.jpg",
        platforms: [Platforms.PS2]
    },
]