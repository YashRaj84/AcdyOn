# SEHAT Premium Homepage — Decisions

## 1. Technical Strategy (Alternative to "Ingestion Strategy")
*Note: Since I completed Part 2 (Frontend), I am answering this in the context of my technical stack strategy.*

I chose **vanilla HTML/CSS/JS** instead of a heavy framework like React or Next.js (which the actual SEHAT product uses). The obvious alternative was to scaffold a React app with Tailwind. I rejected that because a marketing homepage has fundamentally different requirements than a stateful web application. 

A single landing page doesn't need client-side routing, complex state management, or a build step. Using raw web standards shipped the fastest, resulted in zero dependencies, requires no build pipeline, and deploys instantly anywhere. It also ensures the codebase remains completely readable.

## 2. Trade-offs Under the Time Limit
The biggest trade-off was **simulating the product state rather than connecting to a live backend API**. Under the time limit, I hardcoded realistic, representative data (e.g., the 1,240 kcal remaining, the 5 recent food items) directly into the HTML to demonstrate the layout and micro-interactions.

With a real week, I would:
- Set up a lightweight CMS (like Sanity or Contentful) to drive the hero copy and features, allowing marketing to update the page without a code deployment.
- Refine the micro-interactions further using a dedicated animation library like GSAP for more complex, sequenced scroll reveals.
- Build out multiple theme configurations, strictly tested for accessibility (WCAG AA).

## 3. Use of AI Tools
I used an AI assistant (Google Antigravity/Gemini) as a pair-programming partner to help me build this quickly. 

**Where I used AI:**
- I pointed the AI to my existing SEHAT repository (`D:\SEHAT`) and had it analyze the codebase to extract the *real* product features, colors, and layout structure so the homepage would perfectly match my actual app.
- I used it to rapidly generate the boilerplate CSS design tokens and the base semantic HTML structure based on my prompt.
- I used it to draft the IntersectionObserver JavaScript for the scroll animations.

**What I personally verified and directed:**
- I wrote the comprehensive prompt establishing the strict constraints (no fake data, no stock photos, exact typographic requirements).
- I verified the CSS custom properties matched the Material Design 3 tokens from my original project.
- I reviewed the SVG math in `index.html` to ensure the calorie ring animation accurately reflected the correct percentages (e.g., 960/2200 kcal).
- I verified the responsive breakpoints in Chrome DevTools to ensure no horizontal scrolling occurred at 390px.
- I enforced the decision to use vanilla HTML/CSS/JS instead of the AI's standard tendency to default to React.
