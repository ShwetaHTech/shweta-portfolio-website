# ShwetaPortfolioWebsite — Personal Portfolio

A responsive six-page student portfolio built with HTML5, CSS3, vanilla JavaScript, Bootstrap 5.3.3 and Font Awesome 6.7.2.

## Pages
- `index.html` — Home
- `about.html` — About
- `skills.html` — Skills
- `projects.html` — Projects
- `education.html` — Education
- `contact.html` — Contact

## Technologies
HTML5, CSS3, JavaScript, Bootstrap 5, Font Awesome, Git and GitHub.

## Folder structure
```text
shweta-portfolio-website/
├── index.html
├── about.html
├── skills.html
├── projects.html
├── education.html
├── contact.html
├── css/
│   └── style.css
├── js/
│   ├── components.js
│   └── script.js
├── images/
│   └── profile.webp
├── documents/
│   ├── Shweta_Kumbhar_Updated_Resume.pdf
│   └── Shweta_Kumbhar_Updated_Resume.docx
└── README.md
```

## Run locally
1. Clone or download this repository.
2. Open the folder in VS Code.
3. Start `index.html` using the Live Server extension, or serve the folder with any static local web server.
4. Bootstrap, Font Awesome and Google Fonts are loaded from CDNs, so an internet connection is needed for those assets.

## Contact form setup
The contact form currently provides browser-side required-field, email and length validation. It does not send messages until connected to a form provider.
1. Create a form at [Formspree](https://formspree.io/).
2. Copy the unique endpoint provided for your form.
3. In `contact.html`, replace the empty `action` on `#contactForm` with that endpoint, for example `action="YOUR_FORM_ENDPOINT"` (use the exact endpoint from your Formspree dashboard).
4. Keep `method="POST"` and test a submission. Do not publish until the form endpoint is configured and tested.

## Deploy with Cloudflare Pages
1. Push this project to the existing GitHub repository: `https://github.com/ShwetaHTech/shweta-portfolio-website`.
2. In Cloudflare, open **Workers & Pages → Create application → Pages → Connect to Git**.
3. Select the existing repository.
4. Choose **None** as the framework preset.
5. Leave the build command empty and set the build output directory to `/` (repository root).
6. Save and deploy. Subsequent pushes to the configured branch trigger deployments.

## Notes
- The `.git` directory from the supplied ZIP is preserved in the working project; this update does not reinitialize Git.
- Project repository links are intentionally not fabricated. They are marked “GitHub repository coming soon”.
- The contact form is not connected to a delivery service yet.
