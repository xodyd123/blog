import path from "path";
import { readdir } from "fs/promises";
import { Post } from "../types/mdx";

export async function getPosts(): Promise<Post[]> {
  const postPath = path.join(process.cwd(), "src", "app", "markdown");
  
  
  const slugs = (await readdir(postPath, { withFileTypes: true }))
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

  return posts.sort((item1 , item2) => +new Date(item2.metadata.date) - +new Date(item1.metadata.date)) ;
}
