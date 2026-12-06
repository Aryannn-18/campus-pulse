<div align="center">

# Campus Pulse

**First-Semester Web Development Frontend Group Project (`HTML` • `CSS` • `JavaScript`)**

**Live Site (GitHub Pages):** https://aryannn-18.github.io/campus-pulse/  
**Repository:** https://github.com/Aryannn-18/campus-pulse

[Project Structure](#project-structure) • [Team Roster](#team-roster) • [Member Guides (1–10)](#member-guides-110) • [Team Rules](#rules-for-members-19-avoid-merge-conflicts) • [Git Workflow](#how-to-contribute-git-workflow)

</div>

---

> [!TIP]
> **Quick Start for Every Member:** Find your name in the [Team Roster](#team-roster), click your section under [Member Guides (1–10)](#member-guides-110), switch to **your assigned branch**, edit **only your assigned files**, and open a **Pull Request** into `main`.

---

## Team Roster

| # | Role / Focus Area | GitHub Handle | Branch | Files You Own | Jump To |
|---|---|---|---|---|---|
| **1** | **UI Lead & Shared Layout** | `@dhairyaqagrawal28` | `member-1-layout` | `css/global.css` + shared `<header>` / `<footer>` | [Guide](#member-1--ui-lead--shared-layout) |
| **2** | **Home Page** | `@yadavjyaarav2008-spec` | `member-2-home` | `index.html`, `css/home.css` | [Guide](#member-2--home-page) |
| **3** | **GPA Calculator** | `@sandhanshived-creator` | `member-3-gpa` | `gpa.html`, `css/gpa.css`, `js/gpa.js` | [Guide](#member-3--gpa-calculator) |
| **4** | **Resource Library** | `@priyankar-28` | `member-4-resources` | `resources.html`, `css/resources.css`, `js/resources.js` | [Guide](#member-4--resource-library) |
| **5** | **Clubs Showcase** | `@Jaskeerat554` | `member-5-clubs` | `clubs.html`, `css/clubs.css`, `js/clubs.js` | [Guide](#member-5--clubs-showcase) |
| **6** | **Events Noticeboard** | `@Shubhranshu008` | `member-6-events` | `events.html`, `css/events.css`, `js/events.js` | [Guide](#member-6--events-noticeboard) |
| **7** | **Study Timer** | `@raghavsarmandaliiit` | `member-7-timer` | `timer.html`, `css/timer.css`, `js/timer.js` | [Guide](#member-7--study-timer) |
| **8** | **Campus Map & FAQ** | `@mitkhapandi` | `member-8-map-faq` | `map-faq.html`, `css/map-faq.css`, `js/map-faq.js` | [Guide](#member-8--campus-map--faq) |
| **9** | **Theme Utility** | `@angad-codes` | `member-9-theme` | `css/theme.css`, `js/theme.js` | [Guide](#member-9--theme-utility) |
| **10** | **Integration & Git Lead** | `@Aryannn-18` | `main` | Repo, `README.md`, PRs, GitHub Pages | [Guide](#member-10--integration--git-lead) |

---

## Member Guides (1–10)

> Click any member header below to collapse or expand that member's section.

### Member 1 — UI Lead & Shared Layout
<details open>
<summary><strong>Assigned to: <code>@dhairyaqagrawal28</code> &nbsp;|&nbsp; Branch: <code>member-1-layout</code> &nbsp;|&nbsp; Click to toggle</strong></summary>

> [!IMPORTANT]
> **MEMBER 1 (UI LEAD & SHARED LAYOUT) — ENHANCEMENT & REQUIREMENTS (`branch: member-1-layout`):**  
> **A starter layout is already provided in `css/global.css` and in every page's `<header>` and `<footer>` so navigation works right away. Your required task is to ENHANCE the shared design system:**  
> - **Define the final color palette, typography, spacing, and button styles in `css/global.css` so all 7 pages look visually unified.**  
> - **Refine the shared `<header>` navbar and `<footer>` design** *(coordinate with Member 10 before changing shared HTML structure across all pages)*.  
> - **Ensure mobile responsiveness (`flex-wrap` / media queries) for the navigation bar and main container.**

**Core Deliverables Checklist:**
- [x] Polished `css/global.css` (colors, fonts, `.btn` styles, `.container`, `.site-header`, `.site-footer`)
- [x] Consistent, responsive shared navigation bar and footer across pages
- [x] Tested on desktop and mobile screen widths

**Quick Git Command:**
```bash
git checkout member-1-layout
```

</details>

---

### Member 2 — Home Page
<details open>
<summary><strong>Assigned to: <code>@yadavjyaarav2008-spec</code> &nbsp;|&nbsp; Branch: <code>member-2-home</code> &nbsp;|&nbsp; Click to toggle</strong></summary>

> [!IMPORTANT]
> **MEMBER 2 (HOME PAGE) — REQUIREMENTS (`branch: member-2-home`):**  
> **Starter boilerplate with the shared navbar/footer is already wired in `index.html`. Your required task is to BUILD the landing page:**  
> - **Create a clear hero section in `index.html` explaining Campus Pulse's purpose for students.**  
> - **Add static feature overview cards linking to each page** (`gpa.html`, `resources.html`, `clubs.html`, `events.html`, `timer.html`, `map-faq.html`).  
> - **Use semantic HTML (`<section>`, `<article>`, `<main>`) and add smooth CSS hover effects in `css/home.css`.**

**Core Deliverables Checklist:**
- [x] Hero section in `index.html`
- [x] Static feature overview cards with working page links
- [x] Clean CSS layout & hover effects in `css/home.css`

**Quick Git Command:**
```bash
git checkout member-2-home
```

</details>

---

### Member 3 — GPA Calculator
<details open>
<summary><strong>Assigned to: <code>@sandhanshived-creator</code> &nbsp;|&nbsp; Branch: <code>member-3-gpa</code> &nbsp;|&nbsp; Click to toggle</strong></summary>

> [!IMPORTANT]
> **MEMBER 3 (GPA CALCULATOR) — REQUIREMENTS (`branch: member-3-gpa`):**  
> **Starter boilerplate is ready in `gpa.html`, `css/gpa.css`, and `js/gpa.js`. Your required task is to BUILD the GPA Calculator:**  
> - **Create a static HTML form in `gpa.html` for users to input grades for up to 6 subjects.**  
> - **Write basic DOM JavaScript arithmetic in `js/gpa.js` to calculate the average/GPA.**  
> - **Update the result UI on the page dynamically without reloading (handle empty/invalid inputs cleanly).**

**Core Deliverables Checklist:**
- [x] HTML input form (up to 6 subjects) in `gpa.html`
- [x] Styled calculator card & inputs in `css/gpa.css`
- [x] JS arithmetic & DOM result update in `js/gpa.js`

**Quick Git Command:**
```bash
git checkout member-3-gpa
```

</details>

---

### Member 4 — Resource Library
<details open>
<summary><strong>Assigned to: <code>@priyankar-28</code> &nbsp;|&nbsp; Branch: <code>member-4-resources</code> &nbsp;|&nbsp; Click to toggle</strong></summary>

> [!IMPORTANT]
> **MEMBER 4 (RESOURCE LIBRARY) — REQUIREMENTS (`branch: member-4-resources`):**  
> **Starter boilerplate is ready in `resources.html`, `css/resources.css`, and `js/resources.js`. Your required task is to BUILD the Resource Library:**  
> - **Design a CSS Grid or Flexbox layout in `css/resources.css` displaying static study material cards in `resources.html`.**  
> - **Add category filter buttons** (e.g., *All*, *Notes*, *Videos*, *Past Papers*) **at the top of the library.**  
> - **Write JavaScript in `js/resources.js` to filter (show/hide) resource cards when category buttons are clicked.**

**Core Deliverables Checklist:**
- [x] Static study material cards + filter buttons in `resources.html`
- [x] CSS Grid/Flexbox card layout in `css/resources.css`
- [x] JS display toggle filter logic in `js/resources.js`

**Quick Git Command:**
```bash
git checkout member-4-resources
```

</details>

---

### Member 5 — Clubs Showcase
<details open>
<summary><strong>Assigned to: <code>@Jaskeerat554</code> &nbsp;|&nbsp; Branch: <code>member-5-clubs</code> &nbsp;|&nbsp; Click to toggle</strong></summary>

> [!IMPORTANT]
> **MEMBER 5 (CLUBS SHOWCASE) — REQUIREMENTS (`branch: member-5-clubs`):**  
> **Starter boilerplate is ready in `clubs.html`, `css/clubs.css`, and `js/clubs.js`. Your required task is to BUILD the Clubs Showcase:**  
> - **Create a directory of student organization cards in `clubs.html` using CSS Flexbox in `css/clubs.css`.**  
> - **Build simple JavaScript modal popups in `js/clubs.js` that open to show club details when a club card is clicked (and close cleanly).**  
> - **Include a static HTML form (e.g., "Join a Club" / club inquiry form).**

**Core Deliverables Checklist:**
- [x] Student club cards + modal markup + static HTML form in `clubs.html`
- [x] CSS Flexbox cards & modal styling in `css/clubs.css`
- [x] JS modal open/close toggle logic in `js/clubs.js`

**Quick Git Command:**
```bash
git checkout member-5-clubs
```

</details>

---

### Member 6 — Events Noticeboard
<details open>
<summary><strong>Assigned to: <code>@Shubhranshu008</code> &nbsp;|&nbsp; Branch: <code>member-6-events</code> &nbsp;|&nbsp; Click to toggle</strong></summary>

> [!IMPORTANT]
> **MEMBER 6 (EVENTS NOTICEBOARD) — REQUIREMENTS (`branch: member-6-events`):**  
> **Starter boilerplate is ready in `events.html`, `css/events.css`, and `js/events.js`. Your required task is to BUILD the Events Noticeboard:**  
> - **Develop a clean, scrollable list/table of upcoming campus events in `events.html` with styled date badges in `css/events.css`.**  
> - **Build a static "Submit an Event" HTML form using built-in HTML5 validation (`required`, `type="date"`, etc.).**  
> - **Optionally add interactive UI feedback in `js/events.js` when the form is submitted.**

**Core Deliverables Checklist:**
- [x] Scrollable upcoming events list/table + "Submit an Event" form in `events.html`
- [x] CSS styling for dates & scrollable list in `css/events.css`
- [x] HTML5 form validation verified in browser

**Quick Git Command:**
```bash
git checkout member-6-events
```

</details>

---

### Member 7 — Study Timer
<details open>
<summary><strong>Assigned to: <code>@raghavsarmandaliiit</code> &nbsp;|&nbsp; Branch: <code>member-7-timer</code> &nbsp;|&nbsp; Click to toggle</strong></summary>

> [!IMPORTANT]
> **MEMBER 7 (STUDY TIMER) — REQUIREMENTS (`branch: member-7-timer`):**  
> **Starter boilerplate is ready in `timer.html`, `css/timer.css`, and `js/timer.js`. Your required task is to BUILD the Pomodoro Study Timer:**  
> - **Build the visual Pomodoro timer UI in `timer.html` and style it with basic CSS animations in `css/timer.css`.**  
> - **Implement countdown logic in `js/timer.js` using JavaScript's `setInterval()`.**  
> - **Make functional Start, Pause, and Reset buttons that update the timer DOM cleanly without overlapping intervals.**

**Core Deliverables Checklist:**
- [x] Timer display + Start / Pause / Reset buttons in `timer.html`
- [x] Timer UI & CSS animations in `css/timer.css`
- [x] `setInterval()` countdown + button handlers in `js/timer.js`

**Quick Git Command:**
```bash
git checkout member-7-timer
```

</details>

---

### Member 8 — Campus Map & FAQ
<details open>
<summary><strong>Assigned to: <code>@mitkhapandi</code> &nbsp;|&nbsp; Branch: <code>member-8-map-faq</code> &nbsp;|&nbsp; Click to toggle</strong></summary>

> [!IMPORTANT]
> **MEMBER 8 (CAMPUS MAP & FAQ) — REQUIREMENTS (`branch: member-8-map-faq`):**  
> **Starter boilerplate is ready in `map-faq.html`, `css/map-faq.css`, and `js/map-faq.js`. Your required task is to BUILD the Campus Map & FAQ:**  
> - **Embed a standard responsive Google Maps `<iframe>` for the campus in `map-faq.html`.**  
> - **Build an accordion-style FAQ section with multiple campus questions and answers.**  
> - **Use JavaScript click events in `js/map-faq.js` and CSS transitions in `css/map-faq.css` to expand/collapse FAQ answers.**

**Core Deliverables Checklist:**
- [x] Responsive embedded Google Map `<iframe>` + FAQ markup in `map-faq.html`
- [x] Map container & accordion CSS transitions in `css/map-faq.css`
- [x] JS click-event accordion expand/collapse in `js/map-faq.js`

**Quick Git Command:**
```bash
git checkout member-8-map-faq
```

</details>

---

### Member 9 — Theme Utility
<details open>
<summary><strong>Assigned to: <code>@angad-codes</code> &nbsp;|&nbsp; Branch: <code>member-9-theme</code> &nbsp;|&nbsp; Click to toggle</strong></summary>

> [!IMPORTANT]
> **MEMBER 9 (THEME UTILITY) — ENHANCEMENT & REQUIREMENTS (`branch: member-9-theme`):**  
> **A basic starter version of `css/theme.css` and `js/theme.js` is already included so the site works out of the box. Your required task is to ENHANCE both files:**  
> - **Upgrade the Theme Switcher UI** (replace the plain button look with a polished toggle switch / icon UI while keeping `id="theme-toggle"` working on every page).  
> - **Expand `body.dark-mode` CSS classes in `css/theme.css`** (add complete Dark/Light mode styling for cards, forms, inputs, buttons, and smooth CSS transitions).  
> - **Verify `js/theme.js` toggle logic** swaps the CSS class on `<body>` and persists cleanly across all 7 pages.

**Core Deliverables Checklist:**
- [x] Enhanced `body.dark-mode` CSS classes & smooth transitions in `css/theme.css`
- [x] Polished Theme Switcher UI (`#theme-toggle`)
- [x] Verified Dark/Light mode toggling & persistence in `js/theme.js` across all pages

**Quick Git Command:**
```bash
git checkout member-9-theme
```

</details>

---

### Member 10 — Integration & Git Lead
<details open>
<summary><strong>Assigned to: <code>@Aryannn-18</code> &nbsp;|&nbsp; Branch: <code>main</code> &nbsp;|&nbsp; Click to toggle</strong></summary>

> [!NOTE]
> **MEMBER 10 (INTEGRATION & GIT LEAD) — RESPONSIBILITIES (`branch: main`):**  
> **Repository owner, team coordinator, final integrator, and deployment lead:**  
> - **Maintain the repository, branch protection, collaborator invites, and PR reviews.**  
> - **Collect and merge every member's HTML/CSS/JS files into `main`.**  
> - **Ensure all hyperlinks work across all 7 pages, fix broken image/asset paths, and deploy the final static site to GitHub Pages.**

**Core Deliverables Checklist:**
- [x] Starter folder structure & shared page links initialized
- [x] GitHub repository, feature branches, PR template, and `main` protection configured
- [x] GitHub Pages enabled (`main` / `/`)
- [x] Review & merge all Members 1–9 Pull Requests
- [x] Final full-site link, image path, and Dark/Light mode verification

</details>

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

## Rules for Members 1–9 (Avoid Merge Conflicts!)

1. **Only edit the files assigned to you** in the [Team Roster](#team-roster) (unless Member 1/Member 9 asks you to sync shared layout/theme updates).
2. **Do not rename files** or move `.html` files into subfolders.
3. **Put all images inside `assets/images/`** using lowercase names without spaces (for example, `assets/images/coding-club.png`).
4. **Always keep these in every HTML page:**
   ```html
   <link rel="stylesheet" href="css/global.css">
   <link rel="stylesheet" href="css/theme.css">
   <script src="js/theme.js" defer></script>
   ```

---

## How to Contribute (Git Workflow)

1. Accept the GitHub collaborator invite at `https://github.com/Aryannn-18/campus-pulse/invitations`.
2. Clone the repo:
   ```bash
   git clone https://github.com/Aryannn-18/campus-pulse.git
   cd campus-pulse
   ```
3. Switch to your assigned branch (already created for you):
   ```bash
   git checkout <your-branch-name>
   ```
4. Add your code inside your assigned files and test locally in your browser.
5. Commit and push your branch:
   ```bash
   git add .
   git commit -m "Implement <your feature>"
   git push origin <your-branch-name>
   ```
6. Open a **Pull Request (PR)** on GitHub into `main`. Member 10 (`@Aryannn-18`) will review and merge it.
