
const preloader = document.getElementById("preloader");
const nav = document.getElementById("nav");
const menu = document.getElementById("menu");
const links = document.getElementById("links");
const progress = document.getElementById("progress");

window.addEventListener("load", () => {
  setTimeout(() => preloader.classList.add("hide"), 650);
});

menu.addEventListener("click", () => {
  links.classList.toggle("open");
});

document.querySelectorAll(".links a").forEach(a => {
  a.addEventListener("click", () => links.classList.remove("open"));
});

let lastY = scrollY;

window.addEventListener("scroll", () => {
  const y = scrollY;

  nav.classList.toggle("scrolled", y > 25);
  nav.style.transform = y > lastY && y > 180 ? "translateY(-100%)" : "translateY(0)";
  lastY = y;

  const h = document.documentElement.scrollHeight - innerHeight;
  progress.style.width = `${(y / h) * 100}%`;
});

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
}, { threshold: .14 });

document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

const counters = document.querySelectorAll("[data-count]");
const trust = document.querySelector(".trust");

let counted = false;

const countObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting || counted) return;

    counted = true;

    counters.forEach(counter => {
      const target = parseFloat(counter.dataset.count);
      let current = 0;

      const timer = setInterval(() => {
        current += .1;

        if (current >= target) {
          counter.textContent = target.toFixed(1);
          clearInterval(timer);
        } else {
          counter.textContent = current.toFixed(1);
        }
      }, 24);
    });
  });
}, { threshold: .45 });

if (trust) countObserver.observe(trust);
