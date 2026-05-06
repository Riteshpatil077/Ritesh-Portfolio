# Ritesh Patil - Professional Portfolio

An advanced, high-performance, and dynamic portfolio website designed to impress recruiters with a modern UI/UX, smooth animations, and a centralized JSON-based content management system.

## 🌟 Features

- **Centralized Content Management (CMS)**: Update all your personal details, projects, skills, experience, and blog posts via a single `portfolio.config.json` file without touching any HTML or JavaScript.
- **Custom Interactive Background**: A lightweight, custom-built particle engine on the hero section that reacts to mouse movements.
- **Dynamic Theming**: Full support for Dark and Light modes with seamless transitions and `localStorage` persistence.
- **Premium UI/UX**: 
  - Custom dot-and-ring cursor with hover states.
  - Scroll progress bar.
  - Scroll-triggered animations using AOS (Animate On Scroll).
  - Modern, glassmorphism-inspired UI elements and gradient text.
- **Fully Responsive**: Carefully crafted CSS media queries ensure the site looks stunning on desktops, tablets, and mobile devices.
- **Hidden Easter Egg**: Konami code integration for an extra layer of interactive fun!

## 📂 Project Structure

```text
portfolio/
├── config/
│   └── portfolio.config.json    # Single source of truth for all content
├── assets/
│   ├── css/
│   │   ├── style.css            # Base styles, variables, nav, and hero
│   │   ├── style2.css           # About, Skills, Projects, Experience styles
│   │   └── style3.css           # Testimonials, Blog, Contact, Footer, Responsive
│   └── js/
│       ├── app.js               # Config loader, navbar, hero, core utilities
│       ├── app2.js              # Projects, Skills, Experience rendering
│       ├── app3.js              # Contact, Footer, form validation
│       └── particles.js         # Custom canvas particle engine
├── index.html                   # Main semantic HTML structure
└── README.md                    # Project documentation
```

## 🚀 Getting Started

This portfolio is built with pure Vanilla HTML, CSS, and JavaScript. No build steps or heavy node modules are required!

### Running Locally

To view the site locally, you must serve it over a local web server (to bypass CORS restrictions when loading the local JSON config file).

**Option 1: Using Node.js / NPX**
```bash
npx serve .
```

**Option 2: Using Python**
```bash
python -m http.server 3000
# or for Python 2
python -m SimpleHTTPServer 3000
```

**Option 3: Using VS Code**
Install the **Live Server** extension, right-click `index.html`, and select "Open with Live Server".

## 📝 How to Update Your Content

You never have to touch the HTML or JS to update your portfolio content!

1. Open `config/portfolio.config.json`.
2. Edit the relevant JSON objects:
   - **`personal`**: Your name, tagline, bio, contact info, and social links.
   - **`skills`**: Add or remove skills, change proficiency levels, and categorize them.
   - **`projects`**: Add new projects, thumbnail images, tech stacks, and live/github links.
   - **`experience`**: Update your work history and achievements.
   - **`blog`**: Add new blog post links and excerpts.
   - **`seo`**: Update your meta title, description, and keywords for search engines.
3. Save the file and refresh your browser. The JavaScript engine will automatically parse the JSON and re-render the HTML components.

## 🛠️ Built With
- Semantic HTML5
- CSS3 (Vanilla, CSS Variables, Flexbox/Grid)
- JavaScript (ES6+)
- [AOS (Animate On Scroll)](https://michalsnik.github.io/aos/)
- [FontAwesome](https://fontawesome.com/) (Icons)
- [DevIcon](https://devicon.dev/) (Technology Icons)

---
*Crafted with ❤️ and code.*
