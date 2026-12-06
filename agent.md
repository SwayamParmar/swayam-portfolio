# Portfolio Codebase Reference (`agent.md`)

Reference guide for **Swayam Parmar's Portfolio** (`d:\swayam-portfolio`), covering tech stack, section-to-file mapping, exact current content inventory, and refactor notes for targeting an authentic 3+ YOE software engineer positioning.

---

## 1. Tech Stack & Project Structure

### Tech Stack
- **Framework:** React `^19.2.8` bootstrapped with Create React App (`react-scripts` `^5.0.1`), JavaScript/JSX (no TypeScript in codebase).
- **Styling:** Tailwind CSS `^3.4.17` (`darkMode: 'class'`), PostCSS `^10.4.20`, Autoprefixer `^10.4.49`, and CSS custom properties (RGB triplets in `src/index.css`) for light/dark theming.
- **Fonts:** `Satoshi` (Fontshare, display headings), `Inter` (Google Fonts, body), `JetBrains Mono` (Google Fonts, monospace accents).
- **Animations:** `framer-motion` `^13.1.1` (scroll reveals, springs, `AnimatePresence`, scroll-linked progress bars/timeline) + custom CSS keyframe animations in `tailwind.config.js`.
- **Icons:** `react-icons` `^5.7.0` (`react-icons/lu` Lucide icons for UI, `react-icons/si` Simple Icons for tech logos).
- **Testing:** `@testing-library/react` `^16.3.2`, `@testing-library/jest-dom` `^6.9.1`, `@testing-library/dom` `^10.4.1`, `@testing-library/user-event` `^13.5.0`.

### Project Structure
```text
swayam-portfolio/
├── public/
│   ├── index.html                          # HTML shell, font imports, pre-paint theme script
│   ├── manifest.json                       # PWA manifest
│   ├── favicon.ico / favicon.svg           # Site favicons
│   ├── logo192.png / logo512.png           # CRA default icons (logo512 used for OG image)
│   ├── apple-touch-icon.png
│   ├── robots.txt
│   └── assets/
│       ├── README.md                       # Notes on placeholder SVGs & resume PDF
│       ├── Swayam_Parmar_Full_Stack_Developer.pdf  # Active downloadable resume
│       └── images/                         # Placeholder SVG illustrations & project thumbnails
│           ├── developer-hero.svg
│           ├── developer-portrait.svg
│           ├── project-chat-app.svg
│           ├── project-commerce-dashboard.svg
│           ├── project-portfolio-cms.svg
│           ├── project-event-management.svg   # Unused
│           ├── project-fitness-tracker.svg    # Unused
│           ├── project-live-tracking.svg      # Unused
│           └── avatar-1.svg ... avatar-6.svg  # Unused (for Testimonials)
├── src/
│   ├── App.js                              # Root page composition & skip-to-content link
│   ├── index.js                            # ReactDOM root mount
│   ├── index.css                           # Theme CSS variables, base styles, utility classes
│   ├── App.test.js / setupTests.js / reportWebVitals.js
│   ├── data/
│   │   └── site.js                         # Single centralized content/data file
│   ├── hooks/
│   │   ├── useActiveSection.js             # IntersectionObserver scroll-spy
│   │   └── useScrollLock.js                # Body scroll lock for modal & mobile drawer
│   ├── lib/
│   │   ├── cn.js                           # Classname join helper
│   │   └── motion.js                       # Shared Framer Motion easings, durations & variants
│   ├── theme/
│   │   └── ThemeProvider.jsx               # Light/dark context + instant CSS variable swap
│   ├── resume/
│   │   └── Swayam_Parmar_Full_Stack_Developer.pdf  # Duplicate copy (not served by app)
│   └── components/
│       ├── background/
│       │   └── AmbientBackground.jsx       # Hero glow blobs, grid, hairlines & noise
│       ├── layout/
│       │   ├── Navbar.jsx                  # Sticky header, scroll progress bar, mobile drawer
│       │   ├── Footer.jsx                  # Multi-column footer & copyright
│       │   └── BackToTop.jsx               # Floating scroll-to-top button with progress ring
│       ├── sections/
│       │   ├── Hero.jsx
│       │   ├── About.jsx
│       │   ├── Skills.jsx
│       │   ├── Experience.jsx
│       │   ├── Projects.jsx                # Includes ProjectCard & portal ProjectDialog modal
│       │   ├── Contact.jsx                 # Channels, availability card & mailto contact form
│       │   └── Testimonials.jsx            # Unused/orphaned section (not imported in App.js)
│       └── ui/
│           ├── Counter.jsx                 # rAF number count-up
│           ├── Logo.jsx                    # Monogram ("SP") + name link
│           ├── Reveal.jsx                  # Scroll reveal wrappers
│           ├── Section.jsx                 # Section wrapper (bg, grid, glow blobs, wave divider)
│           ├── SectionHeading.jsx          # Shared eyebrow + title + highlight + description
│           ├── SmartImage.jsx              # Aspect-ratio image with shimmer & fallback tile
│           ├── SocialLinks.jsx             # GitHub / LinkedIn / Email icon list
│           ├── TechIcon.jsx                # Icon key lookup (Simple Icons + Lucide)
│           ├── ThemeToggle.jsx             # Animated day/night switch
│           └── WaveDivider.jsx             # Animated SVG wave section separator
├── package.json
├── tailwind.config.js
└── postcss.config.js
```

