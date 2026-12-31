import {useEffect} from 'react';
import {useLocation} from 'react-router-dom';
import {seoForPath} from '../seo.js';

// The built HTML has correct metadata before JS starts. Keep those same
// values consistent when a visitor navigates without a full reload.
function setTag(selector, tag, attrs, valueName, value) {
  let element = document.head.querySelector(selector);
  if (value == null) {
    element?.remove();
    return;
  }
  if (!element) {
    element = document.createElement(tag);
    for (const [key,val] of Object.entries(attrs)) element.setAttribute(key,val);
    document.head.appendChild(element);
  }
  element.setAttribute(valueName,value);
}
export default function PageMetadata() {
  const {pathname} = useLocation();
  useEffect(() => {
    const {title,description,canonical,robots} = seoForPath(pathname);
    document.title = title;
    setTag('meta[name="description"]','meta',{name:'description'},'content',description);
    setTag('meta[name="robots"]','meta',{name:'robots'},'content',robots);
    setTag('meta[property="og:title"]','meta',{property:'og:title'},'content',title);
    setTag('meta[property="og:description"]','meta',{property:'og:description'},'content',description);
    setTag('meta[property="og:url"]','meta',{property:'og:url'},'content',canonical);
    const socialImage=canonical?'https://solopro.vercel.app/social/solopro-card.png':null;
    setTag('meta[property="og:image"]','meta',{property:'og:image'},'content',socialImage);
    setTag('meta[property="og:image:width"]','meta',{property:'og:image:width'},'content',canonical?'1200':null);
    setTag('meta[property="og:image:height"]','meta',{property:'og:image:height'},'content',canonical?'630':null);
    setTag('meta[property="og:image:alt"]','meta',{property:'og:image:alt'},'content',canonical?'SoloPro — track freelance income, expenses and profit':null);
    setTag('meta[name="twitter:card"]','meta',{name:'twitter:card'},'content',canonical?'summary_large_image':null);
    setTag('meta[name="twitter:title"]','meta',{name:'twitter:title'},'content',canonical?title:null);
    setTag('meta[name="twitter:description"]','meta',{name:'twitter:description'},'content',canonical?description:null);
    setTag('meta[name="twitter:image"]','meta',{name:'twitter:image'},'content',socialImage);
    setTag('link[rel="canonical"]','link',{rel:'canonical'},'href',canonical);
  },[pathname]);
  return null;
}
