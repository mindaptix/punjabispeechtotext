document.querySelector("#year").textContent = new Date().getFullYear();

const cookieBanner = document.querySelector("#cookieBanner");
const acceptCookies = document.querySelector("#acceptCookies");
if (cookieBanner && !localStorage.getItem("cookieNoticeAccepted")) {
  cookieBanner.classList.add("show");
}
acceptCookies?.addEventListener("click", () => {
  localStorage.setItem("cookieNoticeAccepted", "true");
  cookieBanner.classList.remove("show");
});
