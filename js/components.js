// Shared site components for every ShwetaPortfolioWebsite page.
// This file creates the same header and footer wherever the mount points exist.

const siteHeader = `
<header class="site-header">
  <nav class="navbar navbar-expand-lg navbar-dark container py-3" aria-label="Main navigation">
    <a class="navbar-brand logo" href="index.html">ShwetaPortfolioWebsite<span>.</span></a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNavigation"
      aria-controls="mainNavigation" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="mainNavigation">
      <ul class="navbar-nav ms-auto mb-2 mb-lg-0 nav-links">
        <li class="nav-item"><a class="nav-link" href="index.html"><i class="fa-solid fa-house me-1"></i> Home</a></li>
        <li class="nav-item"><a class="nav-link" href="about.html"><i class="fa-solid fa-user me-1"></i> About</a></li>
        <li class="nav-item"><a class="nav-link" href="skills.html"><i class="fa-solid fa-code me-1"></i> Skills</a></li>
        <li class="nav-item"><a class="nav-link" href="projects.html"><i class="fa-solid fa-folder-open me-1"></i> Projects</a></li>
        <li class="nav-item"><a class="nav-link" href="education.html"><i class="fa-solid fa-graduation-cap me-1"></i> Education</a></li>
        <li class="nav-item"><a class="nav-link" href="contact.html"><i class="fa-solid fa-envelope me-1"></i> Contact</a></li>
      </ul>
    </div>
  </nav>
</header>`;

const siteFooter = `
<footer class="site-footer">
  <div class="container py-5">
    <div class="row g-4">
      <div class="col-md-5">
        <a class="logo footer-brand" href="index.html">ShwetaPortfolioWebsite<span>.</span></a>
        <p class="mt-3">A personal space to share my learning journey, technical skills and projects as an aspiring software developer.</p>
      </div>
      <div class="col-md-3">
        <h3>Quick Links</h3>
        <ul class="footer-links list-unstyled">
          <li><a href="index.html">Home</a></li><li><a href="about.html">About</a></li>
          <li><a href="skills.html">Skills</a></li><li><a href="projects.html">Projects</a></li>
          <li><a href="education.html">Education</a></li><li><a href="contact.html">Contact</a></li>
        </ul>
      </div>
      <div class="col-md-4">
        <h3>Connect</h3>
        <div class="social-links">
          <a href="https://github.com/ShwetaHTech" target="_blank" rel="noopener"><i class="fa-brands fa-github me-2"></i>GitHub</a>
          <a href="https://www.linkedin.com/" target="_blank" rel="noopener"><i class="fa-brands fa-linkedin me-2"></i>LinkedIn (add your profile URL)</a>
          <a href="mailto:YOUR_EMAIL@example.com"><i class="fa-solid fa-envelope me-2"></i>Email (replace with your email)</a>
        </div>
      </div>
    </div>
    <div class="footer-bottom mt-4 pt-3 text-center">© <span id="year"></span> ShwetaPortfolioWebsite. All Rights Reserved.</div>
  </div>
</footer>`;

document.addEventListener('DOMContentLoaded', () => {
  const headerMount = document.getElementById('site-header');
  const footerMount = document.getElementById('site-footer');
  if (headerMount) headerMount.innerHTML = siteHeader;
  if (footerMount) footerMount.innerHTML = siteFooter;
});
