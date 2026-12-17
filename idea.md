# ZARVETH --- Portfolio Website Concept & Design Blueprint

> **Project owner:** Muhammad Khawar Raza\
> **Personal brand:** ZARVETH\
> **Document purpose:** Define the complete vision, content, visual
> direction, experience, interactions, and functional requirements for
> the portfolio website.\
> **Status:** Concept and requirements blueprint. This document is not
> the implementation roadmap; that will be documented separately in
> `planning.md`.

------------------------------------------------------------------------

## 1. Project Overview

Create a premium, cinematic, highly interactive personal portfolio for
**Muhammad Khawar Raza**, presented under the personal developer brand
**ZARVETH**.

The website should communicate three connected aspects of the owner's
identity:

-   A computer science student building practical software and
    game-development projects.
-   A junior Unity 3D / game developer with several playable projects.
-   A technology enthusiast with a future career interest in
    cybersecurity.

The result must feel like a carefully art-directed digital
experience---not a generic portfolio template, an ordinary student
website, or an overdone esports landing page.

The website should combine **professional personal branding, cinematic
storytelling, refined gaming-inspired visuals, and genuinely useful
interactions**. Every visual effect must support the content and user
experience. Functionality, responsiveness, accessibility, and
performance are as important as visual quality.

### Primary goals

1.  Establish a memorable and professional ZARVETH identity.
2.  Present the owner's background, current experience, skills, and
    interests honestly.
3.  Showcase four projects with real screenshots and working links.
4.  Give visitors a smooth, immersive journey through the portfolio.
5.  Make it easy to contact the owner or visit their professional
    profiles.
6.  Deliver a polished experience across desktop, tablet, and mobile.

------------------------------------------------------------------------

## 2. Personal Brand and Identity

### Name and brand

-   **Full name:** Muhammad Khawar Raza
-   **Brand name:** ZARVETH
-   **Professional identity:**
    -   Junior Game Developer
    -   Unity 3D Developer
    -   Computer Science Student

Use **Muhammad Khawar Raza** as the person's displayed name and
**ZARVETH** as the portfolio's visual brand.

### ZARVETH logo direction

Design a custom ZARVETH wordmark that feels like a modern, premium
gaming and technology brand.

The logo typography should be:

-   Bold, distinctive, modern, and carefully proportioned.
-   Gaming-inspired without looking like a stereotypical esports team
    logo.
-   Futuristic and technical, but still clean and professional.
-   Highly legible at large and small sizes.
-   Consistent with the website's typography and visual identity.

Avoid generic gamer fonts, excessive sharp edges, noisy glitch styling,
complicated decorative symbols, or an overcomplicated emblem. The
wordmark should be recognizable and polished. A restrained custom detail
in one or two letterforms may make it distinctive.

The final logo should work in the intro/loading experience, navigation,
footer, and browser/site identity where appropriate. Create a coherent
logo treatment rather than using unrelated logo styles in different
places.

------------------------------------------------------------------------

## 3. Audience and Overall Experience

The intended visitors may include recruiters, developers, collaborators,
fellow students, and people interested in the owner's projects.

The experience should quickly answer:

-   Who is Muhammad Khawar Raza?
-   What does he build?
-   What skills is he currently developing?
-   What projects can visitors explore or play?
-   How can visitors contact or connect with him?

The website should feel confident without exaggerating experience. It
must clearly distinguish current skills, basic familiarity, personal
projects, and future interests.

### Experience principles

-   Premium, cinematic, and immersive.
-   Modern and technology-focused.
-   Creative gaming influence, balanced with professional restraint.
-   Clear navigation and readable content.
-   Meaningful motion rather than animation for animation's sake.
-   Fast, responsive, and functional.
-   No invented credentials, employers, achievements, or technical
    claims.

------------------------------------------------------------------------

## 4. Visual Direction

### Overall theme

**Dark Premium with a subtle Creative Gaming influence.**

