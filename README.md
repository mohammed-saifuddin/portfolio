# Mohammed Saifuddin: Portfolio

A dark, animated portfolio built with React and Vite.

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:5173

## Edit content

Your content lives in **`src/data.js`**: profile, skills, experience, projects, courses and education.
Fill in `linkedin`, `resume`, and the project `github` / `live` links to show them.
To add a resume download, put the PDF in a `public/` folder and set `resume: './your-file.pdf'`.

## Deploy to GitHub Pages

1. Create a repo on GitHub. Name it `mohammed-saifuddin.github.io` for a root URL, or use any name, e.g. `portfolio`.
2. Push this folder:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/mohammed-saifuddin/<repo-name>.git
   git push -u origin main
   ```
3. On GitHub, go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
4. The workflow in `.github/workflows/deploy.yml` builds and publishes the site on every push to `main`.
   Your site will be live at `https://mohammed-saifuddin.github.io/<repo-name>/`.
