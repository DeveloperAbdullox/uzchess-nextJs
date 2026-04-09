import Image from "next/image";

interface Props {
    label: string;
    icon: string;
    onClick?: () => void;
}

export const Button = ({label, icon, onClick}: Props) => {
    return (
        <button
            onClick={onClick}
            className="flex items-center justify-center rounded-lg gap-5 w-32 h-11 bg-(--blue)">
            <p className="shrink-0">{label}</p>
            <Image src={icon} alt={"icon"} width={24} height={24}/>
        </button>
    )
}