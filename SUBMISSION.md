# Submission Checklist

Complete all three submissions below before the deadline.

---

## Submission 1 — Publish the project

Deploy the app and submit the **live URL**.

### Option A: Vercel (recommended)

1. Push code to GitHub (see Submission 2).
2. Go to [vercel.com](https://vercel.com) and sign in with GitHub.
3. Click **Add New → Project** and import your repository.
4. Use these settings (Vercel usually auto-detects them):
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. Click **Deploy**.
6. Copy the live URL (e.g. `https://your-project.vercel.app`) and submit it.

### Option B: Netlify

1. Go to [netlify.com](https://netlify.com) → **Add new site → Import an existing project**.
2. Connect GitHub and select your repo.
3. Build command: `npm run build` | Publish directory: `dist`
4. Deploy and copy the live URL.

### Option C: Manual deploy via Vercel CLI

```bash
npm install -g vercel
vercel login
vercel --prod
```

---

## Submission 2 — GitHub + Google Drive ZIP

### Step 1: Push to GitHub

```bash
cd /Users/satwikgunda/Documents/my_project/tacanique_assignment
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git push -u origin main
```

Create the repo first at [github.com/new](https://github.com/new) (public, no README).

### Step 2: Download ZIP from GitHub

1. Open your repository on GitHub.
2. Click the green **Code** button.
3. Choose **Download ZIP**.

### Step 3: Upload ZIP to Google Drive

1. Go to [drive.google.com](https://drive.google.com).
2. Click **New → File upload** and select the ZIP.
3. Right-click the file → **Share**.
4. Set access to **Anyone with the link** (Viewer).
5. Copy the share link.

Video guide: https://bit.ly/3i0Wu7o

### What to submit

- GitHub repository link
- Google Drive link to the ZIP file

---

## Submission 3 — Screen recording

Record a video demonstrating **all features**:

| Feature | What to show |
|---|---|
| View users | Page loads with user table |
| Search | Type in search box, results filter |
| Sort | Click column headers |
| Filter | Open filter popup, apply filters, reset |
| Pagination | Change page size (10/25/50/100), next/previous |
| Add user | Fill form, submit, see new row + toast |
| Edit user | Click Edit, form loads from API, save changes |
| Delete user | Click Delete, confirm, row removed + toast |
| Validation | Submit empty/invalid form, see errors |
| Responsive | Resize browser or show mobile view |

### Recording tools (Mac)

- **QuickTime:** File → New Screen Recording
- **macOS:** `Cmd + Shift + 5` → Record Selected Portion

### Upload to Google Drive

1. Upload the video file to Google Drive.
2. Share with **Anyone with the link** (Viewer).
3. Submit the Drive link.

---

## Quick copy template for email/form

```
Submission 1 - Live Demo URL:
https://your-project.vercel.app

Submission 2 - GitHub Repository:
https://github.com/YOUR_USERNAME/YOUR_REPO_NAME

Submission 2 - Google Drive ZIP:
https://drive.google.com/file/d/XXXX/view?usp=sharing

Submission 3 - Screen Recording:
https://drive.google.com/file/d/XXXX/view?usp=sharing
```
