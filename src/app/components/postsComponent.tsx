import { Post } from "@/types/mdx";

import InputCompoenent from "./inputComponent";
import NoSearchComponent from "./noSearchComponent";
import PostListComponent from "./postListComponet";

export default function PostsComponent({ postList }: { postList: Post[] }) {
  
  return (
    <>
      
      <InputCompoenent/> 
      {postList.length === 0 ?  <NoSearchComponent/>  :  <PostListComponent postList={postList}/>}
      
    </>
  );
}
