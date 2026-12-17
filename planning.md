# ZARVETH --- Website Implementation Plan

> **Project:** Personal portfolio of Muhammad Khawar Raza\
> **Brand:** ZARVETH\
> **Companion document:** `idea.md`\
> **Purpose:** Provide a sequential, implementation-ready roadmap for a
> coding agent.\
> **Primary stack:** React + Vite, GSAP + ScrollTrigger, Three.js\
> **Deployment target:** Vercel (final deployment configuration to be
> confirmed during implementation)\
> **Scope rule:** Implement only the seven sections defined in
> `idea.md`. Do not add unrequested sections or features.

------------------------------------------------------------------------

## 0. Instructions for the Coding Agent

Treat `idea.md` as the source of truth for the website's content, visual
direction, identity, and functional requirements. This file defines the
order of implementation and the checks required before moving forward.

### Non-negotiable rules

1.  Build a premium, cinematic, responsive portfolio---not a generic
    template.
2.  Use the confirmed personal information and project details only.
    Never invent qualifications, employment, technical skills, project
    statistics, or links.
3.  Keep exactly seven main sections:
    -   Home
    -   About Me
    -   Experience
    -   Skills
    -   Projects
    -   Interests
    -   Contact
4.  Do not add Achievements, Certifications, Testimonials, Resume/CV,
    Languages, Services, or other unrequested sections.
5.  Use the owner's actual supplied portrait photographs and game
    screenshots. Do not replace them with stock imagery or AI-generated
    substitutes.
6.  Preserve the owner's face and identity in personal photographs. Only
    normal cropping, sizing, positioning, and restrained image
    adjustments are allowed.
7.  Do not claim that the exact font from the Dribbble references has
    been identified unless it has genuinely been verified. If it cannot
    be verified, select a close, high-quality alternative.
8.  Every visible control must work. Do not leave decorative buttons,
    fake forms, placeholder links, or nonfunctional interactions.
9.  Prioritize accessibility, responsive behavior, and performance
    alongside visual quality.
10. Do not add `README.md`. The requested planning documents are
    `idea.md` and `planning.md` only.

### Work method

-   Complete phases in order.
-   Keep the application runnable after each major phase.
-   Test each phase against its acceptance criteria before proceeding.
-   Do not build all effects at once. Establish layout, content, and
    functionality first; then add motion and 3D progressively.
-   If a requirement cannot be implemented reliably, document the
    limitation and provide the best functional fallback rather than
    faking it.

------------------------------------------------------------------------

## 1. Project Setup and Technical Foundation

### Tasks

1.  Inspect the existing project directory before changing anything.
2.  Check whether a React + Vite project already exists.
3.  Preserve useful existing configuration and code where appropriate;
    do not overwrite working project files without inspection.
4.  Initialize or configure React + Vite if the project is not already
    set up.
5.  Configure the development and production scripts.
6.  Install only the dependencies required for the selected
    implementation.
7.  Set up a clear source structure, for example:

``` text
src/
  assets/
    images/
    fonts/
    audio/
    models/
  components/
    layout/
    navigation/
    intro/
    motion/
    projects/
    ui/
  sections/
    Home/
    About/
    Experience/
    Skills/
    Projects/
    Interests/
    Contact/
  hooks/
  styles/
  utils/
  App.jsx
  main.jsx
public/
```

The exact structure may be adapted, but keep components modular and easy
to maintain.

### Technology choices

-   React + Vite for the application.
-   GSAP + ScrollTrigger for timeline animation and scroll-driven
    effects.
-   Three.js for selected 3D visuals.
-   React Three Fiber may be used if it makes Three.js integration
    cleaner.
-   Lenis may be used for smooth scrolling only if it remains compatible
    with native scrolling, accessibility, and ScrollTrigger.
-   Framer Motion may be used for selected UI transitions only if it
    does not duplicate GSAP unnecessarily.
-   Use CSS for lightweight transitions and interface styling.

Do not install every suggested library by default. Choose the smallest
suitable set.

### Acceptance criteria

-   [ ] The project starts locally without errors.
-   [ ] The production build completes successfully.
-   [ ] Dependencies are justified and not unnecessarily duplicated.
-   [ ] The codebase has a clear, maintainable structure.
-   [ ] No unrelated starter-template content remains.

------------------------------------------------------------------------

## 2. Asset Collection and Verification

Do this before detailed visual implementation.

### Required assets

Collect the actual assets supplied by the owner:

