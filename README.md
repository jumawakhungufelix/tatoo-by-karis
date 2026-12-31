Tattoo By Karis
==============

A responsive dark-mode portfolio and booking website for Tattoo By Karis, a custom tattoo and precision dreadlock retouching studio located in Kutus Town, Kirinyaga County, Kenya.
Live Demo: https://tatoo-by-karis.felixflire3.workers.dev/ 

Features
---------

* Dark & Gold Studio Aesthetic: Built on Bootstrap 5's dark theme (data-bs-theme="dark") with custom #0f0f0f charcoal surfaces and #ffc107 gold accents.
* Sticky Frosted Navigation: Responsive navbar with smooth section scrolling (#services, #portfolio, #location) and direct booking links.
* Filterable Portfolio Gallery: Dynamic JavaScript gallery (index.js) with underline filter tabs (All Work, Tattoos, Dreadlocks) that switch categories live without page reloads.
* Direct WhatsApp Booking: One-click WhatsApp integration (api.whatsapp.com) with pre-filled inquiry messages so clients can message the studio directly without saving a contact first.
* Studio Location & Hours: Displays studio address (Evams Plaza, 2nd Floor, Kutus Town), operating days (Mon – Sat), click-to-call phone number, and social links.

Tech Stack
----------

* Markup: HTML5
* Styling: Bootstrap 5.3 + Custom CSS (styles.css)
* Interactivity: Vanilla JavaScript (index.js)
* Hosting & CI/CD: GitHub + Cloudflare Pages

Project Structure
-----------------

Show Code
Download diagram SVG

Running Locally
---------------

1. Clone the repository:bash
git clone https://github.com/jumawakhungufelix/tatoo-by-karis
cd YOUR-REPO-NAME
Use code with caution.
2. Open in browser:
	* Open the folder in VS Code and launch index.html with the Live Server extension, or double-click index.html to view it in your browser.

Deployment (Cloudflare Pages)
----------------------------

This project is configured for continuous deployment via GitHub and Cloudflare Pages:
1. Push changes to the main branch on GitHub:bash
git add .
git commit -m "Update portfolio gallery"
git push
Use code with caution.
2. Cloudflare Pages automatically detects new commits and redeploys the live site within seconds.

Studio Contact
------------

* Location: Kirinyaga County, Kutus Town, Kerugoya Junction, Evams Plaza 2nd Floor
* Hours: Monday – Saturday
