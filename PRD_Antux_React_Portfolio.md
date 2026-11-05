# PRODUCT REQUIREMENTS DOCUMENT (PRD)
## Antux React Portfolio Website Reconstruction

| Document detail | Value |
|---|---|
| Project | Antux React Portfolio Website Reconstruction |
| Document version | 1.0 |
| Status | Draft — pending reference audit |
| Primary reference | https://antux-react.vercel.app/ |
| Development environment | Google Antigravity |
| Frontend | React |
| Deployment | Vercel |

---

## 1. Project Overview

### 1.1 Background

This project aims to reconstruct the Antux React portfolio website using the publicly accessible demo as the primary visual and functional reference. The original source code is not available, so the implementation will be developed independently by inspecting the reference website and reproducing its observable pages, layouts, components, interactions, and responsive behavior.

The initial version will use placeholder content. The website owner will replace text, images, project information, and other personal details after the reconstruction is complete.

### 1.2 Product Vision

Deliver a React-based portfolio website that reproduces the Antux reference as faithfully as reasonably possible, while maintaining clean, understandable, and maintainable source code.

### 1.3 Objectives

1. Reconstruct all pages, menus, sections, components, and observable features present in the Antux reference.
2. Preserve the reference design, layout, typography, colors, spacing, interactions, animations, and responsive behavior.
3. Avoid removing, simplifying, renaming, or redesigning any original menu or feature.
4. Use placeholder content during the initial implementation so the owner can personalize it later.
5. Produce a maintainable React codebase that can be deployed to Vercel.
6. Validate the result against the reference on desktop and mobile-sized viewports.

### 1.4 Core Principle

**Full Design and Feature Preservation.**

The reference website is the specification for appearance and behavior. Do not introduce unrequested redesigns or omit any observable feature. When an element cannot be inspected or its behavior is unclear, document the uncertainty and request clarification rather than guessing.

---

## 2. Scope

### 2.1 In Scope

The reconstruction includes every observable part of the reference website, including but not limited to:

- Global page layout and structure.
- Header, navigation, menus, and submenus.
- Every page, route, and content section.
- Typography, font sizes, weights, and line heights.
- Color palette, backgrounds, borders, shadows, and gradients.
- Spacing, alignment, sizing, and visual hierarchy.
- Buttons, links, cards, icons, and other UI components.
- Hover, focus, active, selected, and disabled states where present.
- Dropdowns, tabs, sliders, carousels, modals, popups, and forms where present.
- Page transitions, scroll effects, and other animations where present.
- Theme switching and other display controls where present.
- Responsive behavior across desktop, tablet, and mobile.
- Functional navigation and working interactive elements.

The exact page and feature inventory must be established during Phase 1 (Reference Audit). This PRD intentionally does not invent page names or features that have not yet been verified.

### 2.2 Out of Scope for the Initial Release

Unless the reference itself requires them, the following are not part of the initial implementation:

- Laravel backend.
- Custom backend API.
- Admin dashboard or CMS.
- User authentication.
- Database integration.
- New features not present in the reference.
- New pages or menus invented for the owner.
- Personalization of the placeholder content by the development agent.

### 2.3 Content Policy

- Use neutral placeholder content where the reference contains personal or sample content.
- Preserve the content structure, approximate text length, and visual density where practical, so the layout remains faithful.
- Do not replace the reference design with a new design based on placeholder content.
- Keep editable content separate from presentation components where practical.
- Do not make personal content changes unless explicitly requested by the owner.

---

## 3. Reference and Design Requirements

### 3.1 Primary Reference

https://antux-react.vercel.app/

This is the primary source of truth for the website's visual appearance and observable interactions.

### 3.2 Fidelity Requirements

| Area | Requirement |
|---|---|
| Overall layout | Reproduce the reference structure and proportions |
| Header and navigation | Preserve all observed items and behavior |
| Pages and sections | Reconstruct every observed page and section |
| Typography | Match font family, hierarchy, size, weight, and line spacing as closely as possible |
| Colors | Match backgrounds, text, accents, borders, and states |
| Spacing | Match margins, padding, gaps, and alignment |
| Components | Reproduce all observed component types and variants |
| Icons and imagery | Use appropriate assets with lawful usage rights; preserve placement and proportions |
| Interactions | Reproduce all observable interactive behavior |
| Animation | Reproduce observed motion and transitions where technically feasible |
| Responsive behavior | Match the reference's behavior at corresponding viewport sizes |

### 3.3 Visual Comparison

During implementation, compare local pages with the reference using equivalent viewport dimensions. Review:

- Page width and content alignment.
- Header and navigation placement.
- Section order and dimensions.
- Typography and text wrapping.
- Image sizes, cropping, and positioning.
- Component spacing and visual states.
- Mobile navigation and responsive rearrangement.