---

## 2. Section-to-File Mapping

Sections are listed in their exact render order inside `src/App.js`:

| Order | Section | Component File(s) | Data Source |
| --- | --- | --- | --- |
| 0 | **Skip Link** | `src/App.js` | Hardcoded (`"Skip to content"` -> `#main`) |
| 1 | **Navbar** | `src/components/layout/Navbar.jsx`<br>`src/components/ui/Logo.jsx`<br>`src/components/ui/ThemeToggle.jsx`<br>`src/components/ui/SocialLinks.jsx` | `navLinks`, `profile`, `socials` from `src/data/site.js`; `"Hire Me"` CTA hardcoded in `Navbar.jsx` |
| 2 | **Hero** | `src/components/sections/Hero.jsx`<br>`src/components/background/AmbientBackground.jsx`<br>`src/components/ui/Counter.jsx`<br>`src/components/ui/SmartImage.jsx`<br>`src/components/ui/TechIcon.jsx`<br>`src/components/ui/SocialLinks.jsx`<br>`src/components/ui/WaveDivider.jsx` | `profile`, `heroStats`, `heroBadges`, `socials` from `src/data/site.js`; CTA labels (`"View My Work"`, `"Download Resume"`), `"Find me on"`, `"Scroll Down"`, and floating chips (`const dev = "Swayam"`, `"Production focused / Web + mobile systems"`) hardcoded in `Hero.jsx` |
| 3 | **About** | `src/components/sections/About.jsx`<br>`src/components/ui/Section.jsx`<br>`src/components/ui/SectionHeading.jsx`<br>`src/components/ui/SmartImage.jsx`<br>`src/components/ui/Reveal.jsx` | `about`, `profile` from `src/data/site.js`; section heading (`"The developer behind the work"`), description, portrait overlay stack (`['React Native', 'TypeScript', 'Node.js']`), `"What I Do"` / `"Services I specialise in"`, and CTAs (`"Download Resume"`, `"Let's talk"`) hardcoded in `About.jsx` |
| 4 | **Skills** | `src/components/sections/Skills.jsx`<br>`src/components/ui/Section.jsx`<br>`src/components/ui/SectionHeading.jsx`<br>`src/components/ui/TechIcon.jsx`<br>`src/components/ui/Reveal.jsx` | `skills`, `skillCategories`, `skillHighlights` from `src/data/site.js`; section heading (`"Skills"`, `"Technologies I work with"`) and description hardcoded in `Skills.jsx` |
| 5 | **Experience** | `src/components/sections/Experience.jsx`<br>`src/components/ui/Section.jsx`<br>`src/components/ui/SectionHeading.jsx`<br>`src/components/ui/Reveal.jsx` | `experience`, `education`, `profile` from `src/data/site.js`; section headings (`"My professional journey"`, `"Education & Certification"`, `"Where I learned the craft"`), `"Current"` badge, and bottom CTA (`"Want the full history..."`, `"Download Resume"`, `"See the work"`) hardcoded in `Experience.jsx` |
| 6 | **Projects** | `src/components/sections/Projects.jsx`<br>`src/components/ui/Section.jsx`<br>`src/components/ui/SectionHeading.jsx`<br>`src/components/ui/SmartImage.jsx`<br>`src/components/ui/Reveal.jsx` | `projects`, `projectFilters`, `projectsCta` from `src/data/site.js`; section heading (`"Featured work"`), description, `"Featured"` badge, `"View Details"`, `"Built with"`, `"Live Demo"`, `"View Code"` hardcoded in `Projects.jsx` |
| 7 | **Contact** | `src/components/sections/Contact.jsx`<br>`src/components/ui/Section.jsx`<br>`src/components/ui/SectionHeading.jsx`<br>`src/components/ui/SocialLinks.jsx`<br>`src/components/ui/Reveal.jsx` | `contact`, `profile`, `socials` from `src/data/site.js`; section title (`"Let's work together"`), availability card heading (`"Let's build something amazing together"`), `"Elsewhere"`, form headings/labels/placeholders/validation messages, and `mailto:` submission copy hardcoded in `Contact.jsx` |
| 8 | **Footer** | `src/components/layout/Footer.jsx`<br>`src/components/ui/Logo.jsx`<br>`src/components/ui/SocialLinks.jsx`<br>`src/components/ui/Reveal.jsx` | `footer`, `profile`, `navLinks`, `socials` from `src/data/site.js`; `"Get in touch"`, `"Hire Me"`, copyright (`© {year} Swayam Parmar. All rights reserved.`), and `"Back to top"` hardcoded in `Footer.jsx` |
| 9 | **BackToTop** | `src/components/layout/BackToTop.jsx` | Hardcoded floating scroll-to-top button (`aria-label="Back to top"`) |
| — | **Testimonials** *(Unused)* | `src/components/sections/Testimonials.jsx` | Imports `testimonials` from `src/data/site.js` (missing export; component is not rendered in `src/App.js`) |

