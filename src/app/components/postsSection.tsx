import { getPosts } from "../../service/posts";
import SearchCompoenet from "./searchCompoenet";


export default async function MainSection( ) {
  const postList = await getPosts()

 

  return (
    <>
         <SearchCompoenet postList={postList}/> 
         {/* <PostsComponent postList={postList} /> */}
      
    </>
  );
}
