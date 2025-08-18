
///import { MDXComponents } from "mdx/types";
import PostMetaData from "@/types/metadata";
import PostHeaderComponent from "@/app/components/postHeader";
import Footer from "./footer";

export default  function PostComponent({ metadata} : {
    metadata : PostMetaData
}){

  


    return (
        <>
          <PostHeaderComponent value = {metadata}/>
          <section className="flex flex-col">
            <>
            {/* {MdxComponents} */}
            </>
          </section> 
          <Footer/>  
        </>
    )
}