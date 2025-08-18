import PostMetaData  from "@/types/metadata";


export default function PostHeaderComponent({
  value,
}: {
  value: PostMetaData;
}) {
  const { title, date }: { title: string; date: string } = value;

  return (
    <div className="flex flex-col w-full  border-b-1 pt-5 py-10 gap-1 ">
      <div className="text-3xl font-semibold">{title}</div>
      <div className="text-xs opacity-40">{date}</div>
    </div>
  );
}
