export type ProGuide = {
 slug:string
 title:string
 description:string
 eyebrow:string
 lead:string
 sections:{heading:string;paragraphs:[string,string]}[]
 table:{title:string;intro:string;columns:[string,string,string];rows:[string,string,string][]}
 productSlugs:string[]
 sources:{label:string;href:string}[]
 nextSteps:string[]
}
