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
    setTag('link[rel="canonical"]','link',{rel:'canonical'},'href',canonical);
  },[pathname]);
  return null;
}
