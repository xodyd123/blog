import { Post } from "@/types/mdx";
import Link from "next/link";
export default function PostListComponent({ postList }: { postList: Post[] }) {
  return (
    <>
      {postList.map((item, index) => (
        <Link key={index} href={`/posts/${item.metadata.title}`}>
          <article className="flex flex-col gap-2 ml-5 mr-4  transform transition-transform duration-200 ease-out hover:scale-[1.03] active:scale-95 border border-transparent hover:border-sky-400 hover:text-sky-400 hover:shadow-xl rounded-2xl p-4">
            <div className="flex flex-col gap-1 mr-4 ">
              <h1 className="text-2xl font-semibold">{item.metadata.title}</h1>
              <p className="text-base text-gray-600 font-semibold">
                {item.metadata.subTitle}
              </p>
              <span className="text-sm text-gray-400">
                {item.metadata.date}
              </span>
              <div className="flex flex-wrap gap-2.5">
                {item.metadata.tags.map((tag: string, idx: number) => (
                  <span
                    key={idx}
                    className="text-xs bg-gray-100 text-gray-700 px-2 py-0.5 rounded"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </article>
        </Link>
      ))}
    </>
  );
}