Do not consider a page complete based only on a general resemblance. Compare the important visual details.

### 3.4 Assets and Licensing

The original source code and asset rights are not assumed to be available. Do not copy or reuse proprietary assets unless their use is permitted. Use owner-provided assets, appropriately licensed assets, or original replacements while preserving the reference layout and visual role.

---

## 4. Functional Requirements

### 4.1 Reference Audit Requirement

Before implementation, inspect the reference website and create a complete inventory containing:

1. Every accessible page and route.
2. Every visible navigation item and submenu.
3. Every page section in order.
4. Every interactive component.
5. The expected result of each interaction.
6. Desktop and mobile behavior.
7. Any loading, empty, error, or alternate states that can be observed.

Record the findings in a reference inventory (for example, `REFERENCE_AUDIT.md`). Include screenshots or notes where useful.

### 4.2 Navigation

- All observed navigation items must be present.
- Each item must lead to the same destination or behavior as the reference.
- Submenus and dropdowns must work as observed.
- Active and selected states must be reproduced.
- Mobile navigation must reproduce the reference behavior.
- Browser back and forward navigation must work correctly for routed pages.

### 4.3 Pages and Sections

- Implement every page and section discovered in the reference audit.
- Preserve the order and hierarchy of sections.
- Do not merge, remove, rename, or rearrange pages or sections without explicit approval.
- Reproduce page-specific components and states.

### 4.4 Interactive Components

Every observed interactive element must work, including applicable items such as:

- Buttons and links.
- Dropdowns and menus.
- Tabs and accordions.
- Sliders and carousels.
- Modals and popups.
- Forms and validation.
- Theme controls.
- Pagination or filtering controls.

The list above is illustrative, not a claim that every item exists in Antux. The reference audit determines which components are required.

### 4.5 Forms and External Actions

- Reproduce form fields, labels, validation, and feedback states visible in the reference.
- Do not falsely indicate that a message was sent if no working submission service exists.
- If a backend or external integration is required but outside the initial scope, document the limitation and provide a clearly defined integration point.
- External links must point to valid destinations when those destinations can be verified.

### 4.6 Animation and Motion

- Reproduce observed hover effects, transitions, scroll-triggered animations, and page transitions.
- Match timing and movement as closely as practical.
- Ensure motion does not prevent access to content or controls.
- Respect reduced-motion preferences where feasible without changing the default reference experience.

---

## 5. Responsive Requirements

The site must be tested at representative viewport sizes:

- Desktop: approximately 1440 px wide.
- Laptop: approximately 1280 px wide.
- Tablet: approximately 768 px wide.
- Mobile: approximately 390 px wide.

These are test viewports, not fixed layout widths.

Requirements:

- No unintended horizontal overflow.
- Text and images remain readable.
- Navigation remains usable.
- Interactive controls remain accessible.
- Section order and layout changes follow the reference.
- Components do not overlap or become clipped unexpectedly.

---

## 6. Technical Requirements

### 6.1 Development Environment

- Google Antigravity is the primary development environment and AI coding assistant.
- Git is used for version control.
- GitHub is used to store the project repository.
- Vercel is used for deployment.

### 6.2 Frontend Stack

Use React as the application framework.

The exact supporting stack must be confirmed after inspecting the reference and project needs. A suitable initial setup may include:

- React.
- Vite.
- TypeScript or JavaScript (choose one consistently).
- CSS, CSS Modules, or a styling framework that best supports faithful reproduction.
- A routing library if multiple routes are present.
- Only the animation, icon, carousel, or UI libraries actually needed.

Do not add dependencies without a clear purpose. Do not assume that the original Antux implementation uses a particular library unless verified.

### 6.3 Architecture and Code Quality

- Build the UI using reusable React components.
- Separate page-level components from shared components.
- Keep content/data separate from presentation where practical.
- Use clear and consistent naming.
- Avoid unnecessary duplication.
- Keep components focused and maintainable.
- Keep configuration and secrets out of committed source code.
- Ensure the project can be installed, run, built, and deployed using documented commands.

### 6.4 Backend and Data

No Laravel backend or database is required for the initial release unless the reference audit establishes a feature that cannot reasonably be reproduced on the frontend alone.

If a feature requires a backend service, document the requirement and propose the smallest appropriate integration. Do not silently replace the feature with a nonfunctional visual element.

### 6.5 Deployment

- Store source code in GitHub.
- Connect the repository to Vercel.
- Configure build settings and environment variables if required.
- Verify the production deployment after publishing.
- Confirm that all routes work when opened directly, not only through in-app navigation.

---

## 7. Non-Functional Requirements

### 7.1 Performance

- Optimize image sizes and formats.
- Avoid unnecessary dependencies and oversized assets.
- Minimize avoidable layout shifts.
- Ensure animations remain smooth on typical devices.
- Use lazy loading for suitable below-the-fold media where appropriate.