-   Portrait photograph.
-   Full-body photograph.
-   Fruit Catcher screenshot(s).
-   Maze Explorer screenshot(s).
-   Plane Shooter screenshot(s).
-   Arrow Maze screenshot.

Also collect or verify:

-   The two Dribbble reference images/URLs.
-   Any supplied logo assets, if the owner provides them.
-   Any font files or font licensing/source details if a candidate
    reference font is identified.
-   Optional short UI sound effects, if used.

### Asset handling

1.  Inspect each image to identify its project or intended placement.
2.  Keep original source assets unchanged in a safe source location.
3.  Create optimized web versions while preserving visual quality.
4.  Use descriptive filenames.
5.  Record dimensions and aspect ratios.
6.  Ensure project screenshots are not stretched or distorted.
7.  Do not invent missing screenshots or use unrelated game imagery.
8.  Do not infer or invent the Arrow Maze live URL.

### Personal-photo restrictions

-   Use the actual photographs.
-   Do not regenerate the person or alter facial identity.
-   Do not apply AI face replacement, face reshaping, or
    identity-changing filters.
-   Only use normal crop, scale, position, and subtle standard
    adjustments.

### Font investigation

1.  Inspect the typography in both reference images.
2.  Try to identify the typeface using reliable
    visual/font-identification methods.
3.  Verify the font's name and availability before claiming a match.
4.  Check its license and web-use terms.
5.  If the exact typeface cannot be established, choose a close
    alternative based on letterforms, proportions, weight, and overall
    character.
6.  Use a restrained font system with clear display, heading, body, and
    UI roles.
7.  Give the ZARVETH wordmark its own modern gaming-inspired typographic
    treatment while preserving legibility.

### Acceptance criteria

-   [ ] All available supplied images are identified.
-   [ ] Personal images preserve the owner's identity.
-   [ ] Project screenshots retain their original appearance and
    proportions.
-   [ ] No placeholder or unrelated image is being mistaken for an
    owner's asset.
-   [ ] Font choice is documented honestly as verified or an
    alternative.

------------------------------------------------------------------------

## 3. Design System and Brand Foundation

Build the visual system before implementing all page sections.

### Brand work

Create the ZARVETH wordmark direction described in `idea.md`:

-   Modern and gaming-inspired.
-   Professional, premium, and distinctive.
-   Bold and legible at multiple sizes.
-   Avoid generic esports styling, excessive glitch, or unnecessary
    decoration.

Create suitable variants or treatments for:

-   Intro/loading screen.
-   Navbar.
-   Footer.
-   Small brand placements.

Keep the logo consistent across the site.

### Color and visual tokens

Establish reusable design tokens for:

-   Deep black and charcoal backgrounds.
-   White and soft-grey text.
-   Restrained dark-purple / neon-violet accents.
-   Border and divider tones.
-   Gradient treatments.
-   Glow and shadow levels.
-   Spacing scale.
-   Corner radii.
-   Typography scale.
-   Motion durations and easing.

Do not scatter unrelated one-off values throughout the stylesheet.

### Global layout

Define:

-   Maximum content widths.
-   Section spacing.
-   Responsive breakpoints.
-   Grid behavior.
-   Image aspect-ratio rules.
-   Navigation dimensions.
-   Layering and z-index conventions.

### Background foundation

Create a subtle base treatment using:

-   Dark gradients.
-   Low-opacity square grid.
-   Restrained grain/noise.
-   Carefully limited ambient highlights.

Do not add every particle and 3D effect yet.

### Acceptance criteria

-   [ ] Colors and typography feel consistent.
-   [ ] ZARVETH branding looks premium and legible.
-   [ ] The design is not visually overloaded.
-   [ ] Shared layout and styling rules are reusable.
-   [ ] Text contrast is sufficient.

------------------------------------------------------------------------

## 4. Application Shell and Seven-Section Structure

Create the complete page structure before detailed animation.

### Required sections---in this exact scope

1.  Home
2.  About Me
3.  Experience
4.  Skills
5.  Projects
6.  Interests
7.  Contact

Do not create any additional main section.

### Tasks

1.  Build the main application shell.
2.  Add all seven sections in the intended order.
3.  Give each section a stable ID for navigation.
4.  Establish semantic section landmarks and a logical heading
    hierarchy.
5.  Add a consistent page container and responsive spacing.
6.  Confirm the page can be navigated and read with motion disabled.
7.  Add a simple footer treatment that does not become an extra content
    section.

### Acceptance criteria

-   [ ] All seven sections exist in the correct order.
-   [ ] No unrequested section has been added.
-   [ ] Each section has a stable navigation target.
-   [ ] The page remains readable without animation.
-   [ ] No horizontal overflow is present at common viewport widths.

