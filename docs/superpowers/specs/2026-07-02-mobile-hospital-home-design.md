# Mobile Hospital Home Design

## Goal

Build a static, phone-portrait HTML homepage that closely mimics the supplied WeChat mini-program screenshot for "复旦大学附属中山医院".

## Scope

- Create a local offline homepage at `index.html`.
- Make the "报告查询" function tile clickable and point to `reports.html`.
- Keep other homepage actions visually present but non-navigating for now.
- Add only a minimal `reports.html` placeholder because the real second-level template will be supplied later.
- Avoid network dependencies so the folder can be copied to a phone and opened locally.

## Design

The page uses a fixed-width mobile app shell capped near common phone viewport widths. The layout reproduces the screenshot sections: status bar, mini-program title bar, blue hospital hero, quick actions, identity card, announcement strip, internet hospital banner, tabbed service panel, function grid, and bottom tab bar.

The implementation uses plain HTML, CSS, and a small JavaScript click hint for inactive controls. Icons are inline SVG so the project remains portable and offline. The report tile is a normal local link to `reports.html`.

## Verification

Use a static verification script to confirm key files, mobile viewport settings, local report navigation, and absence of remote URLs. Also render locally in a browser-sized viewport to inspect the phone layout.