---

## 3. Current Content Inventory

### Navbar
- **Logo:** Monogram `SP` + `Swayam Parmar` (`#home`)
- **Nav Links:** `Home` (`#home`), `About` (`#about`), `Skills` (`#skills`), `Experience` (`#experience`), `Projects` (`#projects`), `Contact` (`#contact`)
- **Controls & CTAs:** Day/night `ThemeToggle`, `Hire Me` button (`#contact`), mobile drawer with numbered links (`01`–`06`), social links, and availability text (`Open to full-time opportunities`)

### Hero (`#home`)
- **Greeting Badge:** `Hello, I'm`
- **H1:** `Swayam Parmar`
- **Role Subheading:** `Full Stack Developer`
- **Intro Bio:** `"Full Stack Developer with 3 years of experience building production-grade web and mobile applications with React.js, Next.js, React Native, Node.js, TypeScript, and Laravel."`
- **Primary CTAs:**
  - `View My Work` (`#projects`)
  - `Download Resume` (`/assets/Swayam_Parmar_Full_Stack_Developer.pdf`, downloads `Swayam_Parmar_Full_Stack_Developer.pdf`)
- **Socials (`Find me on`):**
  - GitHub: `https://github.com/SwayamParmar`
  - LinkedIn: `https://linkedin.com/in/swayam-parmar-988a45214`
  - Email: `mailto:swayam.parmar.dev@gmail.com`
- **Availability Pill:** `Open to full-time opportunities`
- **Visual (`public/assets/images/developer-hero.svg`):**
  - Floating code chip: `const dev = "Swayam"`
  - Floating status chip: `Production focused` / `Web + mobile systems`
  - Floating tech badges: `React.js`, `TypeScript`, `Node.js`, `Laravel`, `Socket.IO`, `MySQL`, `React Native`
