---
name: mo-seo-content
description: Model- and user-invoked SEO, AEO (Answer Engine Optimization) & GEO (Generative Engine Optimization) strategist skill. Covers search intent & bilingual AR/EN keyword research, pillar-cluster internal linking, answer-first structure, and AI citation Information Gain.
---

# MoBrain Tri-Modal SEO, AEO & GEO Content Architecture (`mo-seo-content`)

Search discovery in 2026 operates as one unified three-layer system: **SEO** builds indexability and topical relevance, **AEO** earns direct-answer placements in AI Overviews and snippets, and **GEO** earns citations inside generative AI engines.

Read [seo-aeo-geo-playbook.md](./references/seo-aeo-geo-playbook.md) before designing content architectures, landing page outlines, or programmatic SEO hubs.

## Core Execution Workflow

1. **Map Intent & Bilingual AR/EN Keywords**:
   - Group target queries into one primary intent per URL (`Informational`, `Commercial`, `Transactional`, `Navigational`) to prevent keyword cannibalization.
   - For Arabic markets, research **native Gulf, Egyptian, and MSA phrasing separately**—never run 1:1 literal English-to-Arabic keyword translation (`"best crm"` is searched differently across Cairo, Riyadh, and English B2B buyers).
2. **Design Pillar-Cluster & Internal Link Graph**:
   - Pair high-authority **Pillar Hubs** (commercial/comprehensive guides) with focused **Cluster Spokes** (narrow long-tail questions/comparisons) linked bidirectionally using descriptive, varied anchor text.
   - For Programmatic SEO collections, enforce strict **unique value thresholds** (distinct proprietary data, specs, FAQs, and contextual insights per URL—ban doorway/thin near-duplicate pages).
3. **Structure Pages for AEO (Answer-First Scannability)**:
   - Write real Markdown/HTML question-framed headings (`### ...؟` / `### ...?`) immediately followed by a direct, self-contained **40–60 word plain paragraph** (zero intermediate wrappers breaking heading-to-answer extraction) before unpacking nuance.
   - Include clean semantic HTML comparison `<table>` matrices, ordered process steps, and visible `FAQPage` blocks matching JSON-LD verbatim.
4. **Enforce Content Single-Source-of-Truth & GEO Signals (`Information Gain` & `E-E-A-T`)**:
   - Keep Hero/Nav featured slugs, areas, coordinates, and project counts (`6 Works` vs `9 Works`) sourced from one canonical data module (`no 404 chapter slugs, no placeholder .example domains, no untranslated EN tokens in AR UI`).
   - Add **Information Gain**: original metrics, measurable standards (`SBC 601/602`, `ISO 3382`, `ZATCA TLV`), tradeoffs, and primary-source citations with named `Person` authors and visible `dateModified` matching schema.
5. **Hand Off Cleanly**: Pair technical execution with `mo-seo-tech` (canonicals, `hreflang`, `sitemap.ts`, JSON-LD) and conversion framing with `mo-mkt-copy` / `mo-mkt-cro`.
