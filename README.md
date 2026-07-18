# 🖥️ PortfolioOS — macOS-Style Developer Portfolio Template

Welcome to **PortfolioOS**, a premium, interactive developer portfolio that replicates a modern macOS desktop operating system environment. Built entirely with vanilla **JavaScript (ES6+)**, **HTML5**, and custom **CSS3 variables**. 

With this template, you can showcase your resume, projects, skills, and publications in a beautiful windowing system with a real terminal CLI, draggable windows, glassmorphism status bars, right-click menus, and wallpaper cycling.

---

## 🚀 Live Demo & Concept
* A Sonoma-inspired Sonoma-like animated mesh gradient wallpaper that shifts over time.
* An interactive **macOS Dock** with proximity magnification effect (icons scale up when hovered) and bouncing clicks.
* Fully draggable, stackable, minimizes-to-dock, and maximizable windows with traffic light control buttons.
* An interactive **Terminal CLI app** supporting dynamic commands, tab-completion, history, and a matrix-rain easter egg.
* Custom context menus on right-click to change wallpaper themes, open apps, or visit links.
* **Auto-generated SEO tags** and mobile responsive design.

---

## 🛠️ Quick Start

To use this template for your own portfolio, follow these three simple steps:

### 1. Clone or Copy the template directory
Copy the template files into your project workspace.

### 2. Customize your details
Open `resume-data.js` and modify the fields in the exported `RESUME` object. That's it! Every window, stat, terminal command, and link will update automatically.

```js
// resume-data.js
export const RESUME = {
  name: 'Alex Developer',
  initials: 'AD',
  tagline: 'Full-Stack Software Engineer · AI Specialist',
  bio: 'Write a paragraph about yourself here...',
  email: 'alex.developer@example.com',
  // Add your education, experience, projects, skills, etc.
}
```

### 3. Run Locally
This project uses **Vite** as a dev server. If you have Node installed:

```bash
# Install dependencies
npm install

# Run the development server
npm run dev
```

Your server will spin up at `http://localhost:5173/`.

---

## 📁 Project Structure

```
├── index.html          # Shell container (generic & template ready)
├── main.js            # Template engine (binds resume-data.js to DOM and handles OS features)
├── resume-data.js     # YOUR RESUME CONFIG (The only file you need to edit!)
├── style.css          # ~1900 lines of premium macOS glassmorphism styling
├── package.json       # Vite config & dev dependencies
```

---

## ⚙️ Customization Guide

### Social Icons
Provide links to your GitHub, LinkedIn, Twitter, etc., inside `resume-data.js`. If you leave any URL empty (`''`), it will automatically hide from the contact page and the terminal `social` list.

### Desktop Shortcuts
Add or remove entries from the `desktopIcons` array to render shortcut icons on your desktop screen:
```js
desktopIcons: [
  { emoji: '🐙', label: 'GitHub', url: 'https://github.com/username' }
]
```

### Terminal Commands
The terminal dynamically registers commands based on your resume sections. Typing `help` will output all commands. Type `sudo hire <your_firstname>` to reveal a special hiring approval card!

---

## 🌐 Deployment

Deploy your new portfolio in seconds to any static hosting provider:

### Vercel / Netlify
1. Connect your GitHub repository.
2. Set build command to: `npm run build`
3. Set output directory to: `dist`
4. Click deploy!

### GitHub Pages
Configure your repository to build and deploy from the `gh-pages` branch using a simple GitHub Action or built-in workflow.

---

## 📄 License
This project is open-source and available under the [MIT License](LICENSE).

---

## 🧭 Credits & Attribution
This template was originally designed and developed by **Sanskar Bansal**. If you use this template, please consider keeping the attribution link in the "About OS" modal or linking back to:
* **LinkedIn**: [https://www.linkedin.com/in/sanskarbansal05/](https://www.linkedin.com/in/sanskarbansal05/)
* **GitHub**: [https://github.com/code-sans](https://github.com/code-sans)

