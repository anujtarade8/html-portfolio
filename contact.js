/* =====================================================
   EDIT HERE — everything on the Contact page comes from CONTACT
   ===================================================== */
const CONTACT = {
  logo:    "[ ANUJ_TARADE ]",
  version: "V. 001",
  title:   "CONTACT",
  intro:   "Want to work together or just say hi? Reach me here.",

  // One row per link. To show your email, remove the // at the start of that line
  // and put your real address in.
  links: [
    // { title: "Email", type: "MAIL", url: "mailto:YOUR_EMAIL_HERE" },
    { title: "GitHub", type: "SOCIAL", url: "https://github.com/anujtarade8" },
    { title: "Home",   type: "BACK",   url: "index.html" }
  ]
};

/* ---------- render ---------- */
const $ = id => document.getElementById(id);
const year = new Date().getFullYear();
$("logo").textContent = CONTACT.logo;
$("updated").textContent = "LAST UPDATED " + year + " · " + CONTACT.version;
$("title").textContent = CONTACT.title;
$("footer").innerHTML = "<span>" + CONTACT.logo + "</span><span>" + CONTACT.version + "</span><span>© " + year + "</span>";

const p = document.createElement("p");
p.textContent = CONTACT.intro;
$("intro").appendChild(p);

CONTACT.links.forEach(l => {
  const a = document.createElement("a");
  a.className = "row"; a.href = l.url;
  const h = document.createElement("h2"); h.textContent = l.title;
  const m = document.createElement("div"); m.className = "meta";
  const s = document.createElement("span"); s.textContent = "↗ " + (l.type || "");
  m.appendChild(s); a.append(h, m);
  $("links").appendChild(a);
});

/* ---------- clock ---------- */
function tick() {
  const d = new Date(), z = n => String(n).padStart(2, "0");
  $("clock").textContent = z(d.getHours()) + ":" + z(d.getMinutes()) + " " +
    z(d.getDate()) + "/" + z(d.getMonth() + 1) + "/" + String(d.getFullYear()).slice(2);
}
tick(); setInterval(tick, 10000);

/* ---------- theme toggle ---------- */
$("theme").addEventListener("click", () => {
  const root = document.documentElement;
  root.dataset.theme = getComputedStyle(root).colorScheme === "dark" ? "light" : "dark";
});
