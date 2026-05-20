const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelectorAll(".site-nav a");

if (window.lucide) {
  window.lucide.createIcons();
}

navToggle?.addEventListener("click", () => {
  const isOpen = document.body.classList.toggle("menu-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    document.body.classList.remove("menu-open");
    navToggle?.setAttribute("aria-expanded", "false");
  });
});

const revealItems = document.querySelectorAll(".reveal");

if (!("IntersectionObserver" in window)) {
  revealItems.forEach((item) => item.classList.add("visible"));
} else {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16, rootMargin: "0px 0px -8% 0px" }
  );

  revealItems.forEach((item, index) => {
    item.style.transitionDelay = `${Math.min(index * 35, 240)}ms`;
    revealObserver.observe(item);
  });
}

const galleryImages = Array.from(document.querySelectorAll(".gallery-track img"));
const galleryPrev = document.querySelector(".gallery-shell .prev");
const galleryNext = document.querySelector(".gallery-shell .next");
let galleryIndex = 0;

function showGalleryImage(nextIndex) {
  if (!galleryImages.length) return;
  galleryImages[galleryIndex].classList.remove("active");
  galleryIndex = (nextIndex + galleryImages.length) % galleryImages.length;
  galleryImages[galleryIndex].classList.add("active");
}

galleryPrev?.addEventListener("click", () => showGalleryImage(galleryIndex - 1));
galleryNext?.addEventListener("click", () => showGalleryImage(galleryIndex + 1));

setInterval(() => showGalleryImage(galleryIndex + 1), 5200);

const testimonials = [
  {
    text: "The location makes daily travel easier, and the rooms feel clean and practical for student life.",
    name: "Aman, Student",
  },
  {
    text: "A comfortable PG option in Vaishali with the essentials handled: food, WiFi and security.",
    name: "Priya, Working Professional",
  },
  {
    text: "Good room choices for different budgets, especially if you need metro connectivity nearby.",
    name: "Rohit, Resident",
  },
];

const testimonialText = document.querySelector("#testimonialText");
const testimonialName = document.querySelector("#testimonialName");
const testimonialPrev = document.querySelector(".testimonial-prev");
const testimonialNext = document.querySelector(".testimonial-next");
let testimonialIndex = 0;

function showTestimonial(nextIndex) {
  if (!testimonialText || !testimonialName) return;
  testimonialIndex = (nextIndex + testimonials.length) % testimonials.length;
  testimonialText.textContent = testimonials[testimonialIndex].text;
  testimonialName.textContent = testimonials[testimonialIndex].name;
}

testimonialPrev?.addEventListener("click", () => showTestimonial(testimonialIndex - 1));
testimonialNext?.addEventListener("click", () => showTestimonial(testimonialIndex + 1));
showTestimonial(0);
setInterval(() => showTestimonial(testimonialIndex + 1), 6400);
