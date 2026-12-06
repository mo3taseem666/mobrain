# CRO Diagnostics, Funnels & Analytics Taxonomy

## 1. High-Impact CRO Checklists by Surface

### A. Landing Page (`(site)/`)
- **Message Match**: Hero headline mirrors the exact user intent/search query that brought them there.
- **Scannability**: Key benefits read in `< 8` seconds; contrast meets `>= 4.5:1` (`R` typography hygiene); zero wall-of-text paragraphs.
- **Proof Density**: Place credible trust markers (client outcomes, standards, real photography, transparent methodology) immediately below the Hero and next to pricing/forms.

### B. Lead / Contact / Quote Forms
- **Progressive Disclosure**: Collect only minimum qualifying inputs up front (`2–4` fields); capture deep specs *after* initial commitment or in a guided 2-step flow when necessary.
- **Submit Button Copy**: Describe the value received (`"Get Custom Estimate"` / `"احصل على عرض مبدئي"`) rather than robotic `"Submit"` / `"إرسال"`.
- **Micro-Trust**: Reassure cleanly below the CTA (`"No spam — reviewed directly by our lead architect within 24h"`).

### C. Pricing & Comparison Pages
- Highlight the **Recommended / Most Popular** plan visually without deception; anchor billing cadence (`Monthly / Annual` toggle clearly labeled with exact savings).
- Include a 3–5 item **Pricing FAQ** right below tiers covering billing, cancellation, onboarding support, and custom scope.

---

## 2. Funnel Diagnostics (`AARRR`) & Drop-off Triage

| Stage | Primary Signal | Common Bottleneck | High-Leverage Fix |
| :--- | :--- | :--- | :--- |
| **Acquisition** | Qualified CTR & bounce by source | Mismatched ad/SERP promise | Align Hero H1 to intent + speed `LCP < 1.5s` |
| **Activation** | Scroll depth + Hero CTA click -> form start | Vague CTA or hidden friction | Clarify next step + micro-proof beside primary button |
| **Conversion** | Form/checkout start -> completion % | Too many required fields / mobile UX errors | Cut fields to essentials, clear validation, instant feedback |
| **Retention** | Day-7 / Day-30 return or repeat inquiry | Weak onboarding quick win | Guided Day-0 checklist + value milestone trigger |
| **Referral** | Share / word-of-mouth velocity | No structured shareable asset | Case study PDFs, referral incentive, clean OG cards |

---

## 3. Standard GA4 Event & UTM Spec (Consent-Safe)

- Load analytics conditionally via `/admin/seo` configuration (`mo-seo-tech`) and `@next/third-parties/google`, gated cleanly behind consent preferences when applicable and **never** injected on `/admin/**`.
- **Core Custom Events (`snake_case`)**:
  - `cta_primary_click`: `{ location: "hero" | "nav" | "footer", label, locale }`
  - `lead_form_start`: `{ form_id, page_path, locale }`
  - `lead_form_submit`: `{ form_id, inquiry_type, utm_source, utm_campaign, locale }` *(NEVER send email, phone, or PII in GA4 event params!)*
  - `pricing_toggle` / `pricing_tier_click`: `{ billing_cycle, tier, locale }`
  - `outbound_whatsapp_click` / `outbound_call_click`: `{ placement, locale }`

---

## 4. Prioritized A/B Test Card Format

Every CRO report outputs top experiments ranked by **ICE (`Impact × Confidence × Ease`)**:
```markdown
- **Test #1 — Clarify Hero Secondary Path & Form Proof**
  - **Hypothesis**: Adding turnaround SLA beside the consultation CTA reduces uncertainty for first-time corporate leads, raising Hero-to-Form start rate.
  - **Control vs. Variant**: Generic button microcopy -> `"Book Consult (24h Scope Reply)"` + 3-field form.
  - **Primary Metric**: `lead_form_submit` conversion rate.
  - **Guardrail Metric**: Lead qualification ratio (ensure volume doesn't lower deal quality) + LCP stays `< 1.5s`.
```
