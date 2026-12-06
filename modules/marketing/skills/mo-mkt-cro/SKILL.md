---
name: mo-mkt-cro
description: Model- and user-invoked Conversion Rate Optimization (CRO), Funnel & Analytics skill. Audits page/form/signup/pricing friction, designs GA4 conversion event & UTM schemas, diagnoses AARRR bottlenecks, and prioritizes A/B experiments.
---

# MoBrain Conversion Rate Optimization & Growth Analytics (`mo-mkt-cro`)

Traffic without conversion leaks margin. Every primary landing flow, lead form, pricing grid, and signup path should eliminate avoidable uncertainty while tracking clean attribution without slowing performance (`LCP < 1.5s`).

Read [cro-funnels-and-analytics.md](./references/cro-funnels-and-analytics.md) when auditing conversion flows, setting up GA4/Pixel tracking plans, or planning experiments.

## Core CRO & Measurement Discipline

1. **Pre-Experiment Funnel Integrity Gate + 5-Layer Conversion Friction Audit**:
   - **Fix Funnel Blockers First**: Verify zero Hero/featured CTA links resolve to `404`s, zero `.example` placeholder emails/domains ship, primary commercial CTAs are never visually demoted below secondary links, and featured counts match actual catalog totals.
   - **Value & Relevance Match**: Does landing copy match ad/search/link promise above the fold?
   - **CTA Hierarchy & Clarity**: One unmistakable primary action per screen; next step states what happens *after* clicking (`"Response within 1 business day"`).
   - **Form & Checkout Minimalism**: Strip non-essential fields (`Name + Work Email/WhatsApp + Project Type`, optional notes/dimensions) (`<= 4` mandatory inputs); support autofill, inline `aria-describedby` validation, and clear RTL error cues.
   - **Trust & Risk Reversal Near Decision Points**: Place social proof, fee transparency, turnaround SLAs, and clickable `tel:` / WhatsApp paths adjacent to buttons/pricing—never buried in collapsed FAQs or `/about` only.
   - **Mobile Ergonomics (`390px`)**: Keep sticky/visible CTA thumb zones (`min-h-[44px]`) and enforce **`font-size >= 16px` (`text-base`)** on every input/select so mobile iOS Safari never auto-zooms.
2. **Canonical `snake_case` Event & UTM Taxonomy**:
   - Standardize canonical GA4 conversion events (`cta_primary_click`, `lead_form_start`, `lead_form_submit`, `pricing_tier_select`, `locale_switch`) on `(site)/` ONLY (`R23`)—never mount trackers inside `/admin` or pass PII (`email`, `phone`, `name`, `address`) into analytics payloads.
   - Enforce `utm_source`, `utm_medium`, `utm_campaign`, `utm_content` conventions and forward attribution fields cleanly into lead capture payloads (`without` breaking caching).
3. **Prioritized Experimentation**:
   - Present every CRO recommendation as a falsifiable experiment card (`Hypothesis -> Variant -> Primary Metric -> Guardrail Metric -> Effort/Impact Score`), matching executive *What to do next* clarity.
