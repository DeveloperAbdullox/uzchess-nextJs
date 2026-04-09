import Link from "next/link";

export const NavItem = ({title, url, isActive}: any) => {
    return (
        <li className="relative py-2">
            <Link href={url}>
                {title}
                {isActive && <div className="absolute left-0 w-full h-0.5 bg-(--blue]"></div>}
            </Link>
        </li>
    )
}