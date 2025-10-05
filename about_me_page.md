# PRD — Add "About Me" Page (Option A — Two-Column Layout)

---

## 1) Overview / Purpose

This document specifies requirements for adding an **About Me** page to an existing website using **Option A — Two-Column Layout**. The page will introduce the site owner with a placeholder profile image and a short blurb, presented in a clean, professional, desktop-only format. The design will integrate seamlessly with the existing site header and footer.

---

## 2) Walkthrough — Intent, Functional & Non-Functional Requirements

The goal is a **desktop-only**, minimal About page that aligns with the existing visual style of the website. The layout will feature the profile image on the left and text content on the right, emphasizing simplicity and professionalism.

### Functional Requirements

* **FR-1:** Page accessible via `/about` route and linked from the main navigation.
* **FR-2:** Display a 240×240px placeholder profile image on the left.
* **FR-3:** Display name, optional role, and a short blurb (1–3 sentences) on the right.
* **FR-4:** Include optional social links below the blurb.
* **FR-5:** Use the existing site header and footer templates.
* **FR-6:** Provide appropriate `alt` text for the image.

### Non-Functional Requirements

* Desktop-only layout (minimum width: 1024px)
* Minimal load impact (lightweight image assets)
* Semantic HTML structure (`<h1>`, `<h2>`, `<p>`, `<img>`)
* Accessible design (keyboard focusable links, proper alt text)
* Minimum text size: 16px
* High text contrast for readability (WCAG AA)
* Consistent styling with existing site theme
* Responsiveness: Page resizes gracefully and correctly

---

## 4) Wireframe — Option A (Two-Column Layout)

```
+-------------------------------------------------------------+
| [ Site Header — existing nav ]                               |
+-------------------------------------------------------------+
|                       ABOUT (H1)                            |
|                                                             |
|  +----------------+  +-----------------------------------+   |
|  |                |  | Name (H2)                         |   |
|  |  PROFILE       |  | Role / Tagline (optional)         |   |
|  |  PLACEHOLDER   |  |                                   |   |
|  |  (240 x 240)   |  | Short blurb: 1–3 sentences        |   |
|  |                |  |                                   |   |
|  |                |  | [ Optional social links / icons ] |   |
|  +----------------+  +-----------------------------------+   |
|                                                             |
| [ Footer — existing ]                                        |
+-------------------------------------------------------------+
```

**Notes:**

* The profile image is on the left, with text content aligned to the right.
* The design prioritizes clarity and readability.
* Ideal for professional or personal portfolio websites.

---

### End of PRD
