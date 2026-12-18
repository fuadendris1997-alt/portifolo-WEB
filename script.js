const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation" : "Close navigation");
  mainNav.classList.toggle("is-open", !isExpanded);
});

mainNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    mainNav.classList.remove("is-open");
  }
});

const resumeTabs = [...document.querySelectorAll(".resume-tab")];
const resumePanels = [...document.querySelectorAll(".resume-panel")];

function activateTab(tab) {
  resumeTabs.forEach((item) => {
    const active = item === tab;
    item.classList.toggle("is-active", active);
    item.setAttribute("aria-selected", String(active));
    item.tabIndex = active ? 0 : -1;
  });
  resumePanels.forEach((panel) => {
    panel.hidden = panel.id !== tab.getAttribute("aria-controls");
    panel.classList.toggle("is-active", !panel.hidden);
  });
}

resumeTabs.forEach((tab, index) => {
  tab.addEventListener("click", () => activateTab(tab));
  tab.addEventListener("keydown", (event) => {
    if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const nextIndex = event.key === "Home" ? 0 : event.key === "End" ? resumeTabs.length - 1 : (index + (event.key === "ArrowDown" ? 1 : -1) + resumeTabs.length) % resumeTabs.length;
    resumeTabs[nextIndex].focus();
    activateTab(resumeTabs[nextIndex]);
  });
});

document.querySelectorAll(".placeholder-link").forEach((link) => {
  link.addEventListener("click", (event) => event.preventDefault());
});

const cvButton = document.querySelector(".cv-button");
const cvPath = cvButton.dataset.cvPath;

fetch(cvPath, { method: "HEAD" })
  .then((response) => {
    if (!response.ok) return;
    cvButton.href = cvPath;
    cvButton.removeAttribute("aria-disabled");
  })
  .catch(() => {});

cvButton.addEventListener("click", (event) => {
  if (cvButton.getAttribute("aria-disabled") === "true") event.preventDefault();
});

const contactForm = document.querySelector("#contact-form");
const formFeedback = document.querySelector("#form-feedback");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!contactForm.reportValidity()) return;

  const values = new FormData(contactForm);
  const subject = encodeURIComponent(`Portfolio inquiry: ${values.get("service")}`);
  const message = [
    `Name: ${values.get("firstName")} ${values.get("lastName")}`,
    `Email: ${values.get("email")}`,
    `Phone: ${values.get("phone")}`,
    `Service: ${values.get("service")}`,
    "",
    values.get("message"),
  ].join("\n");
  window.location.href = `mailto:fuadendris1997@gmail.com?subject=${subject}&body=${encodeURIComponent(message)}`;
  formFeedback.textContent = "Your email app will open with the message ready to send.";
});
