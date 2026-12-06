---
name: mo-mkt-cro
description: Model- and user-invoked Conversion Rate Optimization (CRO), Funnel & Analytics skill. Audits page/form/signup/pricing friction, designs GA4 conversion event & UTM schemas, diagnoses AARRR bottlenecks, and prioritizes A/B experiments.
---

# MoBrain Conversion Rate Optimization & Growth Analytics (`mo-mkt-cro`)

Traffic without conversion leaks margin. Every primary landing flow, lead form, pricing grid, and signup path should eliminate avoidable uncertainty while tracking clean attribution without slowing performance (`LCP < 1.5s`).

Read [cro-funnels-and-analytics.md](./references/cro-funnels-and-analytics.md) when auditing conversion flows, setting up GA4/Pixel tracking plans, or planning experiments.

## Core CRO & Measurement Discipline

1. **5-Layer Conversion Friction Audit**:
   - **Value & Relevance Match**: Does landing copy match ad/search/link promise above the fold?
   - **CTA Hierarchy & Clarity**: One unmistakable primary action per screen; next step states what happens *after* clicking (`"Response within 1 business day"`).
   - **Form & Checkout Minimalism**: Strip non-essential fields (`Name + Work Email/WhatsApp + Project Type` converts far better than 10 mandatory boxes); support autofill, inline validation, and clear RTL error cues.
   - **Trust & Risk Reversal Near Decision Points**: Place social proof, turnaround SLAs, privacy assurance, or guarantees directly adjacent to buttons/pricing—not buried only in the footer.
   - **Mobile Ergonomics (`390px`)**: Ensure primary CTA stays visible cleanly with sticky/reachable thumb zones and zero cramped form inputs (`font-size >= 16px` preventing iOS auto-zoom).
2. **Clean Event & UTM Taxonomy**:
   - Standardize snake_case GA4 events (`lead_form_submit`, `consult_cta_click`, `pricing_tier_select`, `locale_switch`) on `(site)/` ONLY—never fire marketing events on `/admin`.
   - Enforce `utm_source`, `utm_medium`, `utm_campaign`, `utm_content` conventions and forward attribution fields cleanly into lead capture payloads (`without` breaking caching or leaking PII in analytics URLs).
3. **Prioritized Experimentation**:
   - Present every CRO recommendation as a falsifiable experiment card (`Hypothesis -> Variant -> Primary Metric -> Guardrail Metric -> Effort/Impact Score`), matching executive *What to do next* clarity.
