import Link from 'next/link';
import { siteUrl } from '@/data/site';

export type Crumb = { name: string; href: string };

export function SeoStructuredData({name,description,path,crumbs=[],faqs=[]}:{name:string;description:string;path:string;crumbs?:Crumb[];faqs?:[string,string][]}) {
  const pageUrl = new URL(path, siteUrl).toString();
  const graph:Record<string,unknown>[] = [
    { '@type': 'WebPage', '@id': `${pageUrl}#webpage`, url: pageUrl, name, description, inLanguage: 'en-IN', isPartOf: { '@id': `${siteUrl}/#website` } },
  ];
  if (crumbs.length > 1) graph.push({ '@type': 'BreadcrumbList', itemListElement: crumbs.map((crumb,index)=>({ '@type':'ListItem', position:index+1, name:crumb.name, item:new URL(crumb.href,siteUrl).toString() })) });
  if (faqs.length > 0) graph.push({ '@type':'FAQPage', '@id':`${pageUrl}#faq`, mainEntity:faqs.map(([question,answer])=>({ '@type':'Question', name:question, acceptedAnswer:{ '@type':'Answer', text:answer } })) });
  const data = {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
  const json = JSON.stringify(data).replace(/</g, '\\u003c');
  return <script type="application/ld+json" dangerouslySetInnerHTML={{__html:json}}/>;
}

export function Breadcrumbs({items}:{items:Crumb[]}) {
  return <nav className="breadcrumb" aria-label="Breadcrumb"><ol>{items.map((item,index)=>{
    const last=index===items.length-1;
    return <li key={item.href} aria-current={last?'page':undefined}>{last?<span>{item.name}</span>:<Link href={item.href}>{item.name}</Link>}</li>;
  })}</ol></nav>;
}
