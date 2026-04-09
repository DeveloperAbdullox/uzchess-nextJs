import {LeftSide} from "@/src/components/shared/Header/leftSide/leftSide";
import {Navbar} from "@/src/components/shared/Header/navbar/navbar";
import {RightSide} from "@/src/components/shared/Header/rightSide/rightSide";

export default function Header() {
    return (
        <div className="px-5 w-full">
        <header className="flex items-center justify-between
            w-auto h-22
            mx-5 mt-5
            bg-(--dark) border border-(--stroke)
            rounded-2xl px-5">
                <LeftSide/>
                <Navbar/>
                <RightSide/>
        </header>
        </div>
    )
}