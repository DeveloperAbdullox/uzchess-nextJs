import {News} from "@/src/types/News";

export default async function getAllNews (): Promise<News[]> {
    const res = await fetch('http://localhost:5000/public/news', {
        cache:"force-cache",
        next: {revalidate: 60}
    })

    return res.json()
}