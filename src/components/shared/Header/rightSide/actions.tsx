"use client"

import {Action} from "@/src/components/shared/Header/rightSide/action";

export const Actions = () => {
    return (
        <section className="flex gap-5 items-center">
            <Action icon="/search-outline 2 (2).svg" onClick={() => {}}/>
            <Action icon="/Component 1 (1).svg" onClick={() => {}}/>
            <Action icon="/notifications-outline 1 (2).svg" onClick={() => {}}/>
        </section>
    )
}