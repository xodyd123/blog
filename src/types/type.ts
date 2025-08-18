export enum  Page {
    POST , TAGS , PROJECTS , 
}

export interface CurrentPage {
    title: string;
    type: Page;
    href: string;
  }