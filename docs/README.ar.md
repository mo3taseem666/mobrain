# MoBrain — الدليل الشامل بالعربية

> **[صفحة الحزمة على npm](https://www.npmjs.com/package/mobrain)** | **[المستودع الرسمي على GitHub](https://github.com/mo3taseem666/mobrain)** | **[الإصدارات (Releases)](https://github.com/mo3taseem666/mobrain/releases)**

**MoBrain** هو "دماغك الهندسي وذوقك البصري" في مكان واحد — نظام موديولار (**Modular Monorepo**) يجمع قواعد البرمجة، معايير تصميم الويب (Anti-AI-Slop)، قوانين UX للداشبورد، دعم العربية/RTL، ومعايير الـ SEO، ويزامنها تلقائياً من مصدر واحد (**Single Source of Truth**) لكل أدوات الـ AI Coding (`Antigravity`, `Claude Code`, `Cursor`, `Codex`, و `skills.sh`).

---

## الفكرة الهندسية: ليه MoBrain مختلف عن مجرد Prompt؟

معظم ملفات القواعد التقليدية بتفشل لأن الـ AI بينسى التوجيهات بعد عدة خطوات ويرجع لعاداته القديمة. علشان كده MoBrain مبني بـ **نظام دفاع من 3 طبقات**:

1. **الطبقة الأولى — Skills & Rules بنظام Progressive Disclosure**:
   - ملفات `AGENTS.md` صغيرة جداً (`<= 6 KB`) تحمّل القواعد الذهبية وجداول التوجيه بدون استهلاك الـ Context Window.
   - مهارات (`SKILL.md <= 300 سطر`) مع ملفات `references/` عميقة تتقرأ فقط وقت الحاجة.
   - **Citation Discipline** + **`worker.md`** علشان أي Subagent يشتغل تحت إيد الـ Agent الرئيسي يلتزم بنفس الشروط.
2. **الطبقة الثانية — الفاحص الميكانيكي (`mobrain lint`)**:
   - أداة Node.js بدون أي dependencies بتفحص الكود بـ **41 قاعدة** عبر 3 مستويات:
     - **Floor (`Exit 2`)**: ممنوع يتشحن نهائياً (Emojis في الـ UI، `window.alert/confirm/prompt`، `Sparkles`/`lucide-react`، غياب `sitemap.ts`/`robots.ts`/`metadata`، أكتر من `<h1>`، تسريب أسرار في الكود أو `NEXT_PUBLIC_*`، `eval`/`innerHTML`، `dangerouslySetInnerHTML` غير المعقم، `sql.raw` بمتغيرات، أو Server Actions بدون Auth/Zod).
     - **Reflex (`Exit 1` مع `--strict`)**: عادات الـ AI ومشاكل الـ Lag و RTL (Eyebrow pills، تدرج بنفسجي، `bg-clip-text`، `01/02/03` ديكوري، عبارات "Elevate your..."، كلاسات RTL الفيزيائية، عكس/نسيان اتجاه الأيقونات `R17`، نسيان مزامنة `<html dir>` مع تبديل اللغة `R18`، تداخل أسطر العناوين العربية أو `tracking-tight` بدون `ltr:` (`R19`)، فورم inline أو `<table>` خام في الداشبورد، الخطوط الديفولت زي `Inter`/`Geist`/`Roboto`/`system-ui`، تعارض `scroll-behavior: smooth` مع Lenis، تشغيل Lenis بدون تصفير السكرول عند الانتقال بين الصفحات `R22`، تحريك `top/left/width/height` أو `filter: blur()`، `transition-all`، عدم تنظيف `rAF`/Lenis، `setState` جوا `mousemove`، حلقات `@property` المسببة للـ Paint أو تكرار `backdrop-blur` فوق الهيرو `R21`، وتحويل صفحات `app/page.tsx` العامة لـ `"use client"`).
     - **Finish**: تفاصيل الصنعة والأداء (`<img>` بدل `next/image`، غياب `alt`، غياب `motion-reduce:` أو `prefers-reduced-motion`، استيراد `motion` كاملة بدل `<LazyMotion>`، غياب أصول بصرية مخصصة في `public/`، مكتبة Motion بدون حركة حقيقية، هيرو أقل من `100svh`، وعدم الفصل بين خط العرض والخط الأساسي للعربي والإنجليزي، و`P10` لضمان وجود `transition` سريعة `200ms–250ms` في الـ hover ومنع القفز الفوري `0ms` أو الترانزيشن البطيء `>=500ms`).
3. **الطبقة الثالثة — Lifecycle Hooks + المراجعة البصرية**:
   - `SessionStart`: يحقن تذكير بتفعيل MoBrain عند بداية كل جلسة.
   - `PreToolUse` (`research-install-gate.mjs`): يمنع التثبيت الأعمى لأي مكتبة غير موجودة في `config/approved-stack.json` قبل ما الـ Agent يشغّل `mo-research-pkg` ويقارن البدائل.
   - `mobrain-reviewer`: مراجع مستقل بعين جديدة على محورين (**Standards** + **Spec**).

---

## التثبيت والتشغيل السريع — يدعم كل أدوات الـ AI Coding

| الأداة | أمر التثبيت المباشر | ما يتم تثبيته |
| :--- | :--- | :--- |
| **Claude Code** | `npx mobrain install --claude` | `.claude/skills/` و`CLAUDE.md` و`mobrain-reviewer` وحارس التثبيت (`PreToolUse` في `.claude/settings.json`) واللينتر |
| **Cursor** | `npx mobrain install --cursor` | ملفات `.cursor/rules/mobrain-*.mdc` (`alwaysApply: true`) و`.agents/skills/` و`AGENTS.md` |
| **OpenAI Codex / المشروع العام** | `npx mobrain install --codex` *(أو `npx mobrain install`)* | `.agents/skills/` و`AGENTS.md` المدمج بأمان و`.agents/scripts/mobrain-lint.mjs` |
| **Windsurf / Copilot / 35+ أداة (`skills.sh`)** | `npx skills add mo3taseem666/mobrain` | جميع المهارات الـ 15 القياسية (`SKILL.md` + `references/`) |
| **Google Antigravity** | `npx mobrain install --antigravity` | البلجنز العالمية (`mobrain-core` + `mobrain-websites`) بالـ Hooks والمراجع داخل `~/.gemini/config/plugins/` |
| **فحص الكود من أي تيرمنال أو CI** | `npx mobrain lint . --strict` | فحص ميكانيكي لـ 47 قاعدة أمان وأداء وتصميم (بدون dependencies) |

### التطوير المحلي والتعديل على MoBrain
```bash
git clone https://github.com/mo3taseem666/mobrain.git
cd mobrain

# 1. فحص صحة المهارات والروابط وحدود الحجم
npm run validate

# 2. تشغيل الاختبارات الأوتوماتيكية الكاملة
npm test

# 3. مزامنة إضافات Antigravity وتوليد النسخ المحمولة
npm run sync:all

# 4. فحص حالة النظام والإضافات المثبّتة
npm run doctor
```

---

## دليل المهارات (15 Skill مفعّلة)

### الموديول الأساسي (`core/` -> `mobrain-core`)
- **`mo-brain`**: العقل المركزي وجدول التوجيه وبروتوكول `worker.md` للـ Subagents.
- **`mo-grill`**: استجواب هندسي سؤال بسؤال (مع توصية لكل سؤال) لتوليد `PRODUCT.md` و `GLOSSARY.md` قبل كتابة أي كود.
- **`mo-research-pkg`**: بحث ومقارنة 2–3 مكتبات حديثة قبل فك حظر الـ Install Hook.
- **`mo-review`**: فحص `mobrain lint --strict` + إطلاق `mobrain-reviewer` لمراجعة المعايير والمواصفات.
- **`mo-learn`**: لما تقوله "متعملش كذا تاني" أو "عايزين نعتمد القاعدة دي"، بيحدث المستودع هنا ويعيد المزامنة أوتوماتيك.

### موديول الويبسايتس (`modules/websites/` -> `mobrain-websites`)
- **`mo-web-init`**: تأسيس Next.js Recommended Defaults (`create-next-app@latest --yes`) + فصل `(site)` عن `(admin)` + PostgreSQL/Drizzle + Better Auth + Zod + shadcn/ui بـ Phosphor Icons + Custom Tokens + TanStack Table + Sonner + `nuqs`.
- **`mo-web-design`**: منع First-Order & Second-Order AI Slop + بروتوكول **Hero-First Cold Review** + 5 مدارس تصميم (بما فيها Swiss Architectural المستلهمة من `moataseem.com`) + دعم عربي/إنجليزي و RTL-First + Personal Taste Vault (بما فيه تحليل `moataseem.com` و `p-perfect.moataseem.com`).
- **`mo-web-signature`**: محرك الافتراضي الحرفي (Zero-Prompt Masterpiece Default) — 19 مكوّن تفاعلي بسرعة `60fps` (أشعة `HeroVolumetricRays` ثلاثية الأبعاد بـ WebGL1 محمية بـ `R20`، وبطاقة `Tilted3DPlate` بعمق `preserve-3d`، ومؤشر `ContextAwareCursor` التفاعلي بشارات عربية/إنجليزية، و`BorderBeam` بدون Repaint، و`SpecularCard` بـ `rAF translate3d`، و`ExpandingAccordionGallery`, `CompareScrubber`, `TracingSpineTimeline`, `EditorialHoverIndex`, `MorphingPillTabs`) + 6 أشكال Hero و12 نمط أقسام غير مكررة.
- **`mo-web-motion`**: هندسة الحركة والأداء (`Lenis` smooth scroll بـ Single-RAF مع `GSAP ScrollTrigger`، `motion/react`، شاشات Splash ذكية آمنة على LCP، حركة صور الهيرو و WebGL shaders منخفضة الاستهلاك، مشاهد scroll أفقية مثبتة، وقوانين `60fps` و `prefers-reduced-motion`).
- **`mo-web-ia-nav`**: بناء مواقع متعددة الصفحات افتراضياً (إلا لو طلبت صفحة واحدة) + 11 نمط Navbar احترافي (شاملة كبسولة `details.so` التفاعلية مع شاشة المعاينة الثنائية ونسبة السكرول الحية بـ `0` CLS) + عقد **Zero-Bug Menus**.
- **`mo-web-dashboard`**: قوانين الـ UX الصارمة للداشبورد (Routes مستقلة في Sidebar وممنوع صفحات في Tabs، Smart Modal/Sheet CRUD، أزرار Row مباشرة بـ Phosphor Icons أو `DropdownMenu`، Pagination مربوط بالـ URL بـ `nuqs`، `Sonner` و `AlertDialog`).
- **`mo-web-seo`**: طبقة Technical SEO في Next.js (`generateMetadata`, `sitemap.ts`, `robots.ts`, `hreflang`, JSON-LD آمن من XSS) + لوحة `/admin/seo` الجاهزة لإضافة أكواد **Google Search Console** و GA4/GTM/Pixel + محرر SEO بـ **SERP Live Preview** + **301/302 Redirects Manager**.
- **`mo-web-security`**: درع الأمان الإنتاجي لـ Next.js 16+ — طبقة `dal/` بـ `import "server-only"` و DTOs محددة، حماية كل Server Action بـ Auth/RBAC/Anti-IDOR و Zod (عدم الاعتماد على middleware فقط)، تعقيم HTML بـ `isomorphic-dompurify`، ترويسات الأمان و CSP، رفع الملفات الآمن بـ magic bytes، ومنع Open Redirects + Rate Limiting.
- **`mo-web-audit`**: بوابة التسليم الثلاثية (Static Lint 33 قاعدة + فحص متصفح فعلي على 4 مقاسات و RTL + قياس **Lighthouse & Performance Trace** وفحص headers/auth + Fresh-Context Review).
- **`mo-taste-add`**: تحليل أي رابط موقع يعجبك واستخراج الـ DNA البصري بتاعه وحفظه في `taste-vault.md`.

---

## الموديولات المخطط لها مستقبلاً
المعمارية جاهزة حالياً لاستقبال 5 موديولات إضافية في `modules/`:
`backend-apis`, `devops-deploy`, `security-testing`, `ai-agents`, `mobile`.
راجع [دليل إنشاء الموديولات](./creating-modules.md) و [دليل النشر على npm](./publishing-npm.md).
