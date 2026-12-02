<div align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=0:00f5ff,100:ff00ff&height=200&section=header&text=DevDipesh%20Portfolio&fontSize=60&fontColor=fff&animation=fadeIn&fontAlignY=35" width="100%" />
</div>

<p align="center">
  <img src="https://readme-typing-svg.herokuapp.com?font=Orbitron&weight=700&size=22&duration=3000&pause=1000&color=00F5FF&center=true&vCenter=true&width=600&lines=HI%2C+I'M+DIPESH;SYSTEMS+ARCHITECT;AI+ENGINEER;CSE+STUDENT" alt="Typing SVG" />
</p>

<p align="center">
  <a href="https://dipesh-portfolio-git-main-dipeshgirase12-ais-projects.vercel.app" target="_blank">
    <img src="https://img.shields.io/badge/LIVE_DEMO-00f5ff?style=for-the-badge&logo=vercel&logoColor=black&labelColor=1a1a2e" alt="Live Demo" />
  </a>
  <a href="https://github.com/dipeshgirase12-ai/Dipesh-portfolio" target="_blank">
    <img src="https://img.shields.io/badge/SOURCE_CODE-ff00ff?style=for-the-badge&logo=github&logoColor=white&labelColor=1a1a2e" alt="Source Code" />
  </a>
  <a href="LICENSE">
    <img src="https://img.shields.io/badge/LICENSE-MIT-00ff88?style=for-the-badge&labelColor=1a1a2e" alt="License" />
  </a>
</p>

<br />

<!-- DIVIDER -->
<div align="center">
  <img src="https://user-images.githubusercontent.com/74038190/212284115-f47cd8ff-2ffb-4b04-b5bf-4d1c14c0247f.gif" width="100%" height="8" />
  <br /><br />
  <img src="https://user-images.githubusercontent.com/74038190/212284158-e840e285-6645-4c9f-b75e-8b09b0de1c3a.gif" width="400" alt="Portfolio Preview" />
  <br /><br />
  <img src="https://user-images.githubusercontent.com/74038190/212284115-f47cd8ff-2ffb-4b04-b5bf-4d1c14c0247f.gif" width="100%" height="8" />
</div>

<br />

---

## 🚀 Overview

A **cyber-themed portfolio** website showcasing projects, skills, certifications, and achievements — built with a Matrix/Tron-inspired aesthetic.

| Feature | Description |
|---------|-------------|
| ⚡ **Hero Section** | 3D particle sphere with glitch text & animated counters |
| 🖥️ **Terminal Interface** | Interactive CLI with custom commands |
| 🎯 **Project Cards** | Hover overlays with live demo & GitHub links |
| 🏆 **Certifications** | Filterable, sortable showcase with modal previews |
| 🤖 **Orbi AI Assistant** | Scroll-aware friendly greetings and portfolio Q&A in English, Hindi, or Marathi |
| 🌓 **Theme Toggle** | Dark/Light mode switch |

---

## 🛠️ Tech Stack

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" />
  <img src="https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white" />
</p>

<p align="center">
  <code>HTML5</code> •
  <code>CSS3</code> •
  <code>JavaScript</code> •
  <code>Canvas API</code> •
  <code>Intersection Observer</code>
</p>

---

## 📁 Project Structure

```
📦 DevDipesh Portfolio
├── 📄 DevDipesh Portfolio.code-workspace # VS Code workspace setup
├── 📄 netlify.toml            # Netlify publish settings
├── 📄 vercel.json             # Vercel deployment settings
├── 📄 portfolio/
│   ├── 📄 index.html          # Main entry point
│   ├── 📄 package.json
│   ├── 📁 assets/
│   │   ├── 📁 certificates/   # Certificate images and documents
│   │   ├── 📁 css/            # Site theme and Orbi assistant styles
│   │   ├── 📁 documents/      # CV and resume
│   │   ├── 📁 icons/
│   │   ├── 📁 images/         # Profile and other images
│   │   └── 📁 js/             # Site theme and Orbi assistant scripts
│   └── 📁 components/         # Standalone HTML fragments
├── 📄 package.json
├── 📄 README.md
├── 📄 TODO.md
└── 📄 LICENSE
```

The active page loads the HUD theme and Orbi assistant assets. Other stylesheets
and scripts are kept organized under `assets/` but are not loaded by
`index.html`.

## 💻 Open in VS Code

1. Open `DevDipesh Portfolio.code-workspace` in VS Code.
2. Open `portfolio/index.html` and use **Go Live** to preview the static site
   (the workspace recommends the Live Server extension).
3. Orbi answers questions from the portfolio locally. Its language setting
   supports automatic detection, English, Hindi, and Marathi. Speech and
   microphone features depend on browser support and microphone permissions.
   Orbi greets visitors once when they begin scrolling; tap the robot, choose a
   suggested topic, type a question, or use the microphone to explore Dipesh's
   portfolio. Replies are grounded in the portfolio information.

---

## 🚀 Deployment

This site is deployed on **Vercel** with continuous deployment from the `main` branch.

| Step | Action |
|------|--------|
| 1 | Push code to `main` branch |
| 2 | Vercel auto-detects changes |
| 3 | Site rebuilds and deploys automatically |

```bash
git add .
git commit -m "Update portfolio"
git push origin main
```

### Vercel Configuration

The site uses a **static HTML/CSS/JS** setup with the portfolio folder as its
static output:

- **Framework:** Other / None
- **Build Command:** Disabled (no build step needed)
- **Output Directory:** `portfolio/`

The root `vercel.json` and `netlify.toml` keep deployment settings at the
repository root. Orbi is a static client-side assistant and requires no
serverless API.

---

## 🔗 Links

<p align="center">
  <a href="https://github.com/dipeshgirase12-ai" target="_blank">
    <img src="https://img.shields.io/badge/GitHub-1a1a2e?style=for-the-badge&logo=github&logoColor=white" />
  </a>
  <a href="https://www.linkedin.com/in/dipesh-girase-4598b52b2" target="_blank">
    <img src="https://img.shields.io/badge/LinkedIn-1a1a2e?style=for-the-badge&logo=linkedin&logoColor=0A66C2" />
  </a>
  <a href="https://www.instagram.com/rajput_dipesh_46" target="_blank">
    <img src="https://img.shields.io/badge/Instagram-1a1a2e?style=for-the-badge&logo=instagram&logoColor=E4405F" />
  </a>
  <a href="mailto:dipesh.girase12@gmail.com">
    <img src="https://img.shields.io/badge/Email-1a1a2e?style=for-the-badge&logo=gmail&logoColor=EA4335" />
  </a>
</p>

---

<p align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=0:ff00ff,100:00f5ff&height=120&section=footer" width="100%" />
</p>

<p align="center">
  <sub>Built with ❤️ by Dipesh Girase | MIT License</sub>
</p>