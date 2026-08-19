# SEHAT — Premium Product Homepage

This repository contains **Part 2 (The Premium Home Page)** for the Acdyon Technologies Frontend Challenge.

## Project Overview

SEHAT is a personalized health and nutrition platform. This project is a standalone, public-facing marketing homepage designed to explain the SEHAT value proposition and visually demonstrate its core features within the first 3 seconds.

**Key Features of this Homepage:**
- **Zero Fabricated Data:** All features, copy, and product visuals reflect the actual SEHAT application's capabilities (BMR calculations, macro splits, food logging). No fake testimonials or inflated user counts.
- **Product-Led Visuals:** Recreated interactive dashboard components using CSS/SVG instead of static, low-resolution screenshots.
- **Micro-Interaction:** The hero calorie ring animates on scroll-reveal, mirroring the actual product's behavior.
- **Responsive:** Fluidly scales from 390px mobile to 1440px desktop with no horizontal scrolling.

## Technology Stack

Built for simplicity, speed, and maintainability without unnecessary abstractions:
- **HTML5:** Semantic structure
- **CSS3:** Custom properties (design tokens), flexbox/grid layouts, mobile-first media queries, native CSS animations.
- **Vanilla JavaScript:** IntersectionObserver for scroll reveals and mobile navigation toggling.

## Structure

```
/
├── index.html        # Main landing page
├── css/
│   └── style.css     # Design tokens and styles
├── js/
│   └── main.js       # Scroll animations and interactivity
├── DECISIONS.md      # Answers to the assessment questions
└── README.md         # Project documentation
```

## Running Locally

Because this project uses zero build tools, you can simply open `index.html` in any modern web browser.

Alternatively, you can serve it locally using Python, Node, or VS Code Live Server:

```bash
# Using Python
python3 -m http.server 8000

# Using Node.js (npx)
npx serve .
```

Then visit `http://localhost:8000` or the port provided.
