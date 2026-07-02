# Mobile Hospital Home Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a static mobile homepage matching the supplied hospital mini-program screenshot, with "报告查询" linking to a future second-level page.

**Architecture:** Plain static files keep the project copyable to a phone and usable from local storage. `index.html` owns the visual homepage; `reports.html` is a placeholder target; `assets/styles.css` contains the responsive phone portrait styling; `assets/app.js` handles inactive click hints.

**Tech Stack:** HTML5, CSS3, vanilla JavaScript, inline SVG icons, Node.js built-in modules for verification.

---

### Task 1: Static Verification Harness

**Files:**
- Create: `tests/verify-static-site.mjs`

- [ ] **Step 1: Write the failing test**

```javascript
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

const files = ['index.html', 'reports.html', 'assets/styles.css', 'assets/app.js'];
for (const file of files) {
  assert.equal(existsSync(file), true, `${file} should exist`);
}

const index = readFileSync('index.html', 'utf8');
assert.match(index, /name="viewport"/, 'index.html should define a mobile viewport');
assert.match(index, /href="reports\.html"/, 'report tile should link to reports.html');
assert.match(index, /报告查询/, 'homepage should include the report query tile');
assert.doesNotMatch(index, /https?:\/\//, 'homepage should not depend on remote URLs');

const styles = readFileSync('assets/styles.css', 'utf8');
assert.match(styles, /max-width:\s*480px/, 'app shell should be capped for phone portrait browsing');
assert.match(styles, /@media/, 'styles should include responsive adjustments');
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node tests/verify-static-site.mjs`

Expected: FAIL because `index.html`, `reports.html`, and assets do not exist yet.

### Task 2: Homepage Files

**Files:**
- Create: `index.html`
- Create: `reports.html`
- Create: `assets/styles.css`
- Create: `assets/app.js`

- [ ] **Step 1: Implement `index.html`**

Create the screenshot-like homepage structure with a clickable report query tile:

```html
<a class="feature-tile" href="reports.html" aria-label="报告查询">...</a>
```

- [ ] **Step 2: Implement `assets/styles.css`**

Style the phone shell, hero, card, banner, grid, and bottom tab to match the supplied screenshot at mobile portrait widths.

- [ ] **Step 3: Implement `assets/app.js`**

Attach a small toast to inactive controls with `data-toast`.

- [ ] **Step 4: Implement `reports.html`**

Create a minimal placeholder with a back link to `index.html`, ready to replace after the user supplies the template.

- [ ] **Step 5: Run verification**

Run: `node tests/verify-static-site.mjs`

Expected: PASS with no assertion failures.