------------------------------------------------------------------------

## 5. Navigation System

Implement the fixed/sticky navigation.

### Required links

-   Home
-   About Me
-   Experience
-   Skills
-   Projects
-   Interests
-   Contact

### Tasks

1.  Build the desktop navbar using the design system.
2.  Add smooth navigation to each section.
3.  Track the visible section and update the active navigation item.
4.  Add a polished navbar state change after scrolling, such as a subtle
    background, blur, or border treatment.
5.  Build an animated mobile navigation menu.
6.  Ensure the mobile menu opens, closes, and navigates reliably.
7.  Close the mobile menu after a navigation selection.
8.  Support keyboard operation and visible focus states.
9.  Avoid scroll hijacking and preserve normal browser behavior.

If Lenis is used, synchronize it correctly with ScrollTrigger and
preserve anchor navigation and accessibility.

### Acceptance criteria

-   [ ] Every navigation item reaches the correct section.
-   [ ] Active state updates as the visitor scrolls.
-   [ ] Navbar remains readable over all backgrounds.
-   [ ] Mobile navigation works with touch and keyboard.
-   [ ] No navigation action traps the visitor.

------------------------------------------------------------------------

## 6. Intro, Loading Reveal, and Enter Portfolio Flow

Implement the first-visit experience after the basic application shell
exists.

### Stage A --- Brand loading reveal

Include:

-   ZARVETH wordmark reveal.
-   Professional digital-style progress indicator.
-   Restrained scan-line or glitch detail.
-   Smooth transition into the entry screen.

### Progress behavior

-   Tie progress to real application/resource readiness where practical.
-   Do not use a timer that falsely claims the site has loaded.
-   Use clear loading states for essential assets.
-   Avoid blocking the experience for optional 3D or below-the-fold
    media.
-   Provide a graceful timeout/fallback if a nonessential asset fails.
-   Do not hold the visitor on a completed loading screen unnecessarily.

### Stage B --- Enter Portfolio screen

After the reveal, show a welcome/entry screen with a clear **Enter
Portfolio** action.

On activation:

-   Transition smoothly into the Home/Hero section.
-   Use a coherent cinematic reveal.
-   Keep the transition short and responsive.
-   Ensure keyboard and touch activation work.

### Repeat visits and reduced motion

-   Do not make repeat visits unnecessarily slow.
-   Any remembered intro state must be implemented carefully and should
    not prevent access to the site.
-   Respect `prefers-reduced-motion`.
-   If motion is reduced, use a quick, simple transition or show the
    main content directly.

### Acceptance criteria

-   [ ] Brand reveal displays correctly.
-   [ ] Progress is tied to genuine readiness rather than a fake timer.
-   [ ] Enter Portfolio works with mouse, keyboard, and touch.
-   [ ] The visitor can reach the main site without unnecessary delay.
-   [ ] Failed optional assets do not block the page.

------------------------------------------------------------------------

## 7. Home / Hero Section

Implement the main introduction.

### Content---use exactly

**Name:** Muhammad Khawar Raza\
**Brand:** ZARVETH

**Professional descriptors:** - Junior Game Developer - Unity 3D
Developer - Computer Science Student

**Tagline:**

> Creating Games. Understanding Security. Shaping Technology.

Do not rewrite the tagline.

### Visual implementation

1.  Use the supplied portrait photograph.
2.  Create a strong editorial composition with a clear visual hierarchy.
3.  Make the owner's name and tagline immediately readable.
4.  Include a concise professional descriptor.
5.  Add a subtle cue to explore the rest of the portfolio.
6.  Keep the hero visually connected to the intro/brand reveal.

### Motion implementation

Add effects progressively:

-   Text/word reveal.
-   Text masking or staggered typography.
-   Portrait reveal or restrained image transformation.
-   Subtle parallax.
-   Transition into the next section.

Do not let the hero animation delay access to content.

### Acceptance criteria

-   [ ] Name, brand, descriptors, and exact tagline are correct.
-   [ ] Supplied portrait is used without identity changes.
-   [ ] Hero works at desktop, tablet, and mobile sizes.
-   [ ] Text remains legible and motion does not obstruct it.

------------------------------------------------------------------------

## 8. About Me Section

### Content basis

Use the following information and preserve its meaning:

> I'm Muhammad Khawar Raza, a first-semester Computer Science student
> with a strong interest in programming and game development. I enjoy
> turning ideas into interactive experiences and have built and
> published several small games. Alongside game development, I'm
> interested in understanding how technology and software systems work,
> and I hope to build a future career in cybersecurity.

