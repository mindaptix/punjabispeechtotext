const ANALYTICS_ID = "G-G3E2211KDW";
const ADSENSE_CLIENT = "ca-pub-4351068927060345";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

function addScript(src: string, attributes: Partial<HTMLScriptElement> = {}) {
  const script = document.createElement("script");
  Object.assign(script, { async: true, src, ...attributes });
  document.head.appendChild(script);
}

let loaded = false;

/** Google Analytics and AdSense, loaded once after hydration. */
export function loadIntegrations() {
  if (loaded) return;
  loaded = true;

  addScript(`https://www.googletagmanager.com/gtag/js?id=${ANALYTICS_ID}`);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // gtag.js requires the real `arguments` object, not an array.
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", ANALYTICS_ID);

  addScript(`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`, {
    crossOrigin: "anonymous",
  });

  // The voluntary support panel only appears once a Razorpay key is configured,
  // so visitors never see a payment button that cannot work.
  const razorpayKey = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
  if (razorpayKey) {
    Object.assign(window, { PUNJABI_STT_RAZORPAY_KEY_ID: razorpayKey });
    addScript("/support-panel.js");
  }
}
