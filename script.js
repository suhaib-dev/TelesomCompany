const HERO = "hero1.jpg"; // magaca sawirkaaga halkan ku qor
const $ = id => document.getElementById(id);
let lang = "so", current = 0, tab = 0, cart = 0;
const t = pair => pair[lang === "so" ? 0 : 1];

const slides = [
  [["Hel eSIM iyo SIM VIP ah", "Get your eSIM and VIP SIM"], ["Dooro lambarka aad rabtay.", "Choose the number you want."]],
  [["ZAAD: Lacag fudud", "ZAAD: Easy money"], ["Dir oo bixi si fudud.", "Send and pay easily."]],
  [["Fiber Internet degdeg ah", "Fast Fiber Internet"], ["Guri iyo ganacsi.", "For home and business."]]
];
const services = [
  [["Cod", "Voice"], [["📞", ["Wicitaan gudaha", "Local calls"]], ["🌍", ["Wicitaan dibadda", "International calls"]], ["💬", ["Fariimo", "SMS"]]]],
  [["Xog", "Data"], [["📶", ["Xirmo maalinle", "Daily bundle"]], ["📅", ["Xirmo bille", "Monthly bundle"]], ["🚀", ["5G", "5G"]]]],
  [["Adeegyo", "Services"], [["📱", ["eSIM", "eSIM"]], ["✈️", ["Roaming", "Roaming"]], ["☎️", ["Taleefan guri", "Landline"]]]]
];
const plans = [["🏠", ["Guri · 10 Mbps", "Home · 10 Mbps"]], ["👨‍👩‍👧", ["Qoys · 30 Mbps", "Family · 30 Mbps"]], ["🏢", ["Ganacsi · 100 Mbps", "Business · 100 Mbps"]]];
const products = [["💳", ["SIM caadi ah", "Standard SIM"]], ["⭐", ["SIM VIP ah", "VIP SIM"]], ["📡", ["Router", "Router"]]];
const branches = ["Hargeysa", "Burco", "Berbera", "Boorama"];
const news = [["📰", ["Wararka (tusaale)", "News (sample)"]], ["🎁", ["Dallacsiin (tusaale)", "Promotion (sample)"]], ["🤝", ["Bulshada (tusaale)", "Community (sample)"]]];

const card = ([icon, name], extra = "") => `<article class="card"><i>${icon}</i><h3>${t(name)}</h3>${extra}</article>`;

function showSlide(i) {
  current = (i + slides.length) % slides.length;
  $("title").textContent = t(slides[current][0]);
  $("text").textContent = t(slides[current][1]);
  [...$("dots").children].forEach((d, n) => d.classList.toggle("on", n === current));
}

function showBranches() {
  const q = $("search").value.toLowerCase();
  $("branchList").innerHTML = branches.filter(b => b.toLowerCase().includes(q))
    .map(b => card(["📍", [b, b]])).join("") || "<p>—</p>";
}

function render() {
  $("tabs").innerHTML = services.map((s, i) => `<button class="${i === tab ? "on" : ""}" data-tab="${i}">${t(s[0])}</button>`).join("");
  $("serviceGrid").innerHTML = services[tab][1].map(s => card(s)).join("");
  $("plans").innerHTML = plans.map(p => card(p)).join("");
  $("products").innerHTML = products.map(p => card(p, `<button class="btn add">${t(["Ku dar", "Add"])}</button>`)).join("");
  $("news").innerHTML = news.map(n => card(n)).join("");
  showBranches();
  showSlide(current);
}

$("heroImg").src = HERO;
slides.forEach((_, i) => {
  const dot = document.createElement("button");
  dot.onclick = () => showSlide(i);
  $("dots").appendChild(dot);
});

$("prev").onclick = () => showSlide(current - 1);
$("next").onclick = () => showSlide(current + 1);
setInterval(() => showSlide(current + 1), 5000);

$("lang").onclick = () => {
  lang = lang === "so" ? "en" : "so";
  $("lang").textContent = lang === "so" ? "EN" : "SO";
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-en]").forEach(el => {
    el.dataset.so ||= el.textContent;
    el.textContent = el.dataset[lang];
  });
  render();
};

$("tabs").onclick = e => {
  if (e.target.dataset.tab) { tab = +e.target.dataset.tab; render(); }
};
$("products").onclick = e => {
  if (e.target.classList.contains("add")) $("count").textContent = ++cart;
};
$("search").oninput = showBranches;
$("menu").onclick = () => $("nav").classList.toggle("open");
$("nav").onclick = () => $("nav").classList.remove("open");
$("form").onsubmit = e => {
  e.preventDefault();
  $("msg").textContent = t(["Mahadsanid! Tani waa tijaabo.", "Thank you! This is a demo."]);
  e.target.reset();
};

const observer = new IntersectionObserver(items => items.forEach(({ isIntersecting, target }) => {
  if (!isIntersecting) return;
  const end = +target.dataset.num;
  let n = 0;
  const timer = setInterval(() => {
    n = Math.min(n + Math.ceil(end / 40), end);
    target.textContent = n;
    if (n === end) clearInterval(timer);
  }, 30);
  observer.unobserve(target);
}));
document.querySelectorAll("[data-num]").forEach(el => observer.observe(el));

$("year").textContent = new Date().getFullYear();
render();
