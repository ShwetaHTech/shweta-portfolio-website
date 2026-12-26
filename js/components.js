// Shared navigation and footer for the six portfolio pages.
const links = [
  ["index.html", "Home", "fa-house"],
  ["about.html", "About", "fa-user"],
  ["skills.html", "Skills", "fa-code"],
  ["projects.html", "Projects", "fa-folder-open"],
  ["education.html", "Education", "fa-graduation-cap"],
  ["contact.html", "Contact", "fa-envelope"]
];
const navItems = links.map(([href, label, icon]) =>
  `<li class="nav-item"><a class="nav-link" href="${href}"><i class="fa-solid ${icon} me-1" aria-hidden="true"></i>${label}</a></li>`
).join("");
document.addEventListener("DOMContentLoaded", () => {
  const header = document.getElementById("site-header");
  const footer = document.getElementById("site-footer");
  if (header) header.innerHTML = `
    <header class="site-header"><nav class="navbar navbar-expand-lg navbar-dark container py-3" aria-label="Main navigation">
      <a class="navbar-brand logo" href="index.html">Shweta Kumbhar<span></span></a>
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNavigation" aria-controls="mainNavigation" aria-expanded="false" aria-label="Toggle navigation"><span class="navbar-toggler-icon"></span></button>
      <div class="collapse navbar-collapse" id="mainNavigation"><ul class="navbar-nav ms-auto nav-links">${navItems}</ul></div>
    </nav></header>`;
  if (footer) footer.innerHTML = `
    <footer class="site-footer"><div class="container py-5"><div class="row g-4">
      <div class="col-md-5"><a class="logo footer-brand" href="index.html">Shweta<span></span></a><p class="mt-3">MCA student learning, building and growing in software development.</p></div>
      <div class="col-md-3"><h3>Explore</h3><ul class="footer-links list-unstyled">${links.map(([href,label]) => `<li><a href="${href}">${label}</a></li>`).join("")}</ul></div>
      <div class="col-md-4"><h3>Connect</h3><div class="social-links"><a href="mailto:kumbharshweta636@gmail.com"><i class="fa-solid fa-envelope me-2"></i>Email</a><a href="https://www.linkedin.com/in/kumbharshweta/" target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-linkedin me-2"></i>LinkedIn</a><a href="https://github.com/ShwetaHTech" target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-github me-2"></i>GitHub</a></div></div>
    </div><div class="footer-bottom mt-4 pt-3 text-center">© <span id="year"></span> Shweta Hanamant Kumbhar. All rights reserved.</div></div></footer>`;
  const current = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll("#site-header .nav-link").forEach(a => {
    if (a.getAttribute("href") === current) { a.classList.add("active"); a.setAttribute("aria-current", "page"); }
  });
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
});
