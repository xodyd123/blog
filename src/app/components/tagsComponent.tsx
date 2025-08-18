import path from "path";
import { readdir } from "fs/promises";
import Link from "next/link";
import Footer from "./footer";

interface Post {
  title: string;
  date: string;
  category: string;
}

export async function getPosts(str:string): Promise<Map<string, Post[]>> {
  const categoryMap = new Map<string, Post[]>();
  const postPath = path.join(process.cwd(), "src", "app", "markdown");
  const slugs = (await readdir(postPath, { withFileTypes: true }))
    .filter((dirent) => dirent.isFile() && dirent.name.endsWith(".mdx") && dirent.name.startsWith(str))
    .map((dirent) => path.parse(dirent.name).name);

  const result: Post[] = await Promise.all(
    slugs.map(async (slug) => {
      const mod = await import(`@/app/markdown/${slug}.mdx`);
      return {
        title: mod.metadata.title,
        date: mod.metadata.date,
        category: mod.metadata?.category,
      };
    })
  );

  result.forEach((item) => {
    if (!categoryMap.has(item.category)) {
      const arr = [];
      arr.push(item);
      categoryMap.set(item.category, arr);
    } else {
      const findArr: Post[] = categoryMap.get(item.category) as Post[];
      findArr.push(item);
      categoryMap.set(item.category, findArr);
    }
  });

  return categoryMap;
}

export default async function TagsComponent() {
  const result: Map<string, Post[]> = await getPosts("");
  const keys = result.keys();
  const arr = [...keys];

  return (
    <>
      <div className="max-w-3xl mx-auto w-full px-4 py-8">

        <div className="mb-8">
          <div className="text-lg font-bold text-blue-400 mb-3">카테고리</div>
          <div className="flex flex-wrap gap-3">
            {arr.map((key, index) => (
              <Link 
                href= {`#${key}`}
                key={index}
               className="inline-flex items-center px-3 py-1 rounded-full border border-transparent text-gray-400 text-sm font-medium shadow-sm hover:border-sky-300"
              >
                 <span className="hover:text-sky-400 transition">{key}</span>
                <sup className="ml-1 text-xs relative -top-1 text-blue-400 font-light">{`(${result.get(key)?.length})`}</sup>
              </Link>
            ))}
          </div>
        </div>

   
        <div className="flex flex-col gap-8">
          {arr.map((key, index) => (
            <div key={index}>
              <div id={`${key}`} className="flex items-center gap-2 mb-3">               
                 <span className="text-lg font-bold  text-blue-400">{key}</span>
                <span className="text-sm text-blue-400">{`(${result.get(key)?.length})`}</span>
              </div>
              <div className="grid gap-4">
                {result.get(key)?.map((item, idx) => (
                  <Link
                    key={idx}
                    href={`/posts/${item.title}`}
                    className="block bg-slate-800 rounded-lg shadow hover:bg-slate-700 transition p-4 border border-slate-700 hover:border-sky-400 active:scale-95"
                  >
                    <div className="text-base font-semibold text-gray-800 dark:text-gray-200 hover:text-sky-400 transition">
                      {item.title}
                    </div>
                    <div className="text-xs text-gray-400 mt-1">{item.date}</div>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </>
  );
}
