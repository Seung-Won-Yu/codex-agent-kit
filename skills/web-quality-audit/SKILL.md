---
name: web-quality-audit
description: 'Audit an existing website for performance, Core Web Vitals, accessibility, SEO, and browser best practices. Use for a site-quality or Lighthouse-style audit.'
license: MIT
metadata:
  author: web-quality-skills
  version: "1.0"
---

# Web quality audit

Limit the audit to the requested axes. Inspect representative routes and critical states. Keep a review read-only. Record build, device, viewport, network and cache conditions before comparing results.

- Performance: separate field data from lab traces. Inspect LCP resources, long tasks affecting interactions, layout shifts, fonts and initial transfers. Compare like-for-like scenarios and label any unsupported metric. Use web-performance-investigation for detailed trace comparisons when available.
- Accessibility: test keyboard completion, focus restoration, labels, semantics, errors, contrast and reduced motion. Use accessibility for a dedicated audit.
- Search: compare rendered and initial content, titles, heading structure, canonical links, crawl directives, structured data and broken destinations. Do not infer indexing from markup.
- Resilience: check narrow screens, zoom, missing resources, slow responses, retries and content overflow. Respect the authorized test environment.

Prioritize by user impact and evidence. Give the failing path, reproduction, expected behavior and verification step. Distinguish measured regressions from hypotheses. A single Lighthouse score does not establish production performance.
