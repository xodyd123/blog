import { Page } from "@/types/type";
import {CurrentPage} from "@/types/type"; 
import Link from "next/link";

export default function UserCurrntHeader({num} : {num : Page}){

    const result: [CurrentPage, CurrentPage, CurrentPage] = [
        { title: "블로그", type: Page.POST, href: "/" },
        { title: "태그", type: Page.TAGS, href: "/tags" },
        { title: "프로젝트", type: Page.PROJECTS, href: "/projects" },
      ];
    
      

    return (
        <>
        {result.map((item , index) => {
        const bol = item.type === num ; 
        const className = `custom-font  active:bg-gray-100 transition duration-200${bol ? " text-blue-400" : ""}`;
    
        return (
          <Link key={`Link-${index}`} href= {item.href} className="hidden custom-block hover:text-blue-400" >
          <span key={`span-${index}`} className={className}>{item.title}</span>
         </Link>
        )
    
      })}

        </>
    )
}