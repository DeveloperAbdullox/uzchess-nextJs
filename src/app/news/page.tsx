import NewsItem from "@/src/components/news/NewsItem";
import getAllNews from "@/src/lib/api/news";

export default async function NewsPage() {

    const data = await getAllNews()

    return (
        <div className="flex flex-col bg-[#202020] w-[30] h-[20]">
            <h1>News Page</h1>
            {data.map((item) => <NewsItem key={item.id} news={item}/>)}
        </div>
    )
}