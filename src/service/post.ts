import path from "path";
import { readdir } from "fs/promises";
import { Post } from "../types/mdx";


export async function getPost(str : string): Promise<string[]>  {
  const postPath = path.join(process.cwd(), "src", "app", "markdown");

  const slugs  = (await readdir(postPath, { withFileTypes: true }))
    .filter((dirent) => dirent.isFile() && dirent.name.endsWith(".mdx") )
    .map((dirent) => path.parse(dirent.name).name);

    const posts : Post[]  = await Promise.all(
      slugs.map(async (slug) => {
        const mod = await import(`@/app/markdown/${slug}.mdx`);
        return {
          slug,
          metadata: mod.metadata,
        };
      })
    );
  
    posts.sort((item1 , item2) => +new Date(item2.metadata.date) - +new Date(item1.metadata.date)) ;
 
  const findIndex = posts.findIndex((item) => item.metadata.title === str) ; 

 
  
  const beforePage = slugs[findIndex-1] ; 

  const afterPage = slugs[findIndex+1] ; 

  return [beforePage  , afterPage] ;
}
