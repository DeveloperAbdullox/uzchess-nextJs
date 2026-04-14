import {LeftSide} from "@/src/components/shared/Header/leftSide/leftSide";
import {Navbar} from "@/src/components/shared/Header/navbar/navbar";
import {RightSide} from "@/src/components/shared/Header/rightSide/rightSide";

export default function Header() {
    return (
        <div className="w-full px-4 sm:px-6 lg:px-8 mt-5">
        <header className="flex items-center justify-between
                w-full h-22
                bg-(--dark) border border-(--stroke)
                rounded-2xl px-6 lg:px-10">
                <LeftSide/>
                <Navbar/>
                <RightSide/>
        </header>
        </div>
    )
}