Copy may be lightly polished for readability, but do not add unsupported
experience.

### Tasks

1.  Build a visually distinct About layout.
2.  Use the supplied full-body photograph where it fits naturally.
3.  Keep the portrait and full-body images visually consistent.
4.  Add subtle reveal/parallax effects only after the static layout is
    correct.
5.  Ensure the text remains easy to read on small screens.

### Acceptance criteria

-   [ ] The section accurately reflects the owner's background.
-   [ ] No professional experience or credentials are invented.
-   [ ] Supplied photo is used without altering identity.
-   [ ] Layout remains readable and responsive.

------------------------------------------------------------------------

## 9. Experience Section

### Confirmed entry

**Co-Founder & Chief Technology Officer (CTO)**\
**Roshni PK**\
**Since July/August 2024** --- confirm exact month with owner if the
final design requires a single month.

Organization context:

Roshni PK is a transcription organization/company that produces books
and reading materials for visually impaired people.

Owner's responsibility:

The owner oversees the organization's technology systems as CTO.

### Tasks

1.  Create a refined timeline or editorial experience presentation.
2.  Make role, organization, and date easy to scan.
3.  Explain the organization's purpose briefly and respectfully.
4.  Use subtle timeline/scroll reveals without hiding content.
5.  Do not invent additional duties, tools, team size, outcomes, or
    metrics.
6.  Do not describe this as game-development employment.

### Acceptance criteria

-   [ ] Role and organization name are correct.
-   [ ] Organization context is accurate.
-   [ ] Date is presented without unsupported precision.
-   [ ] Responsibilities are not exaggerated.

------------------------------------------------------------------------

## 10. Skills Section

### Confirmed content

**Main skills** - Unity 3D - C#

**Basic familiarity** - Unity Animator --- Basic - Unity UI --- Basic -
Game Physics --- Basic

### Tasks

1.  Group main skills and basic familiarity clearly.
2.  Choose a clean, visually engaging layout.
3.  Use restrained hover or reveal motion.
4.  If using visual meters, do not imply measured proficiency or invent
    percentages.
5.  Prefer explicit labels over misleading skill scores.
6.  Do not add unconfirmed tools or languages.

### Explicit exclusions

Do not list C programming, HTML, CSS, JavaScript, Blender, Visual
Studio, or Git/GitHub as technical skills.

The GitHub profile may appear as a social/contact link only.

### Acceptance criteria

-   [ ] Only confirmed skills appear.
-   [ ] Basic-level items are clearly labelled Basic.
-   [ ] No fabricated skill percentages or proficiency claims.
-   [ ] Skills remain easy to read on mobile.

------------------------------------------------------------------------

## 11. Projects Showcase

This is a central part of the portfolio. Implement it as a cinematic,
full-screen or near-full-screen showcase---not a generic row of small
cards.

### Shared project layout

Each project presentation should include:

-   Actual supplied screenshot(s).
-   Project title.
-   Concise, accurate description.
-   Project type/context.
-   Technology only where confirmed.
-   A clear working Play Game action when a URL is supplied.
-   A consistent visual system across projects.

Use transitions, image masks, restrained parallax, and depth carefully.
Make sure visitors can still navigate normally and that touch controls
work.

### Project 1 --- Fruit Catcher

-   Type: 2D PC game.
-   Technology: Unity and C#.
-   URL: https://froot-catcher.vercel.app/
-   Description: A 2D game in which fruits spawn from above and the
    player catches them; includes a fruit-spawning mechanic.
-   CTA: Play Game.

### Project 2 --- Maze Explorer

-   Type: 3D PC game.
-   Technology/context: Unity 3D.
-   URL: https://maze-xplorer.vercel.app/
-   Description: A 3D maze exploration game featuring a monster that
    chases the player, with monster AI and animation/rigging concepts.
-   CTA: Play Game.

### Project 3 --- Plane Shooter

-   Type: 2D mobile game.
-   Technology: Unity and C#.
-   URL: https://plane-shoooter.vercel.app/
-   Description: Enemies spawn from above and the player shoots them;
    includes a coin reward mechanic.
-   CTA: Play Game.

### Project 4 --- Arrow Maze

-   Type: Puzzle game.
-   Context: Vibe-coded / AI-assisted experimental project.
-   Description: Present it honestly as an AI-assisted experimental
    project. Do not imply that it was independently coded from scratch.
-   URL: Not supplied in the confirmed brief.
-   CTA: Do not display a working Play button until the owner supplies
    and confirms a valid destination.

