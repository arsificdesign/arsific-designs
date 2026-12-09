# Arsific Designs

Build a responsive two-page website (Home as Page 1 and Services as Page 2) matching the exact layout, serif/sans-serif typography, and all copy from the attached PDF and reference images.
Exact Color Palette:
• Backgrounds:
	• #363400 (Dark olive — navbar, service cards, bottom contact/footer sections on both pages)
	• #d8d355 (Chartreuse yellow — 'About Me' band on Page 1 and 'Websites' band on Page 2)
	• #eecdd3 (Blush pink — 'The Gallery' band on Page 1 and 'Printables' band on Page 2)
	• #fffcef (Cream — 'Our Services' top band on both pages)
	• #fffecc (Pale yellow — 'Digital' band on Page 2 only)
	• #ffffff (Pure white — Page 1 accents/placeholders)
• Typography & Accents:
	• Primary text on Page 1: #000000 (Black) on light sections, #ffffff (White) and #fffcef (Cream) on dark olive/hero sections.
	• Primary text on Page 2: #363400 (Dark olive) for headings/body, with #828050 (Mid olive) and #626145 (Muted olive) for subtitles and category dividers (PRESENTATION | INFOGRAPHICS | KNOWLEDGE POSTS, etc.).
	• UI Accents: #d8d355 (Yellow for 'EXPLORE SERVICES' and 'SUBMIT' buttons), #c6be64 (Khaki), #a6a6a6 / #b4b4b4 (Greys on Page 1 input/footer), and #ff4328 (Red-orange accent for the 'Arsific' logo swirl).
Image Slots (Ready for Custom Uploads):
• Set up clean, responsive image containers with object-cover so I can easily upload and replace them:
	1. Hero Background: Full-bleed background container behind 'Arsific Designs'.
	2. About Me Portrait: Square/vertical portrait frame beside the 'About Me' bio on the #d8d355 section.
	3. The Gallery: A 6-tile asymmetric bento/masonry grid matching the exact layout in the PDF (2 columns on the left, 2 rows of staggered tiles on the right), with clearly labeled placeholders (Gallery 1 through Gallery 6).
Navigation & Interactive Form:
1. Navbar Links & Routing: Use HOME | SERVICES | GALLERY | CONTACT in the sticky #363400 top navbar on both pages (and make the 'Arsific' logo on the left return to Home).
	• HOME (and Arsific logo): Navigates to Page 1 and smoothly scrolls to the top hero section.
	• SERVICES (and 'EXPLORE SERVICES' button): Navigates to Page 2 (detailed Services page) at the top.
	• GALLERY: Navigates to Page 1 (if on Page 2) and smoothly scrolls to 'The Gallery' section anchor.
	• CONTACT: Navigates to Page 1 (if on Page 2) and smoothly scrolls to the bottom 'Design is better when it shines' contact section anchor.
2. 'Share your thoughts' Email Redirect: In the Page 1 bottom contact section (#363400) under 'Let’s collaborate to bring your brand vision to life', build the pill-shaped 'Share your thoughts' text input next to the #d8d355 'SUBMIT' button. Clicking 'SUBMIT' opens the user's default email client via mailto:design.arsific@gmail.com with the subject 'Project Inquiry — Arsific Designs' and the body pre-filled with their typed message (URL-encoded). Show a subtle validation message if submitted empty.
Framer Motion Animations:
1. Hero Paint Reveal: On page load, reveal the hero background container using an organic, expanding circular/fluid clip-path animation like paint spreading on canvas, followed by 'Arsific Designs' fading up smoothly. Add subtle cursor-based parallax movement to the background and a left-to-right brushstroke fill hover effect on 'EXPLORE SERVICES'.
2. Scroll & Card Motion: Animate sections smoothly as they enter the viewport (triggering once). Stagger the three 'Our Services' cards on scroll, and add a subtle image zoom and card lift on hover.
3. Interactive Gallery: Stagger-reveal the 6 masonry tiles in 'The Gallery' and let users click any tile to view it in a clean full-screen lightbox modal. Keep all animations lightweight and smooth on mobile

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/3031df3d-f8ca-4524-9597-7d7f0a922536).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
