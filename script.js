const nav = document.getElementById("nav");
document.getElementById("menuBtn").onclick = () => nav.classList.toggle("open");
nav.querySelectorAll("a").forEach(a => a.onclick = () => nav.classList.remove("open"));

const slides = [
  ["Hel eSIM iyo SIM VIP ah", "Dooro lambarka aad rabtay.", "hero1.png"],
  ["ZAAD: Lacagtaadu gacantaada", "Dir oo bixi si fudud.", "hero1.png"],
  ["Fiber Internet degdeg ah", "Xawaare sare oo guri iyo ganacsi.", "hero1.png"]
];
const dots = document.getElementById("dots");
const heroImg = document.getElementById("heroImg");
let current = 0;

slides.forEach((_, i) => {
  const dot = document.createElement("span");
  dot.onclick = () => show(i);
  dots.appendChild(dot);
});

function show(i) {
  current = (i + slides.length) % slides.length;
  const [title, text, img] = slides[current];
  document.getElementById("heroTitle").textContent = title;
  document.getElementById("heroText").textContent = text;
  heroImg.style.display = "";
  heroImg.src = img;
  [...dots.children].forEach((d, n) => d.classList.toggle("active", n === current));
}
document.getElementById("prev").onclick = () => show(current - 1);
document.getElementById("next").onclick = () => show(current + 1);
show(0);
setInterval(() => show(current + 1), 5000);

document.getElementById("contactForm").onsubmit = e => {
  e.preventDefault();
  document.getElementById("formMsg").textContent = "Mahadsanid! Tani waa tijaabo, waxba lama dirin.";
  e.target.reset();
};
document.getElementById("year").textContent = new Date().getFullYear();