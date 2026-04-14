import Image from "next/image";
import Link from "next/link";
import {SocialLink} from "@/src/components/shared/Footer/socialLink";

export const FooterItem = () => {
    return (
        <div className=" flex flex-col items-center pt-8">
            <Image src="/logo.svg" alt="logo icon" width={104} height={4}/>
            <section className="flex gap-6 mt-3">
                <Link href="/about-us">Biz haqimizda</Link>
                <Link href="/about-us">Cookie fayllari siyosati</Link>
                <Link href="/about-us">Foydalanish qoidalari</Link>
                <Link href="/about-us">Cookie fayllari siyosati</Link>
            </section>
            <section className="flex gap-3 mt-5">
                <SocialLink icon={"/instagram.svg"} url={"url"}/>
                <SocialLink icon={"/telegram.svg"} url={"url"}/>
                <SocialLink icon={"/youtube.svg"} url={"url"}/>
                <SocialLink icon={"/twitter.svg"} url={"url"}/>
                <SocialLink icon={"/facebook 01.svg"} url={"url"}/>
            </section>
        </div>
    )
}