// Add your WhatsApp number here with country code and digits only.
// For example, a Nigerian number should start with 234 (do not include + or spaces).
const WHATSAPP_NUMBER = "2348156045784";

const bookingForm = document.querySelector("#booking-form");
const formStatus = document.querySelector("#form-status");
const toast = document.querySelector("#site-toast");
const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-navigation");
const lightbox = document.querySelector("#gallery-lightbox");
let toastTimeout;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimeout);
  toastTimeout = window.setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 4200);
}

function closeNavigation() {
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation");
  navigation.classList.remove("is-open");
  document.body.classList.remove("menu-open");
}

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation" : "Close navigation");
  navigation.classList.toggle("is-open", !isExpanded);
  document.body.classList.toggle("menu-open", !isExpanded);
});

navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeNavigation);
});

document.querySelectorAll("[data-placeholder-link]").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    showToast(`Add your ${link.dataset.placeholderLink} profile URL in index.html to activate this link.`);
  });
});

bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!bookingForm.reportValidity()) {
    return;
  }

  if (!/^\d{8,15}$/.test(WHATSAPP_NUMBER)) {
    formStatus.textContent = "Booking is ready to connect. Add your WhatsApp number in script.js to activate appointment requests.";
    return;
  }

  const booking = new FormData(bookingForm);
  const message = [
    "Hello VicCraft, I’d like to request an appointment.",
    `Name: ${booking.get("name")}`,
    `Service: ${booking.get("service")}`,
    `Preferred date: ${booking.get("date")}`,
    `Appointment: ${booking.get("location")}`,
    booking.get("notes") ? `Notes: ${booking.get("notes")}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  formStatus.textContent = "Your appointment request is opening in WhatsApp.";
});

document.querySelectorAll(".gallery-item").forEach((item) => {
  item.addEventListener("click", () => {
    const image = lightbox.querySelector("img");
    image.src = item.dataset.image;
    image.alt = item.querySelector("img").alt;
    lightbox.querySelector("p").textContent = item.dataset.caption;
    lightbox.showModal();
  });
});

lightbox.querySelector(".lightbox-close").addEventListener("click", () => {
  lightbox.close();
});

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    lightbox.close();
  }
});

document.querySelector("#current-year").textContent = new Date().getFullYear();

const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 },
  );

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

const appointmentDate = document.querySelector("#appointment-date");
const today = new Date();
const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60_000)
  .toISOString()
  .slice(0, 10);
appointmentDate.min = localToday;
