import { getPost } from "@/service/post";
import PageComponent from "./pageComponent";

export default async function PageNation({ str }: { str: string }) {
  const page = await getPost(str);

  const [beforePage, afterPage] = page;

  return (
    <div className="flex flex-col max-w-3xl w-full  justify-center items-center gap-5 mt-5 cursor-pointer sm:flex sm:flex-row overflow-hidden">
        <PageComponent beforePage={beforePage} afterPage={afterPage}/>
    </div>
  );
}