Use a restrained palette built around:

-   Deep black and charcoal backgrounds.
-   White and soft grey typography.
-   Subtle dark-purple / neon-violet accents.
-   Controlled gradients and soft highlights.
-   Minimal glow effects used selectively.

The site should not become a bright neon arcade interface. Purple
accents and luminous details should be used as a visual signature, not
as a constant distraction.

### Background treatment

Combine a small number of atmospheric layers:

-   Subtle animated grain/noise.
-   Deep dark gradients.
-   Low-opacity floating particles and softly glowing orbs.
-   Abstract 3D shapes with gentle, controlled movement.
-   A faint square-grid pattern with low opacity.

Background elements must remain behind the content, avoid reducing text
contrast, and never compete with project imagery or the owner's
photographs.

### Reference inspiration

Use the two supplied Dribbble references as visual inspiration:

1.  https://cdn.dribbble.com/userupload/49754627/file/65fdff2c248fb762053f5d1677a3c424.png?resize=752x&vertical=center
2.  https://cdn.dribbble.com/userupload/49754628/file/a3d1cb95f5f2db3e6d4391322f603d30.png?resize=752x&vertical=center

The goal is to capture their premium visual quality, typography
sensibility, composition, and presentation---not to copy them exactly.
Adapt the design to the ZARVETH identity and the owner's actual content.

### Typography

Typography is a major part of the visual identity.

-   Inspect the supplied reference images and try to identify the exact
    typeface used.
-   If the exact font can be reliably identified and legally/technically
    used, use it.
-   If it cannot be identified or obtained, choose the closest
    high-quality alternative with a similar character, weight,
    proportions, and editorial feel.
-   Use a clear typographic hierarchy for display headings, section
    titles, body copy, labels, and UI text.
-   The ZARVETH wordmark should use its own carefully selected modern
    gaming-inspired treatment while remaining consistent with the
    overall system.
-   Do not use too many unrelated font families.
-   Ensure legibility and correct rendering across devices.

Do not claim that the exact reference font has been found until it has
actually been verified.

------------------------------------------------------------------------

## 5. Site Structure

The website must contain **exactly these seven main sections**:

1.  Home
2.  About Me
3.  Experience
4.  Skills
5.  Projects
6.  Interests
7.  Contact

Do not add extra sections such as Achievements, Certifications,
Testimonials, Resume/CV, Languages, or Services. Do not expand the site
with unrelated content.

### Navigation

Create a fixed or sticky navigation bar at the top.

Navigation links:

-   Home
-   About Me
-   Experience
-   Skills
-   Projects
-   Interests
-   Contact

Requirements:

-   Each link smoothly scrolls to its corresponding section.
-   The active navigation item updates based on the section currently in
    view.
-   The navbar should have a refined visual transition when the page is
    scrolled.
-   The navigation must remain readable over changing backgrounds.
-   On mobile, use a polished, animated, touch-friendly menu.
-   All links and controls must work correctly.

------------------------------------------------------------------------

## 6. Intro, Loading Experience, and Entry Screen

The first visit should feel like entering a carefully designed digital
portfolio.

### Initial loading / brand reveal

Show a short, elegant ZARVETH brand introduction before the entry
screen.

Include:

-   A custom ZARVETH wordmark reveal.
-   A professional digital-style progress indicator.
-   Subtle scan-line or restrained glitch details, used sparingly.
-   A smooth transition from the loading state to the entry screen.

The progress indicator must reflect real loading/readiness where
practical. Do not use a fake timer that simply animates to 100%
regardless of actual loading. Avoid unnecessary waiting: the experience
should proceed as soon as essential resources are ready, with sensible
fallbacks for slow connections.

### Enter Portfolio screen

After the initial brand reveal, show a dedicated welcome/entry screen
with a clear call to action such as **"Enter Portfolio"**.

When the visitor activates it:

