# Horizontal portfolio redesign
Direction: Type and nothing else, seed 251206585. Adapted to the explicit white cyber-brutalist brief: hard borders, geometric motifs, a photo-led introduction and horizontal chapters override the skill's generic decorative/motion rules. No entrance motion or background animation.

Concept: Abhigyan's paragliding suspension lines become the geometric visual language for a horizontal journey through the systems he builds.
Palette: snow white #fff; ice #eaf1f7; sky #2367c9; harness red #bd344b; graphite #171d24; rock #60666c.
Type: self-hosted Space Grotesk 700, Inter 400/600.
Interaction: native horizontal swipe, mouse-wheel navigation, keyboard and chapter controls. Project index is navigable, no modals.

Conthirteent argument / copy deck
- Introduction: Abhigyan Tiwari. CTO & software architect. I build AI products and the systems behind them. Proof: role and resume.
- About: Hands-on, end to end. Architecture, engineering and leadership since 2018. Timeline of BeatBind, CODEMASTR and Viageneva.
- BeatAI: Agents that finish the job. Persisthirteent checkpoints, connected apps, usage metering. Live platform.
- Tagifiles: Move changes, not entire files. Differential synchronization, offline reconciliation, search under 20 ms.
- Diamond Place: Commerce, connected. Merchant, broker, admin portals and supplier synchronization.
- BeatBuy: Ticketing without the middle layer. Custom seat selection and Base ticketing POC, not launched.
- Toolkit: Architecture through delivery. Resume-backed engineering, AI, infrastructure and leadership skills.
- Learning: Ten supplied verified credential links, split into two horizontal pages for mobile.
- Contact: Let's build something useful. Email, LinkedIn, GitHub and resume download.

Sources: canonical local resume updated 2026-11-29; existing portfolio credential links supplied by user; local chat knowledge base consulted only as background, unverified private claims excluded. Exact project stacks use resume-confirmed associations pending user additions. No invented product screenshots.

Image: built-in image_gen, identity-preserving photographic restoration of user-supplied paragliding photo, preserve person/pose/gear/landscape, remove screenshot UI and improve clarity. Master: design/paragliding-hd.png (1448 × 1086). Responsive compressed WebP assets in public/images. AI restoration, not recovery of original camera detail.

Tagifiles additional stack evidence: prior source-linked chat knowledge base identifies React dependencies and desktop builds, and MySQL/Redis local setup. These are used as stack associations, not new claims of completed functionality.

## Validation and design review

Production build passes. Native touch swipe, previous/next buttons, mouse wheel and End-key navigation were exercised through browser input. Ten unique credential URLs are rendered. All thirteen panels fit at 320×568, 375×667, 390×844, 768×1024, 1440×900 and 844×390; no vertical document scroll, clipped text or failed image loads found in these checks. Final production CSS and JS total approximately 9.4 KB gzip. Browser-measured initial resources at DPR 1 were approximately 226 KB including the 960-pixel photograph and three local font files.

ROUND 1
Seen in one second: A technology leader with an adventurous personal photograph.
Idea (one sentence): Paragliding suspension lines connect the photo to geometric illustrations of the systems Abhigyan builds.
Live thing: Direct chapter navigation with native horizontal swipe.
Layout words by section: hero=type/photo / about=timeline / work=system diagrams / stack=capability lists / learning=credential index / contact=large address.
Scores: design 6.5 · usability 5 · creativity 7 · content 8 → overall 6.2 (clipping cap 5).
Caps applied: Initial mobile overlap and short-screen content clipping.
Top three problems (most visible first), each with the screenshot it shows in and the fix:
1. Intro button overlapped mobile supporting copy in /tmp/portfolio-mobile.png. Stacked the copy and button.
2. Skills clipped in /tmp/portfolio-skills.png. Split capabilities and operations into independent chapters.
3. Short-screen career and certification pages were dense. Split career and certification content across additional horizontal chapters.

ROUND 2
Seen in one second: Name, role, a personal photograph and a clear way to start.
Idea (one sentence): The personal mountain photograph provides the sky blue, hard geometry and exploratory direction of the portfolio.
Live thing: Keyboard, touch, wheel and anchor-driven chapters; credentials and resume are directly accessible.
Layout words by section: hero=type/photo / career=two-part timeline / work=geometric explanations / skills=two chapter lists / credentials=three indexes / contact=address and links.
Scores: design 6.5 · usability 8 · creativity 7 · content 8 → overall 7.2 before generic inspector cap; skill score capped at 6.0.
Caps applied: Generic skill inspector expects four photographs and motion. These requirements conflict with the requested geometric portfolio and optional-animation brief, so extra decorative stock photography and animation were not added. Its horizontal-layout edge warnings are intentional. Small labels inside explanatory diagrams and the ticket perforation remain. The role is explicit above the name despite the inspector's name-only warning.
Remaining limitations: Exact additional project stacks/URLs await optional user additions. No product screenshots were supplied for this rebuild. Illustrations describe systems, not captured interfaces. Generic style inspection reports four FAIL categories (diagram-caption classification, photograph count, stillness, small diagram labels); this is not represented as a zero-failure style inspection. Source lint has zero FAILs. Responsive behavior checks pass for the six specified sizes.

## Image generation prompt
Built-in image_gen edit using the supplied photograph:
“Use case: identity-preserve. Edit target: supplied paragliding photo. Create a high-definition, clean photographic restoration for the subject's personal portfolio. Preserve the person's recognizable face, sunglasses, helmet, expression, pose, pale ice-blue jacket, red harness, selfie stick, pilot behind, and exact Himalayan landscape and blue sky composition. Improve resolution, natural detail and clarity without changing identity, body, clothing or setting; no stylization, no artificial skin smoothing. Remove only screenshot UI (bottom carousel dots and sound icon and dark edge). Keep natural daylight, cobalt blue sky, snow whites and stone gray. Output a high resolution landscape photograph, ideally 2048 pixels wide or greater. No added text or graphics.”
Actual returned master: 1448×1086. Responsive WebP derivatives: 640px (~71 KB), 960px (~150 KB), 1448px (~298 KB). No third-party stock photographs or footage used. Font and icon licenses are bundled in public/licenses.

## Follow-up correction — 2026-12-15
Removed the photo overlay and decorative tag. Grouped projects by employer, current work first: BeatAI, BeatBuy, Tagifiles, Diamond Place. Replaced independently positioned diagram elements with four SVGs whose text, geometry and connectors share one viewBox. Unified desktop/iPad two-column grids and top-aligned project headings.

Stack chapters now follow Process → Frameworks & cloud → Languages & data. Process content includes user-supplied specification-driven development, AI-accelerated engineering, Twelve-Factor principles, domain-driven design and OWASP Top 10 awareness; CI/CD, automated testing and observability come from the resume. This describes working practices, not a certification or compliance claim.

Checked all fourteen panels for text overflow at 320×568, 375×667, 390×844, 768×1024, 1024×768, 1912×910 and 844×390. No overflowing panels detected. Visually inspected the rebuilt BeatAI and Tagifiles diagrams, iPad column alignment and mobile process chapter.