- **Stats Strip:**
  - `3` — `Years Experience`
  - `6+` — `Agile Sprints`
  - `30%` — `API Response Improvement`
  - `35%` — `Page Load Improvement`
- **Scroll Indicator:** `Scroll Down` (`#about`)

### About (`#about`)
- **Section Heading:** Eyebrow `About Me` | Title `The developer behind the work` | Description `"A short introduction to how I work, what I care about, and the kind of problems I like to solve."`
- **Left Portrait Card (`public/assets/images/developer-portrait.svg`):**
  - Experience badge: `3+` / `Years of Experience`
  - Bottom overlay: `Swayam Parmar`, `Full Stack Developer`, chips: `React Native`, `TypeScript`, `Node.js`
- **Right Narrative:**
  - Subheading: `I build systems that feel reliable from the first interaction`
  - Paragraphs:
    1. `"I work across web and mobile product surfaces, from architecture and REST API design to responsive interfaces and production deployments."`
    2. `"My focus is on real-time systems, performance, secure authentication, and component-driven development that keeps products maintainable as they grow."`
    3. `"I studied Information Technology at Hinduja College, University of Mumbai, graduating with a GPA of 9.2."`
  - **Quick Facts Grid:**
    - Name: `Swayam Parmar`
    - Email: `swayam.parmar.dev@gmail.com`
    - Location: `Mumbai, India`
    - Education: `B.Sc. IT · GPA 9.2`
  - **Strength Cards:**
    1. `System Thinking` — `"Designing dependable frontend, backend, and API boundaries for production products."`
    2. `Real-Time Products` — `"Building chat, presence, notifications, and live updates around WebSockets and Socket.IO."`
    3. `Performance Focus` — `"Improving response times, page loads, database queries, and everyday product feel."`
  - **CTAs:** `Download Resume`, `Let's talk` (`#contact`)
- **Services Sub-section (`What I Do` / `Services I specialise in`):**
  1. `Web Applications` — `"Responsive product interfaces with React.js, Next.js, TypeScript, and Tailwind CSS."`
  2. `Backend & APIs` — `"REST APIs, authentication, data models, and business logic with Node.js, Express.js, and Laravel."`
  3. `Mobile Applications` — `"Cross-platform mobile experiences with React Native and Expo."`
  4. `Performance & Delivery` — `"Query optimization, code review, CI/CD pipelines, and AWS deployments."`

### Skills (`#skills`)
- **Section Heading:** Eyebrow `Skills` | Title `Technologies I work with` | Description `"A practical stack spanning frontend, backend, mobile, data, and delivery."`
- **Filter Tabs:** `All`, `Frontend`, `Backend`, `Mobile`, `Data & Cloud`, `Tools & Concepts`
- **Listed Skills (18 items):**
  - **Frontend:** `React.js`, `Next.js`, `TypeScript`, `JavaScript (ES6+)`, `Tailwind CSS`
  - **Backend:** `Node.js`, `Express.js`, `Laravel`, `REST API Design`, `WebSockets / Socket.IO`
  - **Mobile:** `React Native (Expo)`
  - **Data & Cloud:** `MySQL`, `MongoDB`, `Redis`, `AWS (EC2, S3)`
  - **Tools & Concepts:** `Git & GitHub`, `CI/CD Pipelines`, `Figma`
- **Highlights Strip (bottom 4 cards):**
  - `Web + mobile` — `Product surfaces`
  - `Real-time` — `Systems experience`
  - `~30%` — `API response improvement`
  - `~35%` — `Page load improvement`