-   Transition smoothly and cinematically into the main homepage.
-   Use a polished reveal that feels connected to the ZARVETH identity.
-   Avoid long or obstructive transitions.
-   Respect reduced-motion preferences and provide a usable experience
    if animation is unavailable.

The intro and entry screen must not prevent visitors from accessing the
content or create unnecessary friction on repeat visits. Any
repeat-visit behavior should remain lightweight and predictable.

------------------------------------------------------------------------

## 7. Home / Hero Section

The hero should make a strong first impression and clearly introduce the
owner.

### Main content

**Name:** Muhammad Khawar Raza

**Brand:** ZARVETH

**Professional descriptors:** - Junior Game Developer - Unity 3D
Developer - Computer Science Student

**Hero tagline --- use exactly:**

> Creating Games. Understanding Security. Shaping Technology.

### Composition

Use a cinematic, editorial hero composition. Combine strong typography
with the supplied portrait photograph. The layout may use a split
composition or another refined arrangement if that produces the
strongest hierarchy.

The hero should include:

-   Prominent name and brand identity.
-   The exact tagline above.
-   A concise introduction or professional descriptor.
-   A clear visual focal point using the supplied portrait.
-   A natural visual cue or link encouraging visitors to explore the
    site.

### Motion

Use high-quality, controlled effects such as:

-   Animated typography reveals.
-   Text masking or staggered character/word reveals.
-   Subtle image reveal or transformation.
-   Restrained parallax.
-   Smooth transitions into the next section.

Keep the hero readable and avoid excessive movement behind text.

------------------------------------------------------------------------

## 8. About Me Section

This section should introduce the person in a genuine, approachable, and
professional way.

### Suggested content

> I'm Muhammad Khawar Raza, a first-semester Computer Science student
> with a strong interest in programming and game development. I enjoy
> turning ideas into interactive experiences and have built and
> published several small games. Alongside game development, I'm
> interested in understanding how technology and software systems work,
> and I hope to build a future career in cybersecurity.

This copy may be polished for flow, but preserve its meaning and do not
add unsupported claims.

### Photo usage

The owner has supplied two personal photographs:

-   A portrait photograph, suitable for the hero and/or About section.
-   A full-body photograph, suitable for an About composition or another
    appropriate visual placement.

Use the actual supplied photographs. Preserve the owner's identity and
facial appearance exactly.

Do not: - Generate replacement portraits. - Recreate or alter the
person's face with AI. - Change facial features, identity, or body
proportions. - Apply stylized transformations that make the person look
like someone else.

Permitted treatment includes normal cropping, sizing, positioning,
background/layout composition, and restrained standard image
adjustments. Use the photographs naturally and professionally.

------------------------------------------------------------------------

## 9. Experience Section

Present the owner's real organizational role in a polished timeline or
editorial experience layout.

### Experience entry

**Co-Founder & Chief Technology Officer (CTO)**\
**Roshni PK**\
**Since July/August 2024** (confirm the exact starting month with the
owner before publishing if a single month is required)

Organization context:

Roshni PK is a transcription organization/company that produces books
and reading materials for visually impaired people.

Owner's role:

The owner oversees the organization's technology systems as CTO.

### Accuracy requirements

-   Do not describe this as professional game-development employment.
-   Do not invent additional duties, tools, team size, technical
    systems, or measurable outcomes.
-   Do not claim a specific duration unless the exact start month and
    current date are confirmed.
-   Explain the organization's purpose respectfully and concisely.
-   Make the role visually prominent without overstating the scope of
    responsibilities.

------------------------------------------------------------------------

## 10. Skills Section

Show only the following confirmed skills.

### Main skills

-   Unity 3D
-   C#

### Basic familiarity

-   Unity Animator --- Basic
-   Unity UI --- Basic
-   Game Physics --- Basic

### Presentation

Use a modern, visually engaging skills layout. Possible treatments
include clean skill groupings, refined progress indicators, interactive
labels, or subtle motion.

