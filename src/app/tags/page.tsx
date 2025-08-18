import TasgsComponent from "../components/tagsComponent";
import MainPost from "../components/postsMain";
import {Page} from "../../types/type"
import Header from "../components/header";
export default function TasgsPage() {

 
    return(
        <>
        <Header num={Page.TAGS}/>
          <MainPost  num = {Page.TAGS}>
            <TasgsComponent/>

          </MainPost>
     
        </>
    )
}
