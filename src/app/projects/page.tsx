
import Header from "../components/header";

import MainPost from "../components/postsMain";
import ProjectsComponent from "../components/projectsComponent";
import { Page } from "@/types/type";
import Footer from "../components/footer";


export default function ProjectPage(){
    // const postList = await getPosts();  

    

    return(
        <>
        <Header num={Page.PROJECTS}/>
        <MainPost  num = {Page.PROJECTS}>
            <ProjectsComponent/>
           
        </MainPost>
        <Footer/> 
        
        {/* <Giscus
      id="comments"
      repo="giscus/giscus-component"
      repoId="MDEwOlJlcG9zaXRvcnkzOTEzMTMwMjA="
      category="Announcements"
      categoryId="DIC_kwDOF1L2fM4B-hVS"
      mapping="specific"
      term="Welcome to @giscus/react component!"
      reactionsEnabled="1"
      emitMetadata="0"
      inputPosition="top"
      theme="light"
      lang="en"
      loading="lazy"
    />
      */}
        </>
    )
}