Do not invent skill percentages or imply advanced proficiency. If visual
meters are used, label them clearly as illustrative rather than
objectively measured. A clean grouping with explicit "Basic" labels is
preferable to misleading numerical ratings.

Do not add the following as portfolio skills:

-   C programming
-   HTML
-   CSS
-   JavaScript
-   Git/GitHub as a technical skill
-   Blender
-   Visual Studio
-   Any other unconfirmed tools or technologies

A GitHub profile link may still appear in the social/contact area; that
does not make GitHub a listed technical skill.

------------------------------------------------------------------------

## 11. Projects Section

This is one of the most important parts of the website.

Use a **full-screen cinematic project showcase** rather than a small,
generic grid of cards. Each project should receive enough space for its
screenshot, title, concise description, technology/context, and a clear
action.

Use the actual screenshots supplied by the owner. Do not replace them
with generic stock images, unrelated AI-generated game art, or
fabricated screenshots.

### Project 1 --- Fruit Catcher

-   **Type:** 2D PC game
-   **Technology:** Unity and C#
-   **Live project:** https://froot-catcher.vercel.app/
-   **Description:** A 2D game in which fruits spawn from above and the
    player catches them. The project includes a fruit-spawning mechanic.
-   **Action:** Play Game

### Project 2 --- Maze Explorer

-   **Type:** 3D PC game
-   **Technology/context:** Unity 3D
-   **Description:** A 3D maze exploration game featuring a monster that
    chases the player, including monster AI and animation/rigging
    concepts.
-   **Live project:** https://maze-xplorer.vercel.app/
-   **Action:** Play Game

### Project 3 --- Plane Shooter

-   **Type:** 2D mobile game
-   **Technology:** Unity and C#
-   **Live project:** https://plane-shoooter.vercel.app/
-   **Description:** A 2D shooter in which enemies spawn from above and
    the player shoots them. The game includes a coin reward mechanic.
-   **Action:** Play Game

### Project 4 --- Arrow Maze

-   **Type:** Puzzle game
-   **Project context:** Vibe-coded / AI-assisted experimental project.
-   **Description:** Present it transparently as an AI-assisted
    experimental project. Do not imply that it was independently coded
    from scratch or use it as proof of advanced programming ability.
-   **Live project URL:** Not supplied in the current project brief. Do
    not invent one. Add a Play button only if the owner later supplies
    and confirms a working URL.
-   **Action:** Only show a working project action when a verified
    destination is provided.

### Project showcase behavior

-   Use large, high-quality project screenshots supplied by the owner.
-   Keep each project's original visual identity intact.
-   Use cinematic transitions between project showcases.
-   Use restrained parallax, image masking, depth, and layered
    composition where appropriate.
-   Include clear project names and readable descriptions.
-   Provide functional Play Game links for projects with supplied URLs.
-   Open external game links in a sensible way, preferably without
    unexpectedly losing the portfolio page.
-   Make controls usable with mouse, keyboard, and touch.
-   Ensure that project imagery does not cause layout shifts while
    loading.

Do not invent project statistics, downloads, player counts, ratings,
awards, or technical features.

------------------------------------------------------------------------

## 12. Interests Section

Include only the owner's confirmed interests:

-   Game Development
-   Programming / Software Development
-   Cybersecurity

Present these as areas of interest and direction---not as claims of
professional specialization or certification.

A visual treatment using restrained motion, typography, and abstract
imagery is appropriate. Do not add unrelated hobbies or interests.

------------------------------------------------------------------------

## 13. Contact Section

The contact section should make it simple for visitors to reach the
owner or view their profiles.

### Confirmed contact details

-   **Email:** khawarraza689@gmail.com
-   **LinkedIn:** https://www.linkedin.com/in/muhammad-khawar-raza/
-   **GitHub:** https://github.com/zarveth698
-   **Instagram:** https://www.instagram.com/the.khawarr/\
    **Handle:** @the.khawarr

