# Himanshu Yadav - Performance Marketing Portfolio

A fast, elegant, responsive multi-page marketing portfolio website engineered specifically for **Himanshu Yadav** (Performance Marketing Lead, IIT Bombay alum).

Built with semantic HTML5, modern CSS3 (custom properties, flexbox/grid), and lightweight vanilla JavaScript. Designed for zero-dependency static deployment on **GitHub Pages**.

---

## 📁 Repository Structure

```
d:/personal-portfolio/
│
├── index.html                   # Homepage: Hero, Impact stats, Industries, Featured Case Studies, Skills
├── case-studies.html            # Case studies catalog with category filtering
├── about.html                   # Professional bio, philosophy, 10+ year career timeline, IIT Bombay credentials
├── services.html                # Capabilities, strategic growth advisory, and engagement models
├── contact.html                 # Direct contact form (Formspree-ready), email, phone, and LinkedIn
│
├── case-studies/
│   ├── ai-saas-revenue-growth.html          # Case Study 1: +60% YoY revenue with flat CAC (AI/IT SaaS)
│   ├── europe-latam-sem-expansion.html      # Case Study 2: +250% YoY revenue in Europe & LATAM (SEM)
│   ├── edtech-organic-search-ranking.html   # Case Study 3: Top 5 Google rankings in <6 months (EdTech SEO)
│   ├── gaming-app-installs-growth.html      # Case Study 4: +60% YoY mobile app installs (Gaming Meta & TikTok)
│   └── fmcg-digital-marketing-maturity.html # Case Study 5: Digital marketing maturity audit (FMCG giant)
│
├── css/
│   └── style.css                # Polished executive design system, typography, animations, responsive layouts
│
├── js/
│   └── main.js                  # Mobile navigation toggle, category filter, active nav highlighter
│
└── assets/
    ├── images/
    │   └── avatar.jpg           # Studio Ghibli inspired portrait avatar of Himanshu Yadav
    └── Himanshu_Yadav_Resume.pdf# Downloadable resume PDF
```

---

## 🚀 How to Preview Locally

You can open `index.html` directly in any web browser, or launch a quick local development server:

```powershell
# Inside d:\personal-portfolio:
python -m http.server 8000
```
Then open [http://localhost:8000](http://localhost:8000) in your browser.

---

## 🌐 Step-by-Step GitHub Pages Hosting Guide

Follow these simple steps to put your portfolio live on the internet with a free `https://<username>.github.io` address:

### Step 1: Create a New Repository on GitHub
1. Log in to your GitHub account at [github.com](https://github.com).
2. Click the **`+`** icon at the top right &rarr; **New repository**.
3. Choose a repository name:
   - **Option A (Personal Site URL)**: Name it `<your-github-username>.github.io` (e.g. `himanshuyadav.github.io`). This will make your site live directly at `https://himanshuyadav.github.io`.
   - **Option B (Project URL)**: Name it `portfolio` or `personal-portfolio`. The site will be live at `https://<your-username>.github.io/personal-portfolio/`.
4. Leave it **Public** and do **NOT** check "Add a README" (since you already have your files here).
5. Click **Create repository**.

### Step 2: Push Your Local Code to GitHub
Open your terminal in `d:\personal-portfolio` (PowerShell or Git Bash) and run:

```powershell
# 1. Initialize git (if not already done)
git init

# 2. Add all portfolio files
git add .

# 3. Commit the files
git commit -m "Initial commit: Himanshu Yadav Performance Marketing Portfolio"

# 4. Set default branch to main
git branch -M main

# 5. Link to your GitHub repository (replace with your actual GitHub URL)
git remote add origin https://github.com/<your-github-username>/<your-repo-name>.git

# 6. Push to GitHub
git push -u origin main
```

### Step 3: Activate GitHub Pages (1-Click)
1. Go to your repository on GitHub.
2. Click **Settings** (tab on the top right of the repo).
3. In the left sidebar under *Code and automation*, click **Pages**.
4. Under **Build and deployment**:
   - **Source**: Select `Deploy from a branch`.
   - **Branch**: Select `main` and folder `/(root)`.
5. Click **Save**.
6. Wait 60 to 90 seconds. GitHub will display a message:
   > *"Your site is live at https://..."*

---

## 📬 Activating the Contact Form (Free via Formspree)
1. Go to [formspree.io](https://formspree.io) and create a free account.
2. Click **New Form** and name it "Portfolio Contact".
3. Copy your unique Form ID (e.g. `xpzvvkwq`).
4. In `contact.html`, line 61:
   ```html
   <!-- Replace YOUR_FORMSPREE_ID with your Formspree ID: -->
   <form id="contactForm" action="https://formspree.io/f/xpzvvkwq" method="POST">
   ```
5. Commit and push:
   ```powershell
   git add contact.html
   git commit -m "Update Formspree ID"
   git push
   ```
Every time a hiring manager or client submits the form, you will receive an immediate email at your inbox!

---

## 🎨 Customizing Details
- **Avatar**: You can swap `assets/images/avatar.jpg` anytime with an updated portrait.
- **Resume**: Whenever you update your resume, simply overwrite `assets/Himanshu_Yadav_Resume.pdf`.
