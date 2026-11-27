<div align="center">
<img src="logo.webp" alt="Autocraft Web Logo" width="110" />
# AUTOCRAFT WEB
 
**Premium websites for growing businesses.**
 
Fast, modern and mobile-first websites built in Surat, delivered across India.
 
![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-11-black?logo=framer&logoColor=white)
![Responsive](https://img.shields.io/badge/Mobile-First-0066FF)
 
</div>
---
 
## About
 
This is the official agency website of **Autocraft Web**, a web development and AI automation agency based in **Surat, Gujarat, India**.
 
The site presents our services, past work, working process, FAQs and a contact form that opens a ready-made WhatsApp message, so clients can reach us in seconds.
 
## Features
 
- **Smooth animations** with Framer Motion: scroll reveals, hover effects, animated hero and a cursor glow
- **Black + electric blue** premium design, fully custom CSS (no UI library)
- **Services section**: business website, landing page, online store, redesign, SEO setup, care and support
- **Portfolio section** with 3 screenshots per project, details and live links
- **5-step process**: Talk, Design, Build, Test, Launch
- **FAQ accordion** for common client questions
- **WhatsApp contact form**: the form fills a message and opens WhatsApp directly
- **Fully responsive** and respects `prefers-reduced-motion`
- **SEO-ready** meta tags and a fast Vite build
## Tech Stack
 
| Tool | Use |
| --- | --- |
| React 18 | UI components |
| Vite 5 | Dev server and build tool |
| Framer Motion 11 | Animations |
| Plain CSS | Styling |
| Google Fonts | Outfit and DM Sans |
 
## Featured Projects
 
| Project | Type | Tech |
| --- | --- | --- |
| [Aarohi Sarees](https://saree-ecommerce-website.netlify.app) | Saree e-commerce store | HTML, CSS, JavaScript |
| [Next Zodi](https://nextzodi.netlify.app/) | Clothing e-commerce website | React, CSS, JavaScript |
| [Royal Glow](https://jewellery-ecommerce-website.netlify.app/) | Jewellery website (concept) | HTML, CSS, JavaScript |
| [Om Beary Care](https://om-beauty-care.netlify.app/) | Baby care product website | React, CSS, JavaScript |
| [Nayan Portfolio](https://nayann-portfolio.netlify.app/) | Personal portfolio | React, CSS, JavaScript |
 
## Project Structure
 
```
autocraft-web-react/
├── public/
│   ├── logo.webp
│   └── projects/            # 1.webp, 2.webp, 3.webp for each project
├── src/
│   ├── App.jsx              # All sections and components
│   ├── data.js              # Contact details + project data (edit this)
│   ├── main.jsx             # React entry point
│   └── styles.css           # Global styles
├── index.html
├── vite.config.js
└── package.json
```
 
## Getting Started
 
**Requirements:** [Node.js](https://nodejs.org) (LTS version)
 
```bash
# 1. Clone the repository
git clone https://github.com/<your-username>/autocraft-web-react.git
cd autocraft-web-react
 
# 2. Install dependencies
npm install
 
# 3. Start the dev server
npm run dev
```
 
Open the link shown in the terminal (usually `http://localhost:5173`).
 
## Scripts
 
| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Creates a production build in `dist/` |
| `npm run preview` | Previews the production build locally |
 
## Customization
 
Almost everything is editable from **`src/data.js`**:
 
**1. Contact details**
 
```js
export const CONFIG = {
  whatsapp: "917859815617", // country code, no "+"
  phone: "+91 7859815617",
  email: "autocraftweb.in@gmail.com",
  city: "Surat, Gujarat, India",
  instagram: "https://instagram.com/...",
  linkedin: "https://linkedin.com/...",
};
```
 
**2. Projects**
 
- Edit the name, description, tech and live `url` of each project in the `PROJECTS` array.
- Replace the screenshots in `public/projects/<FOLDER>/` with your own (`1.webp`, `2.webp`, `3.webp`, keep the same names).
- To add a new project, create a new folder in `public/projects/` and copy one block in `data.js`.
- If `url` is `"#"`, the button shows "Live link coming soon".
**3. Logo**
 
Replace `public/logo.webp` with your own logo.
 
## Deployment
 
```bash
npm run build
```
 
Upload the generated `dist/` folder to **Netlify** or **Vercel**, or connect this GitHub repo directly for automatic deploys.
 
| Setting | Value |
| --- | --- |
| Build command | `npm run build` |
| Output directory | `dist` |
 
## Contact
 
**Autocraft Web**, Surat, Gujarat, India
 
- Email: autocraftweb.in@gmail.com
- WhatsApp: [+91 78598 15617](https://wa.me/917859815617)
- Instagram: [@Autocraft.web](https://instagram.com/Autocraft.web)
---
 
<div align="center">
Built with care by **Nayan** at **Autocraft Web**
 
If you like this project, give it a star.
 
</div>
 
