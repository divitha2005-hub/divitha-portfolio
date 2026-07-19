# Gondu Divitha | Personal SDE & AI Portfolio

A sleek, responsive, and dynamic personal portfolio built with **React (Vite)** and **Tailwind CSS v4.0** (with custom dark/light theme switching variables).

This project highlights software engineering foundations (Java, OOP, DSA, SQL) and artificial intelligence/machine learning competencies (Python, PyTorch).

---

## 🛠️ Tech Stack & Features

-   **React + Vite**: High-performance module bundler for fast loading times.
-   **Tailwind CSS v4.0**: Styling compiled via the built-in Vite plugin.
-   **Dynamic Typewriter Header**: Loops through developer titles.
-   **Interactive Console (Terminal)**: Simulates a system configuration console typing logic and command output logs.
-   **Showroom Tabs**: View details for different software/AI projects including outcomes, processes, and code previews.
-   **Filters**: Sort skills dynamically by stack category (SDE, AI/ML, Tools).
-   **Light/Dark mode toggle**: Persistent selection utilizing `sessionStorage` (strictly session-based, not localStorage).
-   **Copy Clipboard utility**: Copy email address with checkmark visual confirmations.

---

## 🚀 How to Run Locally

### Prerequisites
Make sure you have [Node.js](https://nodejs.org) installed on your system.

### 1. Install Dependencies
Navigate to the directory and run:
```bash
npm install
```

### 2. Run Development Server
Start the local server:
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your default web browser.

---

## 🌐 Deploy to Production (Vercel / Netlify / GitHub Pages)

### Build the Project
Compile the static build files:
```bash
npm run build
```
This generates a production bundle in the `dist/` directory.

### Deploying to GitHub Pages
1. Install `gh-pages` helper package:
   ```bash
   npm install gh-pages --save-dev
   ```
2. Add these properties inside `package.json`:
   *   `"homepage": "https://YOUR_GITHUB_USERNAME.github.io/portfolio"`
   *   Under `"scripts"`, add:
       *   `"predeploy": "npm run build"`
       *   `"deploy": "gh-pages -d dist"`
3. Deploy the project:
   ```bash
   npm run deploy
   ```
4. On GitHub settings -> **Pages** tab, set the deploy branch source to `gh-pages` and save.
