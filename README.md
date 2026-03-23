<<<<<<< HEAD
# 🌌 Muskaan Sharma — Galaxy Portfolio

A futuristic, highly interactive developer portfolio built with **React.js**, **Framer Motion**, and **Tailwind CSS**.

---

## ✨ Features

- 🌟 Animated starfield background with nebula blobs
- 🔭 Custom glowing cursor with smooth lag effect
- 🚀 Preloader animation with orbit rings
- ⌨️ Typing animation in hero section
- 🎞️ Scroll-triggered reveal animations (Framer Motion)
- 📊 Animated skill progress bars
- 🃏 3D tilt hover effects on project & skill cards
- 🖱️ Smooth scrolling + scroll progress indicator bar
- ⬆️ Back to Top button
- 🌙 Full dark mode — glassmorphism UI
- 📱 Fully responsive (mobile, tablet, desktop)
- 📬 Contact form (EmailJS-ready)

---

## 📂 Folder Structure

```
muskaan-portfolio/
├── public/
│   └── index.html
├── src/
│   ├── assets/
│   │   └── images/           ← Add your images here
│   │       ├── profile.jpg
│   │       ├── project1.jpg
│   │       ├── project2.jpg
│   │       ├── project3.jpg
│   │       ├── project4.jpg
│   │       ├── lpu.jpg
│   │       ├── school1.jpg
│   │       └── school2.jpg
│   ├── components/
│   │   ├── About.jsx
│   │   ├── Achievements.jsx
│   │   ├── Contact.jsx
│   │   ├── CustomCursor.jsx
│   │   ├── Education.jsx
│   │   ├── Hero.jsx
│   │   ├── Navbar.jsx
│   │   ├── Preloader.jsx
│   │   ├── Projects.jsx
│   │   ├── Skills.jsx
│   │   └── StarField.jsx
│   ├── data/
│   │   └── portfolioData.js  ← Edit all content here
│   ├── App.js
│   ├── index.js
│   └── index.css
├── package.json
├── tailwind.config.js
└── README.md
```

---

## 🚀 How to Run

### Step 1 — Install Node.js
Download and install Node.js (v18+) from https://nodejs.org

### Step 2 — Install dependencies
```bash
cd muskaan-portfolio
npm install
```

### Step 3 — Start development server
```bash
npm start
```
Opens at **http://localhost:3000**

### Step 4 — Build for production
```bash
npm run build
```

---

## 🖼️ Adding Your Images

Open `src/data/portfolioData.js` and replace the `null` values:

```js
// Profile photo
profileImage: require('../assets/images/profile.jpg'),

// Project images
image: require('../assets/images/project1.jpg'),

// Education images
image: require('../assets/images/lpu.jpg'),
```

**Recommended image sizes:**
| Image | Size |
|-------|------|
| Profile photo | 400×400 px (square) |
| Project images | 800×450 px (16:9) |
| Institution images | 800×400 px |

---

## ✏️ Editing Your Content

All portfolio content is in one file: **`src/data/portfolioData.js`**

- `personalInfo` — name, bio, social links
- `skills` — categories and proficiency levels
- `projects` — title, description, tech stack, GitHub link
- `education` — institutions and scores
- `achievements` — awards and milestones
- `certifications` — certificates list
- `participation` — fest/event participation

---

## 📬 Setting Up Contact Form (EmailJS)

1. Sign up at https://www.emailjs.com (free tier available)
2. Create a service and email template
3. In `src/components/Contact.jsx`, replace the `handleSubmit` function:

```js
import emailjs from '@emailjs/browser';

const handleSubmit = (e) => {
  e.preventDefault();
  emailjs.send(
    'YOUR_SERVICE_ID',
    'YOUR_TEMPLATE_ID',
    form,
    'YOUR_PUBLIC_KEY'
  ).then(() => setStatus("sent"));
};
```

---

## 🎨 Customizing Colors

Edit `src/index.css` CSS variables:
```css
:root {
  --cosmic-cyan: #00F5FF;    /* Primary accent */
  --cosmic-purple: #BD00FF;  /* Secondary accent */
  --cosmic-pink: #FF006E;    /* Tertiary accent */
  --cosmic-gold: #FFD700;    /* Awards color */
}
```

---

## 🌐 Deploying to GitHub Pages

```bash
npm install --save-dev gh-pages
```

Add to `package.json`:
```json
"homepage": "https://muskaan-Sharma10.github.io/portfolio",
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d build"
}
```

Then run:
```bash
npm run deploy
```

---

## 🛠️ Tech Stack

| Technology | Purpose |
|-----------|---------|
| React.js 18 | UI Framework |
| Framer Motion 11 | Animations |
| Tailwind CSS | Styling |
| react-type-animation | Typing effect |
| react-intersection-observer | Scroll reveal |
| HTML5 Canvas | Starfield background |
| @emailjs/browser | Contact form |

---

*Portfolio by Muskaan Sharma — B.Tech CSE, LPU*
=======
# Personal-Portfolio
Personal Portfolio Website showcasing my full-stack projects, technical skills, and development journey | Built with React &amp; Tailwind CSS
🚀 Personal Portfolio Website

This is my personal portfolio website designed to showcase my projects, technical skills, and experience as a Full Stack Developer. The website provides a clean and interactive interface for recruiters and visitors to explore my work and get in touch.

✨ Features

📌 Responsive and modern UI design

📁 Projects section highlighting real-world applications

🧠 Skills and technologies overview

📬 Contact section for easy communication

⚡ Fast and optimized performance

🛠️ Tech Stack

React.js

Tailwind CSS

JavaScript

HTML5 & CSS3

🎯 Purpose

The goal of this portfolio is to present my work in a structured and professional manner, making it easier for recruiters and collaborators to evaluate my capabilities and projects.
>>>>>>> 71d522db8c394755b3566191b22ff13c4cdb4f18