### Functional requirements

-   Email should use a working `mailto:` link.
-   LinkedIn, GitHub, and Instagram should open the correct profile
    URLs.
-   Links should have clear hover, focus, and active states.
-   Add a convenient copy-email interaction if it can be implemented
    accessibly.
-   Do not invent a phone number, postal address, or contact form
    endpoint.
-   If a contact form is included, it must genuinely submit through a
    configured service or backend. Do not create a decorative form that
    silently does nothing. A simple, direct set of contact links is
    preferable until a real submission method is configured.

------------------------------------------------------------------------

## 14. Motion Graphics and Interaction Design

Motion is a defining part of the experience. The website should feel
cinematic and responsive, with motion that supports storytelling and
orientation.

### Desired motion language

-   Smooth section transitions.
-   Scroll-driven reveals and transformations.
-   Animated typography and text masking.
-   Layered parallax with restrained depth.
-   Image reveals and carefully controlled transformations.
-   Refined hover states and micro-interactions.
-   Subtle 3D movement where it improves the composition.
-   Consistent timing and easing across the site.

### Scroll-driven behavior

Use scroll position meaningfully to reveal or transform content.
Animations should feel connected to the visitor's movement, not like
unrelated effects playing automatically.

Requirements:

-   Avoid scroll hijacking.
-   Preserve normal browser scrolling.
-   Avoid making visitors wait for animations to finish before they can
    continue.
-   Keep content understandable if animations are reduced or disabled.
-   Prevent pinned sections from trapping visitors or behaving poorly on
    mobile.
-   Ensure that scroll-triggered effects clean up correctly when
    components unmount or layouts change.

### Quality bar

Avoid: - Cheap, repetitive bounce animations. - Excessive glitch
effects. - Constant flashing or distracting movement. - Unnecessary
spinning 3D objects. - Slow transitions that obstruct navigation. -
Animations that make text difficult to read. - Effects that look
impressive in isolation but harm usability.

The visual result should be premium and deliberate.

------------------------------------------------------------------------

## 15. Custom Cursor

Use a custom cursor on pointer-based desktop devices.

### Desired behavior

-   A small glowing cursor dot.
-   A smooth trailing element or subtle follower.
-   Expand or transform on interactive hover.
-   Show the label **"VIEW PROJECT"** when hovering over project
    showcase interactions, where appropriate.
-   Provide refined interactive states for buttons and links.

### Accessibility and device support

-   Do not replace the normal touch interaction on mobile.
-   Disable or adapt the custom cursor on touch devices.
-   Keep the native cursor behavior available where necessary.
-   Never make the custom cursor the only way to identify an interactive
    element.
-   Avoid lag, excessive trails, or performance-heavy effects.

------------------------------------------------------------------------

## 16. Background and Ambient Visual Effects

Use a coordinated combination of:

1.  Subtle animated grain/noise and dark gradients.
2.  Floating particles and softly glowing orbs.
3.  Abstract 3D shapes with gentle movement.
4.  A very low-opacity square grid pattern.

These effects should create depth without making the page visually busy.
Use them selectively and reduce or simplify them on lower-powered
devices.

------------------------------------------------------------------------

## 17. Sound Design

Use **subtle interaction sound effects only**.

No ambient music or continuous background soundtrack.

Possible sound moments:

-   A restrained cinematic entrance sound.
-   Soft button-click feedback.
-   Subtle navigation interaction sounds.
-   Small UI feedback sounds for meaningful actions.

Requirements:

-   Provide a visible sound on/off control.
-   Default to a respectful state and never force audio playback.
-   Do not autoplay sound before user interaction.
-   Keep sound effects short, quiet, and consistent.
-   Respect browser autoplay restrictions and user preferences.
-   Ensure the website remains fully usable with sound disabled.

------------------------------------------------------------------------

## 18. Responsive Experience

