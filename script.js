const phone = "918570949945";
const msg = encodeURIComponent("Hi PF Wala, I need help with my PF/EPF issue.");

document.querySelectorAll("[data-whatsapp]").forEach((el) => {
  el.href = `https://wa.me/${phone}?text=${msg}`;
  el.target = "_blank";
  el.rel = "noopener";
});

const menuButton = document.querySelector(".menu-btn");
const links = document.querySelector(".links");
if (menuButton && links) {
  menuButton.addEventListener("click", () => links.classList.toggle("open"));
}
