'use client';

import Script from 'next/script';
import { Suspense, useEffect, useRef, useState } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';

declare global {
  interface Window { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void }
}

function RoutePageView({id,ready}:{id:string;ready:boolean}) {
  const pathname=usePathname();
  const searchParams=useSearchParams();
  const firstView=useRef(true);
  const query=searchParams.toString();
  useEffect(()=>{
    if(!ready||!window.gtag) return;
    if(firstView.current){firstView.current=false;return;}
    window.gtag('event','page_view',{page_title:document.title,page_location:window.location.href,page_path:query?`${pathname}?${query}`:pathname});
  },[id,pathname,query,ready]);
  return null;
}

export function GoogleAnalytics() {
  const id=process.env.NEXT_PUBLIC_GA_ID;
  const [ready,setReady]=useState(false);
  if(!id||!/^G-[A-Z0-9]+$/.test(id)) return null;
  return <>
    <Script id="ga4-config" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];window.gtag=function(){window.dataLayer.push(arguments)};window.gtag('js',new Date());window.gtag('config','${id}');`}</Script>
    <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="afterInteractive" onReady={()=>setReady(true)}/>
    <Suspense fallback={null}><RoutePageView id={id} ready={ready}/></Suspense>
  </>;
}
