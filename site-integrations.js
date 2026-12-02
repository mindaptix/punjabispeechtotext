(function () {
  const yearEl = document.querySelector("#year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const cookieBanner = document.querySelector("#cookieBanner");
  const acceptCookies = document.querySelector("#acceptCookies");
  let accepted = false;
  try { accepted = localStorage.getItem("cookieNoticeAccepted") === "true"; } catch (e) {}
  if (cookieBanner && !accepted) cookieBanner.classList.add("show");
  if (acceptCookies) {
    acceptCookies.addEventListener("click", () => {
      try { localStorage.setItem("cookieNoticeAccepted", "true"); } catch (e) {}
      cookieBanner.classList.remove("show");
    });
  }
})();

(function () {
  const analytics = document.createElement("script");
  analytics.async = true;
  analytics.src = "https://www.googletagmanager.com/gtag/js?id=G-G3E2211KDW";
  document.head.appendChild(analytics);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function () {
    window.dataLayer.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", "G-G3E2211KDW");

  const ads = document.createElement("script");
  ads.async = true;
  ads.crossOrigin = "anonymous";
  ads.src =
    "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4351068927060345";
  document.head.appendChild(ads);

  const RAZORPAY_KEY_ID = window.PUNJABI_STT_RAZORPAY_KEY_ID || "";
  // The voluntary support panel is only shown once a Razorpay key is configured,
  // so visitors never see a payment button that cannot work.
  if (!RAZORPAY_KEY_ID) return;

  const support = document.createElement("div");
  support.className = "integration-support";
  support.innerHTML = `
    <button class="support-fab" id="supportOpen" type="button" aria-controls="supportPanel" aria-expanded="false">
      <span aria-hidden="true">♡</span> Support
    </button>
    <div class="support-backdrop" id="supportBackdrop"></div>
    <aside class="support-panel" id="supportPanel" role="dialog" aria-modal="true" aria-hidden="true" aria-labelledby="supportTitle">
      <button class="support-close" id="supportClose" type="button" aria-label="Close support panel">×</button>
      <p class="eyebrow"><span></span> ਪੰਜਾਬੀ ਭਾਈਚਾਰੇ ਦਾ ਸਹਿਯੋਗ</p>
      <h2 id="supportTitle">ਪੰਜਾਬੀ ਭਾਸ਼ਾ ਲਈ ਸਾਡਾ ਸਾਥ ਦਿਓ</h2>
      <p>PunjabiSpeechToText.com ਨੂੰ ਮੁਫ਼ਤ ਰੱਖਣ ਅਤੇ ਪੰਜਾਬੀ ਭਾਸ਼ਾ ਲਈ ਹੋਰ ਲਾਭਦਾਇਕ ਟੂਲ ਬਣਾਉਣ ਵਿੱਚ ਸਾਡੀ ਮਦਦ ਕਰੋ। ਆਪਣੀ ਪਸੰਦ ਦੀ ਰਕਮ ਚੁਣ ਕੇ ਸੁਰੱਖਿਅਤ ਢੰਗ ਨਾਲ ਸਹਿਯੋਗ ਦਿਓ।</p>
      <div class="support-amounts" role="group" aria-label="ਸਹਿਯੋਗ ਦੀ ਰਕਮ ਚੁਣੋ">
        <button type="button" class="support-amount selected" data-amount="500" aria-pressed="true">₹500</button>
        <button type="button" class="support-amount" data-amount="2000" aria-pressed="false">₹2,000</button>
        <button type="button" class="support-amount" data-amount="5000" aria-pressed="false">₹5,000</button>
        <button type="button" class="support-amount" data-amount="other" aria-pressed="false">ਹੋਰ</button>
      </div>
      <label class="support-custom-wrap" for="supportCustomAmount" hidden>
        ਆਪਣੀ ਰਕਮ (₹)
        <input id="supportCustomAmount" type="number" min="1" max="500000" step="1" inputmode="numeric" placeholder="ਰਕਮ ਲਿਖੋ">
      </label>
      <p class="support-error" id="supportError" role="alert" hidden></p>
      <button class="support-pay" id="supportPay" type="button">Razorpay ਨਾਲ ₹500 ਦਾ ਸਹਿਯੋਗ ਦਿਓ</button>
      <small>ਭੁਗਤਾਨ Razorpay ਦੇ ਸੁਰੱਖਿਅਤ checkout ਰਾਹੀਂ ਹੋਵੇਗਾ।</small>
    </aside>
  `;
  document.body.appendChild(support);

  const panel = document.querySelector("#supportPanel");
  const backdrop = document.querySelector("#supportBackdrop");
  const openButton = document.querySelector("#supportOpen");
  const closeButton = document.querySelector("#supportClose");
  const amountButtons = [...document.querySelectorAll(".support-amount")];
  const customWrap = document.querySelector(".support-custom-wrap");
  const customInput = document.querySelector("#supportCustomAmount");
  const payButton = document.querySelector("#supportPay");
  const errorMessage = document.querySelector("#supportError");
  let selectedAmount = 500;
  let lastFocusedElement = null;

  const mainNavigation = document.querySelector(".site-header nav");
  if (mainNavigation) {
    const menuSupportButton = document.createElement("button");
    menuSupportButton.className = "nav-support";
    menuSupportButton.type = "button";
    menuSupportButton.textContent = "Support";
    menuSupportButton.setAttribute("aria-controls", "supportPanel");
    menuSupportButton.setAttribute("aria-haspopup", "dialog");
    mainNavigation.appendChild(menuSupportButton);
    menuSupportButton.addEventListener("click", () => setPanel(true, false));
  }

  function formatAmount(amount) {
    return new Intl.NumberFormat("en-IN").format(amount);
  }

  function currentAmount() {
    if (selectedAmount === "other") return Number(customInput.value);
    return selectedAmount;
  }

  function updatePayButton() {
    const amount = currentAmount();
    payButton.textContent =
      Number.isFinite(amount) && amount > 0
        ? `Razorpay ਨਾਲ ₹${formatAmount(amount)} ਦਾ ਸਹਿਯੋਗ ਦਿਓ`
        : "Razorpay ਨਾਲ ਸਹਿਯੋਗ ਦਿਓ";
    errorMessage.hidden = true;
  }

  function setPanel(open, automatic) {
    panel.classList.toggle("open", open);
    backdrop.classList.toggle("open", open);
    panel.setAttribute("aria-hidden", String(!open));
    openButton.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("support-dialog-open", open);
    if (open) {
      lastFocusedElement = document.activeElement;
      closeButton.focus();
      if (automatic) sessionStorage.setItem("supportPromptShown", "true");
    } else if (lastFocusedElement) {
      lastFocusedElement.focus();
    }
  }

  function loadRazorpay() {
    if (window.Razorpay) return Promise.resolve();
    return new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = resolve;
      script.onerror = reject;
      document.head.appendChild(script);
    });
  }

  async function openPayment() {
    const amount = currentAmount();
    if (!Number.isInteger(amount) || amount < 1 || amount > 500000) {
      errorMessage.textContent = "ਕਿਰਪਾ ਕਰਕੇ ₹1 ਤੋਂ ₹5,00,000 ਤੱਕ ਸਹੀ ਰਕਮ ਲਿਖੋ।";
      errorMessage.hidden = false;
      customInput.focus();
      return;
    }
    if (!RAZORPAY_KEY_ID) {
      errorMessage.textContent = "ਭੁਗਤਾਨ ਸੇਵਾ ਹੁਣੇ ਸੰਰਚਿਤ ਕੀਤੀ ਜਾ ਰਹੀ ਹੈ। ਕਿਰਪਾ ਕਰਕੇ ਕੁਝ ਸਮੇਂ ਬਾਅਦ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।";
      errorMessage.hidden = false;
      return;
    }

    payButton.disabled = true;
    payButton.textContent = "Checkout ਖੁੱਲ੍ਹ ਰਿਹਾ ਹੈ…";
    try {
      await loadRazorpay();
      const checkout = new window.Razorpay({
        key: RAZORPAY_KEY_ID,
        amount: amount * 100,
        currency: "INR",
        name: "PunjabiSpeechToText.com",
        description: "ਪੰਜਾਬੀ ਭਾਸ਼ਾ ਦੇ ਟੂਲਾਂ ਲਈ ਸਹਿਯੋਗ",
        image: `${window.location.origin}/images/icon-192.png`,
        handler: function () {
          setPanel(false);
          window.alert("ਤੁਹਾਡੇ ਸਹਿਯੋਗ ਲਈ ਦਿਲੋਂ ਧੰਨਵਾਦ!");
        },
        theme: { color: "#156957" },
        modal: { ondismiss: updatePayButton }
      });
      checkout.on("payment.failed", function () {
        errorMessage.textContent = "ਭੁਗਤਾਨ ਪੂਰਾ ਨਹੀਂ ਹੋਇਆ। ਕਿਰਪਾ ਕਰਕੇ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।";
        errorMessage.hidden = false;
      });
      checkout.open();
    } catch (error) {
      errorMessage.textContent = "Razorpay checkout ਲੋਡ ਨਹੀਂ ਹੋ ਸਕਿਆ। ਆਪਣਾ ਇੰਟਰਨੈੱਟ ਚੈੱਕ ਕਰਕੇ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।";
      errorMessage.hidden = false;
    } finally {
      payButton.disabled = false;
      updatePayButton();
    }
  }

  amountButtons.forEach((button) => {
    button.addEventListener("click", () => {
      selectedAmount = button.dataset.amount === "other" ? "other" : Number(button.dataset.amount);
      amountButtons.forEach((item) => {
        const selected = item === button;
        item.classList.toggle("selected", selected);
        item.setAttribute("aria-pressed", String(selected));
      });
      customWrap.hidden = selectedAmount !== "other";
      if (selectedAmount === "other") customInput.focus();
      updatePayButton();
    });
  });

  customInput.addEventListener("input", updatePayButton);
  payButton.addEventListener("click", openPayment);
  openButton.addEventListener("click", () => setPanel(true, false));
  closeButton.addEventListener("click", () => setPanel(false, false));
  backdrop.addEventListener("click", () => setPanel(false, false));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setPanel(false, false);
  });

  const supportRequested = new URLSearchParams(window.location.search).get("support") === "1";
  if (supportRequested) {
    window.setTimeout(() => setPanel(true, false), 150);
  }

})();
