import { useEffect, useState } from "react";

const STORAGE_KEY = "cookieNoticeAccepted";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let accepted = false;
    try {
      accepted = localStorage.getItem(STORAGE_KEY) === "true";
    } catch {}
    setVisible(!accepted);
  }, []);

  function accept() {
    try {
      localStorage.setItem(STORAGE_KEY, "true");
    } catch {}
    setVisible(false);
  }

  return (
    <aside
      className={visible ? "cookie-banner show" : "cookie-banner"}
      id="cookieBanner"
      aria-label="Cookie notice"
    >
      <p>
        {"This site uses Google Analytics and Google AdSense, which may set cookies. Read the "}
        <a href="privacy.html">privacy policy</a> for details and opt-out links.
      </p>
      <button id="acceptCookies" type="button" onClick={accept}>
        OK
      </button>
    </aside>
  );
}