### Experience (`#experience`)
- **Section Heading:** Eyebrow `Experience` | Title `My professional journey` | Description `"Roles, responsibilities and the work I'm most proud of shipping along the way."`
- **Timeline Entries (1 role):**
  - **Full Stack Developer** at **ENATS technology LLP** (`Oct 2023 — Present`, `Full-time · Mumbai`, `Current` badge)
    - Summary: `"Building and enhancing production web platforms across job marketplaces, interior design experiences, APIs, and CMS integrations."`
    - Achievements:
      - `"Developed Djobzy, a global job portal and gig marketplace with dual-role employer and job seeker workflows."`
      - `"Built real-time chat, secure escrow payment workflows, and AI recommendation API integrations."`
      - `"Reduced average API response times by 30% through composite indexing and N+1 query elimination."`
      - `"Improved Bonito page load speeds by 35% and resolved 20+ UI/UX bottlenecks with cross-browser responsive layouts."`
      - `"Delivered production features across 6+ Agile sprints through code reviews, testing, and collaborative QA."`
    - Tech chips: `React.js`, `Laravel`, `MySQL`, `PHP`, `JavaScript`, `REST APIs`
- **Education Sub-section (`Education & Certification` / `Where I learned the craft`):**
  - **Bachelor of Computer Science (Information Technology)** — `Hinduja College, University of Mumbai` (`Aug 2020 — May 2023`), `"Mumbai, India · GPA: 9.2"`
- **Bottom CTA:** `"Want the full history, including tooling and references?"` -> `Download Resume` + `See the work` (`#projects`)

### Projects (`#projects`)
- **Section Heading:** Eyebrow `Projects` | Title `Featured work` | Description `"A selection of products I've designed, built and shipped — from realtime mobile apps to full stack platforms."`
- **Filter Tabs:** `All Projects`, `Website`, `Mobile Apps`, `Full Stack`
- **Projects (4 items):**
  1. **Djobzy — Global Job Portal & Gig Marketplace** (`website`, badge: `ENATS technology LLP`, `Featured`)
     - Summary: `"Production-scale global job portal and gig marketplace supporting dual-role workflows for employers and job seekers."`
     - Metrics: `API Response Time: ~30%`, `Agile Sprints: 6+`
     - Tech: `React.js`, `Laravel`, `MySQL`, `Pusher`, `Laravel Echo`, `REST APIs`
     - Link: Demo -> `https://djobzy.com` (no GitHub link)
     - Image: `/assets/images/project-commerce-dashboard.svg`
  2. **Bonito — Interior Design Platform** (`website`, badge: `ENATS technology LLP`)
     - Summary: `"Customer-facing interior design platform with CMS-backed asset management and mobile-first responsive layouts."`
     - Metrics: `Page Load Speed: ~35%`, `UI/UX Issues Fixed: 20+`
     - Tech: `PHP`, `JavaScript`, `Bootstrap`, `REST APIs`, `CMS`, `CSS Grid`, `Flexbox`
     - Link: Demo -> `https://bonito.in` (no GitHub link)
     - Image: `/assets/images/project-portfolio-cms.svg`
  3. **Djobzy Mobile Application** (`mobile`, badge: `Early Access`, `Featured`)
     - Summary: `"Cross-platform mobile experience for job discovery, gig workflows, messaging, and job updates."`
     - Metrics: `Platform: Android`, `Stage: Early Access`
     - Tech: `React Native (Expo)`, `Laravel`, `MySQL`, `Laravel Sanctum`, `Zustand`, `REST APIs`, `Figma`
     - Link: Demo -> `https://play.google.com/store/apps/details?id=com.djobzy.www` (no GitHub link)
     - Image: `/assets/images/project-chat-app.svg`
  4. **TalkStream** (`fullstack`, badge: `Personal Project`, `Featured`)
     - Summary: `"Full-stack real-time messaging with private conversations, presence, typing indicators, and delivery status."`
     - Metrics: `Architecture: MERN`, `Transport: Socket.IO`
     - Tech: `MongoDB`, `Express.js`, `React.js`, `Node.js`, `TypeScript`, `Socket.IO`, `Tailwind CSS`
     - Link: Demo -> `https://talkstream-realtime.vercel.app` (no GitHub link)
     - Image: `/assets/images/project-chat-app.svg`
- **Bottom CTA:** `View GitHub` -> `https://github.com/SwayamParmar`