### Tasks

1.  Verify that each supplied project screenshot corresponds to the
    correct game.
2.  Use image dimensions that preserve the original aspect ratio.
3.  Build a reusable project showcase component.
4.  Add the four projects in the order above unless the owner later
    requests a change.
5.  Add cinematic transitions between projects.
6.  Make project navigation usable with touch, keyboard, and pointer.
7.  Test each supplied URL.
8.  Open external projects in a sensible way that does not unexpectedly
    discard the portfolio page.
9.  Provide an honest fallback if a game is temporarily unavailable.
10. Do not invent ratings, downloads, player counts, awards, or
    technical details.

### Acceptance criteria

-   [ ] All four projects are represented.
-   [ ] Correct supplied screenshots are used.
-   [ ] Descriptions match confirmed information.
-   [ ] Fruit Catcher, Maze Explorer, and Plane Shooter links work.
-   [ ] Arrow Maze has no invented URL or fake CTA.
-   [ ] Showcase is responsive and usable without animation.

------------------------------------------------------------------------

## 12. Interests Section

Include only:

-   Game Development
-   Programming / Software Development
-   Cybersecurity

### Tasks

1.  Present the three interests as areas of interest and direction.
2.  Use concise copy and restrained visual storytelling.
3.  Make clear that cybersecurity is a future career interest, not
    claimed professional experience.
4.  Do not add unrelated hobbies or interests.

### Acceptance criteria

-   [ ] Only the three confirmed interests appear.
-   [ ] No unsupported professional claims are made.
-   [ ] Layout is consistent with the rest of the site.

------------------------------------------------------------------------

## 13. Contact Section and Footer

### Confirmed details

-   Email: khawarraza689@gmail.com
-   LinkedIn: https://www.linkedin.com/in/muhammad-khawar-raza/
-   GitHub: https://github.com/zarveth698
-   Instagram: https://www.instagram.com/the.khawarr/
-   Instagram handle: @the.khawarr

### Tasks

1.  Build a clear, polished contact layout.
2.  Add a working `mailto:` link for email.
3.  Add correct LinkedIn, GitHub, and Instagram profile links.
4.  Add accessible hover, active, and focus states.
5.  Add copy-email interaction only if it works reliably and provides
    feedback.
6.  Do not invent a phone number or postal address.
7.  Do not create a decorative contact form. If a form is later
    requested, it must connect to a real submission service or backend.
8.  Add a restrained footer with ZARVETH branding and relevant profile
    links. Do not turn the footer into an extra main section.

### Acceptance criteria

-   [ ] Email link opens a mail client.
-   [ ] All three social/profile links open the correct destinations.
-   [ ] Copy-email control, if present, works and confirms the action.
-   [ ] No dead links or fake form submission.

------------------------------------------------------------------------

## 14. Custom Cursor

Implement after the normal interaction states are complete.

### Desktop/pointer behavior

-   Small glowing cursor dot.
-   Smooth trailing follower.
-   Expand/transform on interactive hover.
-   Show **VIEW PROJECT** over relevant project interactions.
-   Provide clear hover states for buttons and links.

### Touch and accessibility

-   Disable or adapt on touch devices.
-   Never make the custom cursor necessary to use the site.
-   Preserve normal keyboard focus behavior.
-   Keep the effect lightweight and responsive.
-   Avoid excessive lag or large cursor trails.

### Acceptance criteria

-   [ ] Cursor works smoothly on pointer devices.
-   [ ] Project hover label appears only in the appropriate context.
-   [ ] Touch devices use normal touch interaction.
-   [ ] Keyboard users can identify and activate all controls.

------------------------------------------------------------------------

## 15. Background Effects and 3D Layer

Add advanced visual effects only after the content and core interactions
work.

### Background layers

Use a controlled combination of:

-   Subtle grain/noise and dark gradients.
-   Floating particles and glowing orbs.
-   Low-opacity square grid.
-   Abstract 3D shapes with gentle movement.

### Three.js implementation

1.  Choose one or a small number of purposeful 3D elements.
2.  Use Three.js or React Three Fiber where it improves integration.
3.  Keep 3D elements behind or around content, never in front of
    important text.
4.  Use restrained motion and lighting.
5.  Avoid unnecessary high-poly assets, large textures, or constant
    expensive rendering.
6.  Pause or reduce rendering when appropriate, such as when the visual
    is off-screen or the page is not active.
7.  Provide a static/CSS fallback if WebGL is unavailable.
8.  Reduce quality on lower-powered devices.

### Acceptance criteria

