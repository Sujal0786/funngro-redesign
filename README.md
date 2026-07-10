# Funngro Redesign Project

A professional, responsive, and SEO-friendly redesign of the Funngro landing page ecosystem, containing dedicated portals for Companies and Teenagers. Built strictly with standard HTML5, CSS3, and Vanilla JavaScript, ready for direct deployment on GitHub Pages.

## Project Overview

This redesign is a modern, responsive, and fast two-page startup-style application focusing on high-end aesthetics (using deep dark navy and vibrant neon green) and premium micro-interactions.

- **Company Portal (`index.html`)**: Focuses on connecting companies with teenage freelancers for tasks like graphic design, content writing, video editing, and development.
- **Teens Portal (`teens.html`)**: Encourages teenagers (aged 14–20) to register, acquire skills, take assessments, complete corporate gigs, and build portfolios.

## Features

- **Semantic HTML5 & WAI-ARIA**: Screen reader navigation (skip links, focus indicator) and ARIA attributes for full accessibility.
- **Vibrant CSS Styling**: Custom responsive grid structures, transition animations, glassmorphic headers, and scroll reveals without external UI frameworks.
- **Accessible Interactions**: FAQ accordions, full-screen mobile menu drawer, and project request modal sheets.
- **Form Validation**: Clean Vanilla JavaScript client-side validations for emails, 10-digit mobile phone numbers, and required details.
- **Complete SEO Configuration**: Microdata JSON-LD schemas (Organization, Website, FAQPage, BreadcrumbList), Facebook Open Graph, Twitter Cards, canonical anchors, and image alt logs.

## Folder Structure

```text
funngro-redesign/
├── index.html          # Companies Portal page
├── teens.html          # Teenagers Portal page
├── styles.css          # Design System, layout grid, variables & animations
├── script.js           # Client-side mobile menu, FAQ, form validate
├── robots.txt          # Crawler instructions
├── sitemap.xml         # SEO search mapping
├── site.webmanifest    # Mobile manifest configuration
├── 404.html            # Custom error router
├── README.md           # Documentation
└── assets/
    ├── images/         # Placeholders for generated web assets
    ├── icons/          # Project specific graphic templates
    └── favicon/        # Android, Apple, and web favicon icons
```

## How to Run Locally

Since this project consists of raw HTML, CSS, and JS, you do not need to install any compilers or dependency loaders.

1. **Option A: Direct Browser Launch**
   - Double-click `index.html` on your desktop or file browser. The relative links will resolve perfectly.
2. **Option B: Live Server Extension**
   - If using VS Code, install the "Live Server" extension, open the directory, and click **Go Live** to launch the site at `http://127.0.0.1:5500/`.
3. **Option C: Simple Local HTTP Server**
   - Open your terminal in the directory and run:
     ```bash
     python3 -m http.server 8000
     ```
   - Open your browser and navigate to `http://localhost:8000`.

## How to Deploy on GitHub Pages

1. Create a new repository on GitHub named `funngro-redesign`.
2. Push all the contents of the `funngro-redesign/` directory to the `main` branch.
3. On your repository page, click **Settings** (gear icon).
4. Navigate to the **Pages** menu on the left sidebar.
5. Under **Build and deployment**, select **Deploy from a branch** as the source.
6. Set the branch to `main` and folder to `/ (root)`.
7. Click **Save**.
8. Wait 1-2 minutes for the workflow to complete. GitHub will provide a link like:
   `https://USERNAME.github.io/funngro-redesign/`

## How to Change Canonical URLs & JSON-LD Schemas

Once deployed, you should replace the placeholder URL (`https://sujal6067.github.io/funngro-redesign`) with your official deployment URL.

1. **In `index.html`**:
   - Locate line 10: `<link rel="canonical" href=".../index.html">`
   - Locate the JSON-LD script (lines 38–78) and update organization `@id`, website `@id`, and breadcrumb URLs.
2. **In `teens.html`**:
   - Locate line 10: `<link rel="canonical" href=".../teens.html">`
   - Locate the JSON-LD script (lines 38–74) and update breadcrumb links.

## How to Update sitemap.xml

Open `sitemap.xml` and update the `<loc>` elements to reflect your final GitHub Pages deployment domain:

```xml
<loc>https://USERNAME.github.io/funngro-redesign/index.html</loc>
```

## How to Run Lighthouse

Lighthouse checks performance, accessibility, SEO, and best practices.

1. Open the deployed website in Google Chrome.
2. Press `F12` or right-click and select **Inspect** to launch Developer Tools.
3. Click the **Lighthouse** tab in the top menu bar.
4. Set device mode to **Mobile** or **Desktop**.
5. Select all categories (Performance, Accessibility, Best Practices, SEO).
6. Click **Analyze page load**.
7. Keep code optimized by making sure images have `width` and `height` settings, and inline script code is deferred.

## Final Submission Instructions

Ensure all links (CSS, JS, links between `index.html` and `teens.html`) remain relative (`teens.html`, `styles.css`) so they can adapt to sub-directories on GitHub Pages. Avoid using absolute root slashes (like `/styles.css` or `/teens.html`) which can break on customized repositories.
