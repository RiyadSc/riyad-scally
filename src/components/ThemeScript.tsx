/**
 * Inline script that runs before React hydration to prevent flash.
 * Reads stored preference or falls back to system preference.
 */
export function ThemeScript() {
  const script = `(function(){try{var t=localStorage.getItem('theme');if(t==='light'||t==='dark'){document.documentElement.dataset.theme=t}else{document.documentElement.dataset.theme=window.matchMedia('(prefers-color-scheme:light)').matches?'light':'dark'}}catch(e){document.documentElement.dataset.theme='dark'}})()`;
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
