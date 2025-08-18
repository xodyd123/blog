 "use client"
import Giscus from "@giscus/react";

export default function MyApp() {
  return (
<div className="flex  max-w-3xl w-full my-10 p-4">
  <Giscus
    id="comments"
    repo="xodyd123/blog-comments-"
    repoId="R_kgDOPZBa5A"
    category="comments"
    categoryId="DIC_kwDOPZBa5M4Ct00N"
    mapping="pathname"
    reactionsEnabled="1"
    emitMetadata="0"
    inputPosition="top"
    theme="preferred_color_scheme"
    lang="en"
    loading="lazy"
  />
</div>
  );
}