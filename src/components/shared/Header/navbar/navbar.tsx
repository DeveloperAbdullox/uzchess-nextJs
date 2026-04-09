"use client"

import {usePathname} from "next/navigation";
import {NavItem} from "@/src/components/shared/Header/navbar/navItem";

const navbar = [
    {title: "Asosiy", url: "/"},
    {title: "Yangiliklar", url: "/news"},
    {title: "Kurslar", url: "/courses"},
    {title: "Kutubxona", url: "/library"},
    {title: "Bog'lanish", url: "/contact-us"}
]

export const Navbar = () => {
    const pathname = usePathname()
    return (
        <nav>
            <ul className="flex flex-row gap-8 text-white">
                {navbar.map((item) => {
                    const isActive = pathname === item.url
                    return <NavItem key={item.url} isActive={isActive} {...item} />
                })}
            </ul>
        </nav>
    )
}