### Contact (`#contact`)
- **Section Heading:** Eyebrow `Contact` | Title `Let's work together` | Description `"For professional opportunities, technical conversations, or questions about my work, reach me through the details below."`
- **Channel Cards:**
  - Email: `swayam.parmar.dev@gmail.com` (`mailto:swayam.parmar.dev@gmail.com`)
  - Phone: `+91 9359082545` (`tel:+919359082545`)
  - Location: `Mumbai, India`
  - Availability: `Open to full-time opportunities`
- **Availability Card:**
  - Status pill: `Open to opportunities`
  - Heading: `Let's build something amazing together`
  - Note: `Reach me by email for professional enquiries.`
  - `Elsewhere` social links (GitHub, LinkedIn, Email)
- **Contact Form (`Send a message` / `"Fill in the form and I'll get back to you shortly."`):**
  - Fields: `Name`, `Email`, `Subject` (datalist suggestions: `Full-time opportunity`, `Technical conversation`, `Project enquiry`, `Something else`), `Message`
  - Submission behavior: Client-side validation only; opens visitor's default mail client via `mailto:swayam.parmar.dev@gmail.com` after a 900ms fake delay.

### Footer
- **Brand Column:** `SP` + `Swayam Parmar`, description (`"Full Stack Developer building production-grade web and mobile applications with thoughtful architecture, real-time systems, and measurable performance improvements."`), social icons.
- **Link Columns:**
  - `Navigate`: `Home`, `About`, `Skills`, `Experience`
  - `More`: `Projects`, `Contact`
- **Contact Column (`Get in touch`):** `swayam.parmar.dev@gmail.com`, `Mumbai, India`, `Open to opportunities`, `Hire Me` button (`#contact`).
- **Bottom Bar:** `© {year} Swayam Parmar. All rights reserved.` + `Back to top` (`#home`). *(Note: `footer.builtWith` exists in `site.js` but is not rendered in `Footer.jsx`.)*

---

## 4. Refactor Notes (AI-to-Human, 3+ YOE Target)

### A. Template Leftovers & Bugs Found in Codebase
1. **Previous author traces ("Aman Yadav" / `AY`):**
   - `tailwind.config.js` line 4 comment still says `"Design system for the Aman Yadav portfolio."`
   - `public/index.html` line 67 and `src/theme/ThemeProvider.jsx` line 3 use `localStorage` key `'ay-theme'`.
   - `src/components/ui/SmartImage.jsx` line 48 hardcodes `'AY'` in the fallback badge instead of `profile.initials` (`'SP'`).
2. **Placeholder SVGs & CRA default metadata:**
   - All imagery (`developer-hero.svg`, `developer-portrait.svg`, `project-*.svg`) are generic SVG placeholders; `Djobzy Mobile Application` and `TalkStream` even reuse the exact same `project-chat-app.svg`.
   - `public/favicon.ico`, `logo192.png`, and `logo512.png` (used as the Open Graph preview image) are still Create React App defaults (`public/assets/README.md`).
3. **Broken/Mismatched Icons & Dead Code:**
   - `src/components/sections/Testimonials.jsx` is an orphaned template file that imports a non-existent `testimonials` export from `site.js` and contains generic agency copy (`"10+ clients have trusted me"`, `"5.0 average rating"`).
   - `src/components/sections/About.jsx`: `Web Applications` uses `icon: 'code'`, which is missing from `SERVICE_ICONS` and silently falls back to `LuSmartphone`.
   - `src/components/ui/TechIcon.jsx`: `database` is mapped to `SiMysql`, so MongoDB and Redis in `Skills.jsx` display the MySQL logo instead of `LuDatabase` (`db`).
   - Duplicate resume PDF exists in `src/resume/Swayam_Parmar_Full_Stack_Developer.pdf` alongside the served `public/assets/Swayam_Parmar_Full_Stack_Developer.pdf`.
   - `Experience.jsx` uses a 2-column grid for `education` (`sm:grid-cols-2`) even though there is only 1 degree, leaving an awkward empty half-row, and the section heading says `"Education & Certification"` with no certifications listed.

