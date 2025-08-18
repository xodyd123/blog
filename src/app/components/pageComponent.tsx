"use client";

import { useRouter } from "next/navigation"; //  App Router용

export default function PageComponent({
  beforePage,
  afterPage,
}: {
  beforePage: string;
  afterPage: string;
}) {
  const router = useRouter();

  const beforeRouter = () => {
    if (beforePage) {
      router.push(`/posts/${beforePage}`);
    }
  };

  const afterRouter = () => {
    if (afterPage) {
      router.push(`/posts/${afterPage}`);
    }
  };

  return (
    <>
      <div
        onClick={beforeRouter}
        className="flex flex-col w-[80%] px-5 py-4 gap-2 rounded-xl  bg-gray-200  "
      >
        <span className="before:content-['‹'] before:mr-2  text-sm">
          {" "}
          이전 포스트
        </span>
        <div className="text-xl font-medium">
          {beforePage || "이전 포스트가 없습니다."}{" "}
        </div>
      </div>

      <div
        onClick={afterRouter}
        className="flex flex-col items-end w-[80%] px-5 py-4 gap-2 rounded-xl overflow-hidden  
     
    
     light:!bg-amber-100
     dark:bg-[rgba(8,8,8,0.54)] 
    dark:text-[rgb(192,188,202)] 
    
    
    
    transition-all 
    duration-300"
      >
        <span className="after:content-['›'] after:ml-2 text-sm">
          다음 포스트
        </span>
        <div className="text-xl font-medium">
          {afterPage || "다음 포스트가 없습니다."}{" "}
        </div>
      </div>
    </>
  );
}
