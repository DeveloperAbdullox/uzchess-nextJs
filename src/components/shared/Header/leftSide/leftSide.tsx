import Image from "next/image";
import {Divider} from "@/src/components/shared/Header/divider";
import {LanguageSelector} from "@/src/components/shared/Header/leftSide/language";

export const LeftSide = () => {
    return (
        <section className="flex items-center gap-5 h-6">
            <Image src="/Frame 427318621 (1).svg"
                   alt="logo"
                   width={104}
                   height={20}
                className="mt-0 h-9.5 object-cover overflow-visible object-bottom"
            />
            <Divider/>
            <LanguageSelector/>
        </section>
    )
}