-   [ ] 3D effects support the design rather than distract from it.
-   [ ] Text and controls remain clear.
-   [ ] A graceful fallback exists if WebGL fails.
-   [ ] Mobile performance remains acceptable.

------------------------------------------------------------------------

## 16. Motion System and ScrollTrigger Integration

Once all sections have a stable static layout, implement the motion
system.

### Motion priorities

1.  Intro and brand reveal.
2.  Hero typography and portrait reveal.
3.  Section entrance transitions.
4.  Project showcase transitions.
5.  Selected image masks and parallax.
6.  Small hover and interface micro-interactions.
7.  Optional ambient 3D motion.

### GSAP / ScrollTrigger rules

-   Use reusable animation utilities where possible.
-   Scope animations to the relevant React component.
-   Clean up GSAP contexts, ScrollTriggers, timelines, and event
    listeners on unmount.
-   Recalculate positions when images/fonts/layouts finish loading.
-   Avoid creating duplicate ScrollTriggers during React re-renders.
-   Avoid pinning large sections on small screens unless thoroughly
    tested.
-   Preserve native scrolling; do not hijack wheel or touch input.
-   Ensure animations do not block reading or interaction.
-   Respect reduced-motion preferences with simpler or disabled motion.

### Quality review

Remove any animation that is: - Repetitive without purpose. - Too slow
or obstructive. - Distracting or difficult to read. - Causing jank or
scroll instability. - Inconsistent with the premium visual direction.

### Acceptance criteria

-   [ ] Motion is smooth and intentional.
-   [ ] Scroll remains natural and responsive.
-   [ ] No duplicate or stale scroll triggers remain.
-   [ ] Reduced-motion mode remains usable.
-   [ ] Mobile motion is tuned for touch and performance.

------------------------------------------------------------------------

## 17. Sound Effects

Implement optional sound only after all primary interactions are stable.

### Sound moments

-   Short cinematic entrance sound.
-   Soft button-click feedback.
-   Subtle navigation interaction sounds.
-   Small UI feedback sounds for meaningful actions.

### Rules

-   No ambient music or continuous background soundtrack.
-   Do not autoplay audio before user interaction.
-   Include a visible sound on/off control.
-   Keep effects quiet, brief, and consistent.
-   Respect browser autoplay restrictions.
-   Ensure the site is fully usable with sound off.
-   Avoid sounds on every scroll event or repetitive hover movement.

### Acceptance criteria

-   [ ] Sound is optional and controllable.
-   [ ] No background music is included.
-   [ ] No sound plays unexpectedly before interaction.
-   [ ] The sound toggle works across the site.

------------------------------------------------------------------------

## 18. Responsive Implementation

Do not wait until the end to think about mobile. Build and review
responsive behavior during each section phase, then perform a dedicated
responsive pass.

### Desktop

-   Full cinematic composition.
-   Richer motion and 3D where performance allows.
-   Custom cursor.
-   Full project showcase layouts.

### Tablet

-   Reflow hero and content layouts.
-   Keep image proportions and typography hierarchy.
-   Adjust navigation and interactive controls.
-   Reduce heavy visual effects only where necessary.

### Mobile

-   Touch-friendly navigation.
-   No custom desktop cursor.
-   No horizontal overflow.
-   Adapted project showcase layout.
-   Simplified 3D and particle effects.
-   Shorter/lighter animations where needed.
-   Readable typography and comfortable tap targets.
-   Preserve the premium brand identity.

### Test viewport categories

At minimum, test:

-   Small mobile.
-   Large mobile.
-   Tablet portrait and landscape.
-   Laptop.
-   Large desktop.

Also test orientation changes and browser zoom where practical.

### Acceptance criteria

-   [ ] No layout breaks at common screen sizes.
-   [ ] No horizontal scrolling caused by decorative elements.
-   [ ] All navigation and project controls work on touch.
-   [ ] Text and buttons remain readable and usable.
-   [ ] Mobile still feels intentionally designed, not merely reduced.

------------------------------------------------------------------------

## 19. Accessibility and Reduced-Motion Pass

Perform a dedicated accessibility review before final polish.

### Tasks

-   Use semantic HTML elements.
-   Maintain a logical heading hierarchy.
-   Provide meaningful alt text for informative images.
-   Ensure keyboard navigation for links, menus, buttons, and project
    controls.
-   Add visible focus states.
-   Ensure adequate text/background contrast.
-   Do not rely on color alone for active or status states.
-   Respect `prefers-reduced-motion`.
-   Avoid flashing effects.
-   Ensure sound is never required to understand content.
-   Make mobile tap targets comfortable.
-   Ensure custom cursor effects do not hide the native interaction
    model.

