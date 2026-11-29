# Campus Pulse

First-semester frontend group project (**HTML / CSS / JavaScript** only).

Live site (after GitHub Pages is enabled): `https://aryannn-18.github.io/campus-pulse/`

> [!IMPORTANT]
> **MEMBER 9 (THEME UTILITY) — ENHANCEMENT & REQUIREMENTS (`branch: member-9-theme`):**
> **A basic starter version of `css/theme.css` and `js/theme.js` is already included so the site works out of the box. Your required task is to ENHANCE both files:**
> - **Upgrade the Theme Switcher UI** (replace the plain button look with a polished toggle switch / icon UI while keeping `id="theme-toggle"` working on every page).
> - **Expand `body.dark-mode` CSS classes in `css/theme.css`** (add complete Dark/Light mode styling for cards, forms, inputs, buttons, and smooth CSS transitions).
> - **Verify `js/theme.js` toggle logic** swaps the CSS class on `<body>` and persists cleanly across all 7 pages.

---

## Project Structure

Keep **all `.html` pages in the root folder** and put CSS, JS, and images in their matching folders so relative paths never break.

```text
campus-pulse/
├── index.html          # Member 2: Home Page
├── gpa.html            # Member 3: GPA Calculator
├── resources.html      # Member 4: Resource Library
├── clubs.html          # Member 5: Clubs Showcase
├── events.html         # Member 6: Events Noticeboard
├── timer.html          # Member 7: Study Timer
├── map-faq.html        # Member 8: Campus Map & FAQ
├── css/
│   ├── global.css      # Member 1: Shared colors, fonts, navbar, footer, buttons
│   ├── theme.css       # Member 9: Dark/Light mode CSS classes
│   ├── home.css        # Member 2: Home page styles
│   ├── gpa.css         # Member 3: GPA Calculator styles
│   ├── resources.css   # Member 4: Resource Library styles
│   ├── clubs.css       # Member 5: Clubs Showcase styles
│   ├── events.css      # Member 6: Events Noticeboard styles
│   ├── timer.css       # Member 7: Study Timer styles
│   └── map-faq.css     # Member 8: Campus Map & FAQ styles
├── js/
│   ├── theme.js        # Member 9: Dark/Light mode toggle logic
│   ├── gpa.js          # Member 3: GPA calculation logic
│   ├── resources.js    # Member 4: Resource category filter logic
│   ├── clubs.js        # Member 5: Club details modal logic
│   ├── events.js       # Member 6: Event list / form behavior
│   ├── timer.js        # Member 7: Pomodoro countdown logic
│   └── map-faq.js      # Member 8: FAQ accordion toggle logic
└── assets/
    └── images/         # Shared folder for all images (lowercase, no spaces)
```

---

## Member Work Assignments

| # | Role / Focus Area | GitHub Handle | Branch | Files You Own | Core Deliverables |
|---|---|---|---|---|---|
| **1** | UI Lead & Shared Layout | `@dhairyaqagrawal28` | `member-1-layout` | `css/global.css` + shared `<header>` / `<footer>` | Standard colors, fonts, buttons, shared nav & footer across pages |
| **2** | Home Page | *TBD* | `member-2-home` | `index.html`, `css/home.css` | Hero section, website purpose, static feature overview cards, hover effects |
| **3** | GPA Calculator | `@sandhanshived-creator` | `member-3-gpa` | `gpa.html`, `css/gpa.css`, `js/gpa.js` | Input form (up to 6 subjects), DOM JS average calculation & result UI |
| **4** | Resource Library | `@priyankar-28` | `member-4-resources` | `resources.html`, `css/resources.css`, `js/resources.js` | CSS Grid/Flexbox cards for study materials + JS category filter buttons |
| **5** | Clubs Showcase | *TBD* | `member-5-clubs` | `clubs.html`, `css/clubs.css`, `js/clubs.js` | Flexbox club cards, JS modal popup for club details, static HTML form |
| **6** | Events Noticeboard | `@Shubhranshu008` | `member-6-events` | `events.html`, `css/events.css`, `js/events.js` | Scrollable event list, styled dates, "Submit an Event" HTML5-validated form |
| **7** | Study Timer | *TBD* | `member-7-timer` | `timer.html`, `css/timer.css`, `js/timer.js` | Pomodoro timer using `setInterval()`, Start / Pause / Reset buttons, animations |
| **8** | Campus Map & FAQ | `@mitkhapandi` | `member-8-map-faq` | `map-faq.html`, `css/map-faq.css`, `js/map-faq.js` | Embedded Google Map `<iframe>` + JS click-event accordion FAQ |
| **9** | Theme Utility | *TBD* | `member-9-theme` | `css/theme.css`, `js/theme.js` | Dark/Light mode CSS classes on `<body>` + `#theme-toggle` switch logic |
| **10** | Integration & Git Lead | `@Aryannn-18` | `main` | Repo, `README.md`, integration, GitHub Pages | Collect files, verify links & image paths, merge PRs, deploy to GitHub Pages |

---

## Rules for Members 1–9 (Avoid Merge Conflicts!)

1. **Only edit the files assigned to you** in the table above (unless Member 1/Member 9 asks you to sync shared layout/theme updates).
2. **Do not rename files** or move `.html` files into subfolders.
3. **Put all images inside `assets/images/`** using lowercase names without spaces (for example, `assets/images/coding-club.png`).
4. **Always keep these in every HTML page:**
   - `<link rel="stylesheet" href="css/global.css">`
   - `<link rel="stylesheet" href="css/theme.css">`
   - `<script src="js/theme.js" defer></script>`

---

## How to Contribute (Git Workflow)

1. Accept the GitHub collaborator invite sent to your GitHub notifications/email.
2. Clone the repo:
   ```bash
   git clone https://github.com/Aryannn-18/campus-pulse.git
   cd campus-pulse
   ```
3. Switch to your assigned branch (already created for you):
   ```bash
   git checkout member-3-gpa
   ```
   *(Use your exact branch name from the table above.)*
4. Add your code inside your assigned files and test locally in your browser.
5. Commit and push your branch:
   ```bash
   git add .
   git commit -m "Add GPA calculator page and logic"
   git push origin member-3-gpa
   ```
6. Open a **Pull Request (PR)** on GitHub into `main`. Member 10 (`@Aryannn-18`) will review and merge it.
