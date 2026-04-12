import NewsItem from "@/src/components/news/NewsItem";
import getAllNews from "@/src/lib/api/news";

export default async function NewsPage() {

    const data = await getAllNews()

    return (
        <div className="flex flex-col  w-[30px] h-[20px]">
            <h1>News Page</h1>
            {data.map((item) => <NewsItem key={item.id} news={item}/>)}
        </div>
    )
}