### Acceptance criteria

-   [ ] The site can be navigated with a keyboard.
-   [ ] Focus is visible and logical.
-   [ ] Reduced-motion mode is usable.
-   [ ] Informative imagery has appropriate alternative text.
-   [ ] Contrast and control labels are reviewed.

------------------------------------------------------------------------

## 20. Performance Optimization

Carry out optimization after the complete experience is implemented, and
continue to monitor it during development.

### Images and fonts

-   Compress and resize images appropriately.
-   Use modern image formats where supported.
-   Avoid loading every large project screenshot immediately.
-   Preload only genuinely critical assets, such as the primary hero
    image or essential font.
-   Use font-display behavior that avoids invisible text for long
    periods.
-   Prevent layout shifts by reserving image dimensions.

### Animation and 3D

-   Keep particle counts controlled.
-   Avoid unnecessary continuous rendering.
-   Reduce 3D complexity on mobile and lower-powered devices.
-   Pause off-screen or nonessential effects when practical.
-   Avoid excessive blur, giant shadows, and expensive full-screen
    filters.
-   Clean up WebGL resources and animation listeners.

### Loading and failure handling

-   Lazy-load non-critical content.
-   Do not block the main site for optional effects.
-   Provide a static fallback if WebGL is unavailable.
-   Provide a graceful fallback if an image or external project cannot
    load.
-   Keep loading progress honest.

### Acceptance criteria

-   [ ] No major avoidable layout shifts.
-   [ ] Initial content appears promptly.
-   [ ] Heavy assets are deferred where appropriate.
-   [ ] Animation remains stable on typical devices.
-   [ ] 3D failure does not break the website.

------------------------------------------------------------------------

## 21. Functional and Content QA

Test every real action, not just the visual appearance.

### Navigation

-   [ ] Home link works.
-   [ ] About Me link works.
-   [ ] Experience link works.
-   [ ] Skills link works.
-   [ ] Projects link works.
-   [ ] Interests link works.
-   [ ] Contact link works.
-   [ ] Active state tracks the current section.
-   [ ] Mobile menu opens, closes, and navigates.

### Intro and hero

-   [ ] Brand reveal displays.
-   [ ] Loading indicator reflects actual readiness.
-   [ ] Enter Portfolio works.
-   [ ] Hero tagline is exact.
-   [ ] Portrait is the supplied image and identity is preserved.

### Projects

-   [ ] Fruit Catcher screenshot and link are correct.
-   [ ] Maze Explorer screenshot and link are correct.
-   [ ] Plane Shooter screenshot and link are correct.
-   [ ] Arrow Maze is labelled as AI-assisted / vibe-coded.
-   [ ] Arrow Maze has no invented live URL.
-   [ ] Project controls work with keyboard and touch.

### Contact

-   [ ] Email link is correct.
-   [ ] LinkedIn link is correct.
-   [ ] GitHub link is correct.
-   [ ] Instagram link is correct.
-   [ ] No dead or placeholder destinations remain.

### Content accuracy

-   [ ] Education says currently enrolled / first semester.
-   [ ] Roshni PK role and organization context are accurate.
-   [ ] No professional game-development employment is claimed.
-   [ ] Skills match the confirmed list.
-   [ ] Basic skill levels are labelled.
-   [ ] Cybersecurity is presented as an interest/future direction.
-   [ ] No unconfirmed awards, metrics, or certifications appear.
-   [ ] No extra main sections have been added.

------------------------------------------------------------------------

## 22. Cross-Browser and Device Testing

Test the site in current versions of major browsers where practical:

-   Chrome.
-   Edge.
-   Firefox.
-   Safari (if available).

Check:

-   Font rendering.
-   Sticky/fixed navigation.
-   Smooth anchor navigation.
-   ScrollTrigger behavior.
-   WebGL fallback.
-   Audio restrictions.
-   Mobile menu.
-   External links.
-   Reduced-motion behavior.
-   Image loading and aspect ratios.

Do not assume a feature works because it works in one browser.

------------------------------------------------------------------------

## 23. Production Build and Vercel Deployment

The final target is a reliable production website. Vercel is the
expected deployment platform based on the owner's existing workflow, but
deployment should only be performed after the owner has provided or
connected the required account/repository access.

### Pre-deployment tasks

