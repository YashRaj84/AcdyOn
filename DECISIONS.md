# SEHAT Premium Homepage — Decisions

## 1. Technical Strategy 
*(Note: As I completed Part 2 - Premium Home Page, I am addressing my front-end stack strategy.)*

I chose **Vanilla HTML/CSS/JS** as the core architecture. The obvious alternative was scaffolding a React or Next.js application. I rejected the framework approach because a marketing landing page fundamentally prioritizes instant initial load times—the "3-second wow factor"—over complex client-side state management. By shipping raw DOM elements and native CSS animations, I kept the bundle size virtually at zero, avoided javascript parsing overhead, and eliminated unnecessary abstractions that could hinder the immediate visual impact.

## 2. Trade-offs Under the Time Limit
The most significant trade-off was **hardcoding the dashboard UI state and orchestrating complex animations manually**. 

To ship within the strict time constraints, I utilized raw CSS `@keyframes` and nested vanilla JavaScript `setTimeout` functions to choreograph the sequential splash screen. Additionally, I used static representations to mock the dashboard data. 

**Given a real week, I would:**
- Integrate a dedicated professional animation library like GSAP to orchestrate the sequential loader timeline more cleanly and robustly.
- Connect the mock dashboard directly to the actual SEHAT backend API to pull live, dynamic macro calculations rather than relying on static placeholders.

## 3. Use of AI Tools
I utilized an AI assistant as a pair-programming partner to rapidly generate boilerplate CSS design tokens and to draft the initial `@keyframes` for the sequential splash screen animation.

Crucially, I manually verified, debugged, and altered the following:

- **Layout Shift Debugging:** The AI initially used absolute positioning offset percentages for a text reveal sequence, which caused an unacceptable 1px sub-pixel layout shift on 390px mobile screens upon opacity changes. I manually intervened, stripping out the positioning offsets and enforcing a rigid 3-column CSS Grid to mathematically lock the focal text to the dead center.
- **UX Timing Choreography:** I completely overrode the AI's initial animation timeline. I manually injected a global 400ms "settling delay" upon page load to ensure the user's eye was prepared for the sequential logo cascade.
- **Typographic Hierarchy:** I manually audited and adjusted the font weights and sizing scales on the mobile breakpoint to strictly prevent secondary text ('with') from visually competing with the primary brand text ('SEHAT').
