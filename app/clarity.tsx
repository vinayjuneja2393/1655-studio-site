import Script from "next/script";

const PROJECT = "ztyd4ah36s";

/**
 * Microsoft Clarity: heatmaps and session recordings. Live site only, so local work and previews don't count.
 * It loads once the browser is idle, so it doesn't compete with the page, and it adds no text for search
 * engines or AI crawlers to read, only a script. Typed fields are masked by Clarity; the chat and the form carry
 * data-clarity-mask as well, so what people write there is never uploaded.
 */
export function Clarity() {
  if (process.env.VERCEL_ENV !== "production") return null;
  return (
    <Script id="ms-clarity" strategy="lazyOnload">
      {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i+"?ref=bwt";y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${PROJECT}");`}
    </Script>
  );
}
