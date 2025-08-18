import Header from "@/app/components/header";
import PostHeaderComponent from "@/app/components/postHeader";
import MainPost from "@/app/components/postsMain";
import { Page } from "@/types/type";
import Footer from "@/app/components/footer";
import PageNation from "@/app/components/pageNation";
import MyApp from "@/app/components/commentCompoent";
export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const uri = decodeURIComponent(slug); // 디코딩

  const { default: MdxComponents, metadata } = await import(
    `@/app/markdown/${uri}.mdx`
  );

  return (
    <> 
    <Header num={Page.POST}/>
      <MainPost num={Page.POST}>
        <main className="flex flex-col justify-center items-center  ">
        <div className="flex flex-col  justify-center items-center  max-w-3xl  w-full  px-4  gap-10">
          <PostHeaderComponent value={metadata} />
          <section className="flex flex-col w-full ">
            <MdxComponents />
          </section>
        </div>
        <PageNation str={uri}/>
        <MyApp/>
        </main>
     

      </MainPost>
      <Footer/>
    </>
  );
}
