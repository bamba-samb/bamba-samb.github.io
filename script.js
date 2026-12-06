// Menu mobile
const nav = document.getElementById("nav");
document.getElementById("menu-btn").addEventListener("click", () => nav.classList.toggle("open"));

// Thème clair / sombre (mémorisé dans le navigateur)
const root = document.documentElement;
const btn = document.getElementById("theme-btn");
let theme = null;
try { theme = localStorage.getItem("theme"); } catch (e) {}
if (!theme) theme = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
function setTheme(v) {
  root.setAttribute("data-theme", v);
  btn.textContent = v === "dark" ? "☀" : "☾";
  try { localStorage.setItem("theme", v); } catch (e) {}
}
setTheme(theme);
btn.addEventListener("click", () => setTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark"));

// Apparition douce des blocs au défilement
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); } });
}, { threshold: 0.08 });
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