### 7.2 Accessibility and Usability

- Use semantic HTML elements.
- Provide accessible names for controls.
- Ensure keyboard navigation for interactive elements.
- Maintain sufficient text contrast.
- Provide visible focus states.
- Use meaningful alternative text for informative images.

Accessibility improvements must not unnecessarily change the reference design.

### 7.3 Browser Compatibility

Test the application in current versions of:

- Google Chrome.
- Microsoft Edge.
- Mozilla Firefox.
- Safari, where available.

### 7.4 Maintainability

- Maintain a clear folder structure.
- Keep components reusable.
- Keep content easy to update.
- Avoid hardcoding repeated content into complex JSX.
- Document setup, run, build, and deployment steps.

---

## 8. Acceptance Criteria

The reconstruction is ready for initial release when:

1. The reference audit has documented all accessible pages, menus, sections, and observable features.
2. Every inventoried page and section has been implemented.
3. No original menu or feature identified in the audit has been intentionally removed.
4. The visual structure closely matches the reference at equivalent viewport sizes.
5. All observed navigation and interactive elements work as expected.
6. Responsive behavior has been checked on desktop, tablet, and mobile.
7. Forms and external actions either work or have their limitations clearly documented.
8. No critical browser console errors remain.
9. The production build completes successfully.
10. The deployed Vercel website can be accessed and its routes work directly.
11. Placeholder content can be updated without redesigning the main components.

A feature must not be marked complete solely because its visual representation exists; its behavior must also be tested when applicable.

---

## 9. Development Phases

### Phase 1 — Reference Audit

- Inspect the full reference website.
- Visit every accessible page and route.
- Record all navigation items and submenus.
- Record section order and components.
- Test all observable interactions.
- Inspect desktop and mobile layouts.
- Capture screenshots and create `REFERENCE_AUDIT.md`.
- Identify unknown or inaccessible states.

**Deliverable:** Complete reference inventory and visual notes.

### Phase 2 — Project Setup

- Create the React project.
- Configure the selected language and build tool.
- Install only required dependencies.
- Set up routing if needed.
- Establish global styles, fonts, and assets.
- Create the initial folder structure.

**Deliverable:** A working project foundation.

### Phase 3 — UI Reconstruction

- Implement global layout and navigation.
- Implement every page and section from the audit.
- Build shared and page-specific components.
- Recreate visual states and responsive layouts.
- Add the required animations and interactions.

**Deliverable:** Complete local reconstruction.

### Phase 4 — Functional and Visual Testing

- Test all routes and navigation.
- Test every interactive component.
- Compare screenshots with the reference.
- Test representative desktop, tablet, and mobile viewports.
- Fix layout, behavior, and console errors.

**Deliverable:** Tested release candidate.

### Phase 5 — Deployment

- Push the project to GitHub.
- Connect GitHub to Vercel.
- Configure deployment settings.
- Deploy the website.
- Test the production URL and direct route access.

**Deliverable:** Publicly accessible portfolio website.

### Phase 6 — Content Personalization (Later)

This phase is intentionally postponed until the reconstruction is complete.

The owner may replace placeholder content, images, personal details, projects, and contact information without changing the reference design or removing features.

**Deliverable:** Personalized portfolio content.

---

## 10. Project Constraints and Assumptions

1. The original Antux source code is not available.
2. The implementation must be independently reconstructed from the public reference.
3. Some behavior may not be observable without access to the original source or backend.
4. Proprietary assets must not be reused without appropriate permission.
5. The exact inventory of pages and features is pending the reference audit.
6. The project uses React and Vercel for the initial release.
7. Laravel, a database, and an admin dashboard are not included unless later requirements justify them.
8. The owner will personalize placeholder content after the reconstruction phase.

---

## 11. Change Control

Any proposed change that removes, renames, simplifies, or substantially alters an observed Antux page, menu, feature, interaction, or design element must be documented and approved by the owner before implementation.

When a technical limitation prevents an exact reproduction:

1. Describe the limitation.
2. Identify the affected page or feature.
3. Propose the closest faithful alternative.
4. Wait for approval if the alternative changes expected behavior or appearance.

Do not silently omit the affected feature.

---

## 12. Final Product Definition

The final product is a React-based website that reconstructs the Antux React portfolio reference while preserving all inventoried pages, menus, sections, components, interactions, animations, and responsive behavior.

The first release uses placeholder content. The owner will replace the content independently after the reconstruction is complete.

**Primary reference:** https://antux-react.vercel.app/  
**Development environment:** Google Antigravity  
**Frontend:** React  
**Repository:** GitHub  
**Deployment:** Vercel

**Project rule: Reproduce the reference. Do not redesign it. Do not remove its menus or features.**
