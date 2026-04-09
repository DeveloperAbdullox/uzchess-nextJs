"use client"

import {Actions} from "@/src/components/shared/Header/rightSide/actions";
import {Divider} from "@/src/components/shared/Header/divider";
import {Button} from "@/src/components/shared/Header/rightSide/button";

export const RightSide = () => {
    return (
        <section className="flex gap-5 items-center ml-5">
            <Actions/>
            <Divider/>
            <Button label="Kirish" icon="/log-in.svg" onClick={() => {}}/>
        </section>
    )
}