The website must be designed for desktop, tablet, and mobile---not
merely scaled down from desktop.

### Desktop

-   Full cinematic presentation.
-   Richer scroll-driven motion and 3D details where performance allows.
-   Custom cursor.
-   Spacious editorial layouts and full-screen project showcases.

### Tablet

-   Reflow compositions intelligently.
-   Preserve typography hierarchy and image quality.
-   Adapt navigation and interactive targets.
-   Reduce effects only where needed for performance or usability.

### Mobile

-   Touch-friendly navigation and controls.
-   No horizontal overflow or broken layouts.
-   No custom desktop cursor.
-   Simplified or adapted 3D/background effects.
-   Shorter and lighter motion where necessary.
-   Project showcases that work naturally with touch and vertical
    scrolling.
-   Readable text and appropriately sized tap targets.

The mobile experience should still feel premium and cinematic.
Optimization should adapt effects intelligently rather than making the
mobile site feel like a stripped-down afterthought.

------------------------------------------------------------------------

## 19. Technology Direction

The owner's selected primary stack is:

-   **React**
-   **Vite**
-   **GSAP**
-   **GSAP ScrollTrigger**
-   **Three.js**

Other suitable libraries may be used when they genuinely improve the
result.

Potential supporting tools include:

-   **React Three Fiber** for integrating Three.js scenes with React, if
    useful.
-   **Lenis** for smooth scrolling, only if it remains compatible with
    native scrolling, accessibility, and ScrollTrigger synchronization.
-   **Framer Motion** for selected UI transitions or micro-interactions,
    if it does not create unnecessary overlap with GSAP.
-   CSS transitions and keyframes for lightweight interface motion.

### Technical principles

-   Avoid using multiple animation libraries for the same job without a
    clear reason.
-   Prefer GSAP/ScrollTrigger for complex timeline and scroll-driven
    sequences.
-   Use Three.js selectively for meaningful 3D elements.
-   Keep the application modular and maintainable.
-   Use reusable components and consistent design tokens.
-   Optimize images, fonts, textures, and 3D assets.
-   Lazy-load non-critical media and heavy visual modules.
-   Clean up animation timelines, event listeners, and WebGL resources
    correctly.
-   Handle loading failures gracefully.
-   Keep external project links and contact links accurate.
-   Ensure the website builds and runs reliably with Vite.

The stack is a direction, not a requirement to force every listed
library into the project. The implementation should use the smallest
suitable set of tools to achieve the intended quality.

------------------------------------------------------------------------

## 20. Performance, Accessibility, and Reliability

A visually ambitious portfolio must still be fast and dependable.

### Performance

-   Optimize supplied images without visibly damaging quality.
-   Use modern image formats where supported.
-   Load critical hero assets early and defer non-critical assets.
-   Lazy-load below-the-fold project images and heavy 3D content.
-   Avoid unnecessary large textures, excessive particles, and expensive
    real-time effects.
-   Use device-aware quality settings for 3D and motion.
-   Avoid layout shifts during image/font loading.
-   Keep animations smooth on typical modern devices.
-   Provide a graceful fallback if WebGL or a 3D feature is unavailable.

### Accessibility

-   Use semantic HTML landmarks and a logical heading hierarchy.
-   Ensure sufficient text contrast.
-   Make navigation and interactive controls keyboard accessible.
-   Provide visible focus states.
-   Use meaningful alternative text for informative images.
-   Respect `prefers-reduced-motion`.
-   Do not rely on color or motion alone to communicate information.
-   Ensure sound is optional and never required to understand the site.

### Reliability

-   All navigation links must point to real sections.
-   All supplied project URLs must be tested.
-   Social and email links must work.
-   Buttons must perform their stated actions.
-   No decorative control should appear interactive if it does nothing.
-   No placeholder links, invented destinations, or fake contact
    submissions.
-   Provide graceful behavior when an external project is unavailable.

