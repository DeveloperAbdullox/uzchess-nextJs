import Image from "next/image";
import {News} from "@/src/types/News";
import {JSX} from "react";

interface Props {
    news: News
}

export default function NewsItem ({news}: Props) {
    return (
        <article className="flex w-81.5 h-62.75 rounded-lg br-(--dark) p-3">
            <Image src={news.image} alt={news.title} width={302} height={213} priority={true} />
            <p>{news.title}</p>
            <h3 className="text-gray-400">{news.content}</h3>
        </article>
    )
}