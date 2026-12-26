# ShwetaPortfolioWebsite – Personal Portfolio Website

A responsive six-page portfolio website built with HTML5, custom CSS, JavaScript, Bootstrap 5.3.3 and Font Awesome 6.7.2.

## Pages
- Home (`index.html`)
- About (`about.html`)
- Skills (`skills.html`)
- Projects (`projects.html`)
- Education (`education.html`)
- Contact (`contact.html`)

## Project structure
- `js/components.js` creates the shared header and footer and inserts them into each page.
- `js/script.js` sets the current year and highlights the active navigation link.
- `css/style.css` contains the website's custom visual design.
- Each HTML file contains its own unique `<main>` content and two component mount points: `#site-header` and `#site-footer`.

## Libraries
- Bootstrap 5.3.3 via CDN for responsive navigation, grid and utility classes.
- Font Awesome 6.7.2 via CDN for icons.

An internet connection is required to load these CDN libraries.

## Run locally
Open the folder in VS Code and use Live Server to run `index.html`.

## Before publishing
1. Replace the LinkedIn placeholder with your profile URL.
2. Replace the email placeholders with your active email address.
3. Add your real profile photo and update the Home page placeholder.
4. Add your resume PDF and create a working download link.
5. Add real GitHub repository links and screenshots for each project.
6. Connect and test a working contact form service.
7. Test all links and mobile layouts.

## Deployment
For Cloudflare Pages, connect the public GitHub repository, choose **Framework preset: None**, leave the build command empty, and set the output directory to `/` (repository root).
