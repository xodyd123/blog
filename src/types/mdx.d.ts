

declare module "*.mdx" {
    import { ReactNode } from "react";
  
    export const metadata: {
        title: string;
        date : string;
        subTitle : string ; 
        tags : string[] ; 
        category : string ;
      };
  
    const MDXComponent: () => ReactNode;
    export default MDXComponent;
  }
  export interface Post {
    metadata  ;
    slug : string ; 
  }