------------------------------------------------------------------------

## 21. Content Accuracy and Boundaries

The website must represent the owner honestly.

### Do not claim or invent

-   A completed university degree.
-   Professional game-development employment.
-   Two years of professional game-development experience.
-   Advanced proficiency in skills marked Basic.
-   Cybersecurity professional experience, certifications, or
    qualifications.
-   Unconfirmed technical tools or programming languages.
-   Project metrics, awards, downloads, ratings, or player counts.
-   Additional responsibilities at Roshni PK beyond the information
    supplied.
-   A live Arrow Maze URL unless one is provided and verified.

### Education wording

Use:

**BS Computer Science (BSCS) --- Currently Enrolled**\
**COMSATS University Islamabad, Abbottabad Campus**\
**First Semester**

Do not present the degree as completed.

### Project transparency

Arrow Maze must be identified as an AI-assisted / vibe-coded
experimental project. Keep the presentation positive but transparent
about its development context.

------------------------------------------------------------------------

## 22. Final Design and Delivery Acceptance Criteria

The concept is considered successfully realized only when the following
are true:

### Brand and visual design

-   [ ] ZARVETH has a distinctive, professional gaming-inspired
    wordmark.
-   [ ] The reference typography has been investigated and either
    verified or closely matched.
-   [ ] The site has a cohesive dark-premium visual system with
    restrained purple accents.
-   [ ] The design feels custom and art-directed, not like a generic
    template.
-   [ ] The supplied personal photographs are used without changing the
    owner's identity.
-   [ ] The supplied game screenshots are used in the project showcases.

### Structure and content

-   [ ] Exactly seven main sections are present: Home, About Me,
    Experience, Skills, Projects, Interests, Contact.
-   [ ] No extra Achievements, Certifications, CV/Resume, Languages,
    Testimonials, or Services sections are added.
-   [ ] The hero tagline is reproduced exactly.
-   [ ] Education, skills, experience, and project descriptions remain
    accurate.
-   [ ] Arrow Maze is transparently identified as AI-assisted /
    vibe-coded.
-   [ ] No unsupported claims or invented statistics appear.

### Functionality and experience

-   [ ] Loading/brand reveal and Enter Portfolio flow work.
-   [ ] Navigation smoothly reaches every section.
-   [ ] Active navigation state updates correctly.
-   [ ] Project showcase transitions work.
-   [ ] Fruit Catcher, Maze Explorer, and Plane Shooter Play links open
    their supplied destinations.
-   [ ] Arrow Maze has no invented play destination.
-   [ ] Email and social links work.
-   [ ] Custom cursor works appropriately on pointer devices and is
    adapted for touch.
-   [ ] Sound effects are subtle, optional, and controllable.
-   [ ] All visible controls perform real actions.

### Quality and responsiveness

-   [ ] Desktop, tablet, and mobile layouts are all intentionally
    designed.
-   [ ] There is no horizontal overflow or broken content.
-   [ ] Motion remains smooth and does not obstruct scrolling.
-   [ ] Reduced-motion preferences are respected.
-   [ ] Performance remains acceptable, with graceful fallbacks for
    heavy visual effects.
-   [ ] Keyboard navigation, focus states, contrast, and semantic
    structure are considered.
-   [ ] The project builds and runs reliably.

------------------------------------------------------------------------

## 23. Final Creative Direction

The finished ZARVETH portfolio should feel like a premium digital
identity for a young developer who is building games, exploring
technology, and developing toward a future in cybersecurity.

It should be cinematic without being chaotic, gaming-inspired without
looking childish, modern without relying on trends, and technically
impressive without sacrificing clarity.

**The central idea: a professional developer portfolio presented as an
immersive ZARVETH experience.**

Keep the seven agreed sections, the confirmed personal details, the real
project screenshots, and the actual supplied links. Do not add
unrequested sections or invent information to make the portfolio appear
more accomplished than it is.
