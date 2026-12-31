# myKarSahayak initial portal review — 31 December 2026

Baseline: abhijitshaw88/myks_1 main at 998c0a9 (47 commits); homepage in package.json is https://myks.co.in. Public React SPA, separate from myKarBook. This is a source review and local-only feature branch; production deployment and the separate contact API are not verified.

## P1: accuracy and reliability

- Tax calculator: selected year and regime change the displayed slab table but calculateIncomeTax always uses old-regime slabs, old-regime deductions and a fixed salary deduction. Capital gains are added to normal income, regardless of special rates. Model and tests must be redesigned against official year-specific rules; define supported income types, residence/age, rebate, marginal relief, surcharge and rounding; unsupported scenarios must not receive misleading payable amounts. Do not announce current rates until verified.
- Compliance resources: heading says FY 2025-26 but ITR table is for FY 2024-25 / AY 2025-26. Announcement rotates Excel-utility release and generic deadline text. Verify statutory dates and scope against official sources, make update date explicit, and distinguish historical guidance and current deadlines.
- Inquiry form sends personal and contact data to the separate server.myks.co.in/email endpoint. Confirm backend ownership/repository, rate limits, server validation, retention, secure handling and monitoring before modifying the live form. Mock calls in tests; never submit real inquiries for QA.
- Existing project has a starter App.test.js expecting “Learn React” and rendering without router; replace with meaningful app smoke coverage. npm ci installed successfully, with React 19 / react-helmet dependency peer conflict warning and deprecated transitive packages. Audit and upgrade incrementally, not blanket npm audit fix --force.

## P2: usability and growth

- Navigation: desktop service menu was hover-only, and mobile “Services” linked only to ITR. Tax Planning was reachable from footer but absent from header. Local feature change adds click/keyboard activation, Escape handling, outside close, all five service choices in mobile, scrollable drawer and closes after selection. Three targeted regression tests passed.
- Website cross-link: add appropriately placed myKarBook CTA linking to invoices.myks.co.in, distinguish accounting product from tax consultancy; review wording and brand consistency with owner.
- SEO: canonical metadata currently present on Home, ITR and GST only; expand unique page metadata, absolute social preview assets and accurate sitemap lastmod (currently 2024-12-19 for all routes).
- Performance: baseline first; inspect measured bundle sizes, source imports, images and lazy loading. Avoid bulk requests to the live site. Migrate away from Create React App / deprecated dependency stack only after baseline and isolated compatibility checks.
- Trust: verify advertised filing/client counts, credentials, service pricing and testimonials with business owner before changing claims. Add approved privacy/terms/refund language appropriate to this separate tax services business.

## Release constraints

One local improvement at a time, targeted tests and local browser checks. Never push to main. No production or backend writes, no customer data or live inquiry submission. Push only a named feature branch when explicitly authorized.

## Verified local baseline
- Production build succeeded (171.1 kB main JS gzip, 7.52 kB main CSS gzip). Existing TaxCalculator hook dependency warning remains; browser data is stale.
- Header targeted tests: 3/3 passed. In the actual local production build, desktop Services → Tax Planning and mobile 390px Services → GST both navigated correctly and closed the menu. Home page HTTP 200; preview bound to loopback only, no live calls or inquiry submission.

## Owner-directed branding pass
- Full brand myKarSahayak in visible copy, page titles, footer, structured data, application manifest and icon metadata; preserved myks.co.in domain, existing email, landline and WhatsApp Channel URL. Direct WhatsApp changed to +91 79807 19723 in floating action, contact and footer. No test message sent.
- Used original supplied myks new logo.png and myKarBook - HD Profile Logo.png with resized web assets; app icons 192x192, 512x512 checked. Product reference section and footer link open https://invoices.myks.co.in/.
- Install App uses native beforeinstallprompt if browser offers it, and shows manual installation steps on other browsers. No offline-data caching, separate native app or store listing. Actual OS install not performed; event flow mocked and embedded-browser fallback tested.
- 8/8 unit tests passed; local production build succeeded (172.51 kB main JS gzip, 8.07 kB CSS). Existing TaxCalculator warning remains. At 1440px and 390px header fit, both logos loaded, all three WhatsApp direct links matched the new number, and local home product link verified. Source search and built metadata: no old display name or WhatsApp number; domain/email unchanged.
- Remaining: tax calculator and official date audit, approved legal/policy pages, contact API reliability, verified reviews and service pricing, accessible mobile layout, route-specific SEO, cross-brand social promotion. No live changes.

## Premium service navigation and private route alias
- Seven service links now use grouped color-coded icons, concise descriptions, active styling and a consultation CTA. Mobile uses the same service data and scrollable disclosure. Desktop keyboard Escape and outside close retained.
- The direct /admin and /admin/ addresses redirect to /admin/content; no public admin link added and no authentication or content state changed.
- 54 frontend tests passed, optimized local build succeeded. Isolated browser: 1280px desktop menu and MCA link, 390px mobile menu and GST link, and guarded /admin redirect all passed. No production changes or push.
