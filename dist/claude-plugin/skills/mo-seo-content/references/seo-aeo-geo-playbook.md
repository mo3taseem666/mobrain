# Tri-Modal SEO, AEO & GEO Playbook (`2026`)

## 1. Search Intent & Bilingual (AR/EN) Keyword Engineering

| Intent Stage | Page Type | URL / Structure Pattern | Conversion Goal |
| :--- | :--- | :--- | :--- |
| **Transactional** | Core Service / Product / Pricing | `/services/<slug>`, `/pricing` | Lead form, demo booking, checkout |
| **Commercial Investigation** | Comparisons / Alternatives / Case Studies | `/compare/<a-vs-b>`, `/work/<slug>` | Consideration -> demo / inquiry |
| **Informational (Topical)** | Pillar Guides, Glossaries, Playbooks | `/journal/<pillar-slug>` | Newsletter, lead magnet, internal authority flow |

### Arabic vs. English Keyword Rules
- **Never translate keywords literally**: Validate how Arabic users actually search (`شركة تشطيب داخلي الرياض` vs `تصميم فلل مودرن` vs Arabic + Latin brand/tool hybrid like `سيو متاجر سلة` / `برمجة مواقع Next.js`).
- **Scope regional variants**: Align MSA terminology for broad GCC/MENA B2B authority while honoring local Saudi/Egyptian service terms cleanly inside sub-headings, FAQs, and schema `areaServed`.
- **Prevent AR↔EN split dilution**: Connect translated equivalents strictly via `<link rel="alternate" hreflang="ar" />`, `hreflang="en"`, and `x-default` (`mo-seo-tech`) rather than mixing unlinked duplicate slugs.

---

## 2. Pillar-Cluster Architecture & Internal Linking

1. **Hub-and-Spoke Topology**:
   - Every Pillar page (`2,000+` word depth or comprehensive multi-section guide) links down to `4–10` Cluster pages.
   - Every Cluster page links back up to its parent Pillar in the first `2` sections + sideways to `1–2` sibling clusters.
2. **Anchor Text & Orphan Prevention**:
   - Use natural descriptive noun/action anchors (`"Next.js App Router caching benchmarks"`), never generic `"click here"` / `"اقرأ المزيد"` alone.
   - Confirm every indexable route sits `<= 3` clicks from `/` and appears in `sitemap.ts` (`indexable`, `status 200`, self-canonical).
3. **Programmatic SEO Quality Gate (Anti-Doorway)**:
   - Only launch programmatic templates (`/locations/[city]`, `/templates/[industry]`, `/integrations/[tool]`) when each generated page supplies `>= 40%` genuinely distinct data (local constraints, case metrics, bespoke FAQs, compatibility notes)—never swap only city/industry nouns across identical paragraphs.

---

## 3. AEO (Answer Engine Optimization) Formatting Rules

Search engines and voice/AI Overviews extract clean self-contained blocks. Format deep sections using:
- **Question-Led Headings (`H2`/`H3`)**: Match high-intent natural questions (`"How much does custom villa architecture cost in Riyadh?"` / `"كم تستغرق مدة تصميم وتنفيذ المواقع المخصصة؟"`).
- **40–60 Word Direct Answer Lead**: Put a clear, direct, neutral answer in the very first paragraph below the heading (`no fluff intro`), followed by concrete breakdown/bullets.
- **Comparison Matrices**: Use semantic `<table>` (`<thead>`, `<th scope="col">`, `<tbody>`) for vs-comparisons, timelines, pricing tiers, and feature specs.
- **FAQParity**: Only mark up Q&As with `FAQPage` JSON-LD when those exact questions and answers are visibly rendered on the page.

---

## 4. GEO (Generative Engine Optimization) & Information Gain

LLMs (`ChatGPT`, `Perplexity`, `Claude`, `Google AI Overviews`) preferentially cite sources demonstrating high **Information Gain** and verifiable trust:
1. **Proprietary Proof & Quantitative Specificity**: Replace vague claims (*"fast load times"*) with named benchmarks (*"under 1.5s LCP and < 0.05 CLS on 1440px & 390px viewports"*), original checklists, decision tables, or real project metrics.
2. **Entity Clarity**: Name exact tools, architectural standards, geographic cities, certifications, and methodologies consistently across copy and JSON-LD `sameAs` / `about` / `mentions`.
3. **E-E-A-T & Freshness Hygiene**:
   - Attribute articles to named authors/team roles (`Person` + `Organization` JSON-LD) with real credentials, not anonymous `"Admin"`.
   - Update visible `"Last updated"` / `"آخر تحديث"` ONLY when substantive content changes, matching schema `dateModified`.
4. **LLM Readability Check**: Keep critical content in RSC server HTML (`mo-seo-tech`) and pair structured `llms.txt` or clean documentation endpoints only when requested by the product owner (never fabricate unverified claims inside meta or schema).
