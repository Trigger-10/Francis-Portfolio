# Francis Duncan: Portfolio Website

A personal portfolio for Francis Duncan, a Computer Engineering student at KNUST in Kumasi, Ghana. Built for the HTML, CSS and JavaScript capstone project.

## Pages
- `index.html`: home, about, skills and contact (links and a contact form)
- `projects.html`: my projects (currently spendGud)

## Technologies
HTML5 (semantic elements), CSS3 (Flexbox, Grid, media queries), JavaScript (no libraries).

## Features
- Shared navigation bar on both pages
- Responsive layout for desktop, tablet and phone
- Mobile menu toggle (JavaScript)
- Contact form validation (JavaScript). The form checks the fields, then opens the visitor's email app with the message filled in. It does **not** send messages by itself.
- Project cards drawn from `js/data.js`, with a category filter that appears once there are 2+ categories

## Project structure
```
index.html, projects.html
css/style.css      all styling
js/data.js         project list and email address
js/script.js       menu, form validation, project cards and filter
images/            photo.jpg, spendgud.jpg
```

## Run locally
Open the folder in VS Code and open `index.html` in a browser (or use the Live Server extension).

## Live site
Add the GitHub Pages link here after publishing.
