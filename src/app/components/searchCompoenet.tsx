"use client"
import { useEffect,  useState } from "react";
import { useCounterStore } from "@/store/useStore";
import {Post} from "@/types/mdx" ; 
import PostsComponent from "./postsComponent";


export default function SearchCompoenet({postList} : {postList : Post[]}){

    const inputs = useCounterStore((state) => state.inputs); 

    const [search , setSearch] = useState<Post[]>(postList); 

    ;

    useEffect(() => {

        const newPostList : Post[] =  postList.filter((item) => item.metadata.title.toLowerCase().includes(inputs));

        
        setSearch(newPostList) ; 

      } , [inputs , postList])


    return (
        <>
        <PostsComponent postList={search}/> 
        </>
    )
}   