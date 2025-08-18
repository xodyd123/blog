import { Metadata } from "next";

import MainPost from "./components/postsMain";
import MainSection from "./components/postsSection";
import { Page } from "../types/type";
import Header from "./components/header";
import Footer from "./components/footer";


export const metadata: Metadata = {
  title: "개발일지",
  description: "개발자로 살아남기",
  openGraph: {
    title: "개발일지",
    description: "개발자로 살아남기",
  },
};

export default function Home() {
  return (
    <>
      <Header num={Page.POST} />
      <main className="">
        <div className="mx-auto max-w-[730px] min-h-[calc(100vh-57px)] mb-10 ">
          <div className="flex w-full flex-col gap-10 sm:mx-auto">
            
            <MainPost num={Page.POST}>
              <MainSection />
            </MainPost>
          </div>
        </div>
      
      </main>
      <Footer />

   
    </>
  );
}
