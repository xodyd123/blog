import Link from "next/link";
import { FaGithub } from "react-icons/fa";
import HeaderComponent from "./headerComponent";
import UserCurrntHeader from "./userCurrentHeader";
import { Page } from "@/types/type";

export default function Header({ num }: { num: Page }) {

  
  return (
    <header className=" flex h-15 ml-4 mr-4 items-center justify-items-start max-w-[1280px]: xl:mx-80">
      <div className="flex flex-1/4">
        <Link href={"/"}>
          <span className="custom-font text-blue-400 active:bg-gray-100 transition duration-200">
            TaeYong
          </span>
        </Link>
      </div>

      <div className="flex items-center gap-9 custom-font  ">
        <UserCurrntHeader num={num}/>
        <Link
          href={"https://github.com/xodyd123"}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden custom-block flex-none xl:block"
        >
          <FaGithub className=" hover:fill-blue-400" size={20} />
        </Link>
        <HeaderComponent />
      </div>
    </header>
  );
}
