MUHAMMAD UMAR SHARAR — EXPERIMENTAL PORTFOLIO

DESIGN DIRECTION
A custom editorial / digital-instrument interface. The visual language uses oversized typography, a restrained acid-green signal color, wireframe geometry, subtle grain, asymmetric page layouts, animated text entrances, scroll reveals, page wipes and pointer-reactive details. The pages are intentionally not built from repeated generic cards.

PAGES
- index.html — cinematic first-visit intro and custom home environment
- about.html — profile and learning philosophy
- journey.html — education and course timeline
- skills.html — technical, creative and leadership interests
- achievements.html — MUN recognition and certificates
- projects.html — science, cybersecurity and creative work
- contact.html — external professional / creative profiles

FILE STRUCTURE
- assets/css/base.css — design tokens, typography and global foundations
- assets/css/common.css — navigation, page frame, footer and shared transitions
- assets/css/animations.css — shared motion and reveal systems
- assets/css/intro.css — standalone cinematic intro
- assets/css/home.css — homepage-only visual system
- one CSS file per other page
- assets/js/common.js — shared navigation state, pointer glow and page transitions
- assets/js/animations.js — scroll reveals, kinetic text and count-up effects
- assets/js/navigation.js — mobile navigation and theme toggle
- assets/js/intro.js — intro canvas network and timed transition
- one JS file per page

PREVIEW
Extract the ZIP and open index.html in a browser. The intro is shown once per browser tab session; use the Enter button to skip it. For the best experience, use a local static server or deploy to Netlify. External Google Fonts require an internet connection.

DEPLOY
Upload the contents of this folder to the existing Netlify site. The domain and DNS settings do not need to change.

CONTENT
Existing supplied personal details, awards, certificates, activities, project summaries and profile links have been retained. No new qualifications, awards, project claims or contact details have been invented.

MOTION ACCESSIBILITY
The site respects prefers-reduced-motion settings and removes the cinematic intro when reduced motion is requested.