### B. Generic AI Copy & Buzzwords to Rewrite
- **Hero & Footer:**
  - *"Building production-grade web and mobile applications"* appears verbatim across Hero (`intro`), `index.html`, and Footer (`footer.description`). Replace with concrete domain ownership (e.g., marketplace platforms, real-time messaging, escrow/payments, and cross-platform React Native apps).
  - Floating hero chips (`const dev = "Swayam"`, `"Production focused / Web + mobile systems"`) and `"Hello, I'm"` pill look template-generated.
- **About Section:**
  - *"I build systems that feel reliable from the first interaction"* and *"The developer behind the work"* read like generic AI portfolio copy.
  - *"System Thinking"*, *"Real-Time Products"*, *"Performance Focus"* cards use vague boilerplate descriptions (*"everyday product feel"*, *"dependable frontend, backend, and API boundaries"*).
  - Repeating `"What I Do / Services I specialise in"` (`Web Applications`, `Backend & APIs`, `Mobile Applications`, `Performance & Delivery`) reads like a freelance agency pitch rather than a 3+ YOE product/full-stack engineer.
- **Experience & Metrics:**
  - `"My professional journey"`, `"Where I learned the craft"`, and `"Roles, responsibilities and the work I'm most proud of shipping along the way"` are generic filler headings.
  - **Stat padding / awkward KPIs:** `"6+ Agile Sprints"` in Hero stats and project metrics is an odd vanity metric for ~3 years of full-time work (Oct 2023–Present is ~3+ years / dozens of sprints; `6+` sounds like a single quarter or internship). Similarly, repeating `~30% API Response Improvement` and `~35% Page Load Improvement` in Hero, Skills highlights, Experience, and Projects dilutes impact—state the actual concrete engineering change once with context (e.g., *"Cut p95 API latency 30% on Djobzy job search by adding composite MySQL indexes and removing N+1 queries"*).
- **Contact Section:**
  - `"Let's work together"`, `"Let's build something amazing together"`, and `"Tell me about your project, timeline and goals…"` are classic freelance/AI clichés mismatched with `"Open to full-time opportunities"`.
  - Fake 900ms spinner before opening `mailto:` feels deceptive; either wire up a real form endpoint (Resend/Formspree) or offer direct copy-email + calendar/LinkedIn links without a faux-async form.

### C. UI / Structural Patterns to Simplify for a 3+ YOE Engineer
- **Over-templated chrome:** Animated wave dividers between every section, floating corner blobs, glowing gradient rings on every card, bouncing/pinging dots, animated paper-plane SVG, and redundant `"Download Resume"` buttons in 3 separate places (Hero, About, Experience) + `"Hire Me"` in Navbar and Footer create heavy freelance-template vibes.
- **Skills section redundancy:** Repeating the same category label twice on every skill card (subtitle + pill badge on the right) and putting summary cards below (`"Web + mobile / Product surfaces"`, `"Real-time / Systems experience"`) adds visual noise without demonstrating depth. Grouping skills into concise, scannable rows/tags with real production context (or linking them directly to systems built) reads far more senior.
- **Timeline layout with 1 job:** A centered vertical alternating timeline (`TimelineItem`) looks unbalanced when there is only 1 company (`ENATS technology LLP`). A rich, full-width role breakdown (or splitting major initiatives like Djobzy Web, Djobzy Mobile, and Bonito under ENATS) will carry much stronger engineering weight.
- **Projects without code/case-study depth:** None of the 4 projects link to GitHub (even `TalkStream`, a personal project, has no `github` link in `site.js`), and the modal currently only shows 1 paragraph + 2 chips. For a 3+ YOE engineer, replacing generic 3-line summaries with concise architecture notes (problem -> technical decision -> outcome, e.g., Pusher/Echo vs. Socket.IO, Laravel Sanctum auth flow, escrow state machine, MySQL indexing) and real screenshots will make the portfolio stand out immediately.