1.  Run the production build.
2.  Resolve build errors and warnings that affect reliability.
3.  Check all asset paths and route behavior.
4.  Verify that all supplied project links work.
5.  Confirm that no local-only paths or development URLs remain.
6.  Confirm that secrets or private configuration are not committed.
7.  Check the production build locally if possible.

### Vercel configuration

For a standard Vite project, confirm the appropriate project settings:

-   Build command: `npm run build`
-   Output directory: `dist`
-   Install command: use the package manager and lockfile already
    present in the project.

If client-side routing is introduced, configure Vercel rewrites
appropriately. Do not add routing configuration that the project does
not need.

### Deployment tasks

1.  Connect the correct project/repository to Vercel, with owner
    authorization.
2.  Set the build configuration.
3.  Deploy a preview.
4.  Test the preview on desktop and mobile.
5.  Fix issues found in the preview.
6.  Deploy production only after approval.
7.  Verify the final public URL and all critical interactions.

### Acceptance criteria

-   [ ] Production build succeeds.
-   [ ] Vercel preview loads correctly.
-   [ ] Production deployment is verified after authorization.
-   [ ] No development-only assets or URLs remain.
-   [ ] All main sections, project links, and contact links work on the
    deployed site.

------------------------------------------------------------------------

## 24. Final Review and Handover

Before calling the project complete:

1.  Compare the finished site against `idea.md`.
2.  Review every section for factual accuracy.
3.  Confirm that exactly seven main sections exist.
4.  Review the logo and typography at desktop and mobile sizes.
5.  Confirm supplied personal photographs and project screenshots are
    used correctly.
6.  Test all interactions and external destinations.
7.  Review reduced-motion and keyboard behavior.
8.  Test performance and 3D fallback.
9.  Verify the production build and deployment status.
10. Report any remaining limitations honestly.

### Final handover should include

-   The working project source.
-   A short summary of implemented features.
-   The exact commands to install dependencies and run locally.
-   The production build result.
-   The deployed URL, if deployment was completed and verified.
-   Any known limitations or owner-supplied details still needed.

Do not create a README unless the owner explicitly requests one. The
requested documentation remains `idea.md` and `planning.md`.

------------------------------------------------------------------------

## 25. Suggested Phase Order at a Glance

  -----------------------------------------------------------------------
  Phase                   Work                    Completion gate
  ----------------------- ----------------------- -----------------------
  1                       Inspect project and set App runs and builds
                          up React + Vite         

  2                       Collect and verify      Asset inventory is
                          supplied assets and     accurate
                          fonts                   

  3                       Create ZARVETH brand    Visual foundation
                          and design system       approved

  4                       Build the seven-section All sections exist in
                          page shell              order

  5                       Implement responsive    All links and active
                          navigation              states work

  6                       Build loading reveal    Entry flow works and
                          and entry screen        does not block

  7                       Implement Home/Hero     Identity and tagline
                                                  are correct

  8                       Implement About Me      Copy and supplied photo
                                                  are correct

  9                       Implement Experience    Role and organization
                                                  details are accurate

  10                      Implement Skills        Only confirmed skills
                                                  appear

  11                      Implement Projects      Screenshots and
                                                  supplied links are
                                                  correct

  12                      Implement Interests     Only confirmed
                                                  interests appear

  13                      Implement Contact and   Email and social links
                          footer                  work

  14                      Add custom cursor       Pointer/touch behavior
                                                  is correct

  15                      Add background and 3D   Effects are restrained
                          effects                 and performant

  16                      Add GSAP/ScrollTrigger  Scroll remains natural
                          motion                  and stable

  17                      Add optional sound      Sound toggle and
                          effects                 restrictions work

  18                      Responsive refinement   Desktop/tablet/mobile
                                                  pass

  19                      Accessibility and       Keyboard and
                          reduced-motion pass     reduced-motion pass

  20                      Performance             No major avoidable
                          optimization            bottlenecks

  21                      Functional/content QA   All checks pass

  22                      Cross-browser testing   Major browser behavior
                                                  verified

  23                      Production build and    Preview/production
                          Vercel deployment       verified

  24                      Final review and        Owner receives working
                          handover                project and status
  -----------------------------------------------------------------------

------------------------------------------------------------------------

## Final Instruction

Build ZARVETH as a **premium, cinematic, modern developer portfolio with
a subtle gaming identity**. Prioritize the owner's real identity, real
photographs, real game screenshots, accurate project descriptions, and
working links. The result should be visually ambitious but clear,
functional, responsive, accessible, and performant.

Use `idea.md` for what the website should be. Use this `planning.md` for
the order and quality gates by which it should be built. Do not expand
the scope beyond what the owner approved.
