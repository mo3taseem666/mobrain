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
   - أداة Node.js بدون أي dependencies بتفحص الكود بـ **47 قاعدة** عبر 3 مستويات:
     - **Floor (`Exit 2`)**: ممنوع يتشحن نهائياً (Emojis في الـ UI، `window.alert/confirm/prompt`، `Sparkles`/`lucide-react`، غياب `sitemap.ts`/`robots.ts`/`metadata`، أكتر من `<h1>`، تسريب أسرار في الكود أو `NEXT_PUBLIC_*`، `eval`/`innerHTML`، `dangerouslySetInnerHTML` غير المعقم، `sql.raw` بمتغيرات، أو Server Actions بدون Auth/Zod).
     - **Reflex (`Exit 1` مع `--strict`)**: عادات الـ AI ومشاكل الـ Lag و RTL (Eyebrow pills، تدرج بنفسجي، `bg-clip-text`، `01/02/03` ديكوري، عبارات "Elevate your..."، كلاسات RTL الفيزيائية، عكس/نسيان اتجاه الأيقونات `R17`، نسيان مزامنة `<html dir>` مع تبديل اللغة `R18`، تداخل أسطر العناوين العربية أو `tracking-tight` بدون `ltr:` (`R19`)، فورم inline أو `<table>` خام في الداشبورد، الخطوط الديفولت زي `Inter`/`Geist`/`Roboto`/`system-ui`، تعارض `scroll-behavior: smooth` مع Lenis، تشغيل Lenis بدون تصفير السكرول عند الانتقال بين الصفحات `R22`، تحريك `top/left/width/height` أو `filter: blur()`، `transition-all`، عدم تنظيف `rAF`/Lenis، `setState` جوا `mousemove`، حلقات `@property` المسببة للـ Paint أو تكرار `backdrop-blur` فوق الهيرو `R21`، وتحويل صفحات `app/page.tsx` العامة لـ `"use client"`).
     - **Finish**: تفاصيل الصنعة والأداء (`<img>` بدل `next/image`، غياب `alt`، غياب `motion-reduce:` أو `prefers-reduced-motion`، استيراد `motion` كاملة بدل `<LazyMotion>`، غياب أصول بصرية مخصصة في `public/`، مكتبة Motion بدون حركة حقيقية، هيرو أقل من `100svh`، وعدم الفصل بين خط العرض والخط الأساسي للعربي والإنجليزي، و`P10` لضمان وجود `transition` سريعة `200ms–250ms` في الـ hover ومنع القفز الفوري `0ms` أو الترانزيشن البطيء `>=500ms`).
3. **الطبقة الثالثة — Lifecycle Hooks + المراجعة البصرية**:
   - `SessionStart`: يحقن تذكير بتفعيل MoBrain عند بداية كل جلسة.
   - `PreToolUse` (`research-install-gate.mjs`): يمنع التثبيت الأعمى لأي مكتبة غير موجودة في `config/approved-stack.json` قبل ما الـ Agent يشغّل `mo-research-pkg` ويقارن البدائل.
   - `5` Subagents متخصصة مقيدة بنظام **Bounded Specialists** (`mobrain-architect`, `mobrain-art-director`, `mobrain-frontend-eng`, `mobrain-sec-auditor`, `mobrain-reviewer`) كل منهم له اختصاص واضح ومحاسبة مزدوجة (**Standards** + **Spec**).

---

## التثبيت والتشغيل السريع — يدعم كل أدوات الـ AI Coding

| الأداة | أمر التثبيت المباشر | ما يتم تثبيته |
| :--- | :--- | :--- |
| **Claude Code** | `npx mobrain install --claude` | `.claude/skills/` و`.claude/agents/` (5 متخصصين) و`CLAUDE.md` وحارس التثبيت (`PreToolUse`) واللينتر |
| **Cursor** | `npx mobrain install --cursor` | ملفات `.cursor/rules/mobrain-*.mdc` (`alwaysApply: true`) و`.agents/skills/` و`AGENTS.md` |
| **OpenAI Codex / المشروع العام** | `npx mobrain install --codex` *(أو `npx mobrain install`)* | `.agents/skills/` و`.agents/agents/` و`AGENTS.md` المدمج بأمان و`.agents/scripts/mobrain-lint.mjs` |
| **Windsurf / Copilot / 35+ أداة (`skills.sh`)** | `npx skills add mo3taseem666/mobrain` | جميع المهارات الـ 17 القياسية (`SKILL.md` + `references/`) |
| **Google Antigravity** | `npx mobrain install --antigravity` | أقسام التيم الـ 6 (`mobrain-core`, `architect`, `design`, `frontend`, `security`, `qa`) بالـ Hooks والمتخصصين في `~/.gemini/config/plugins/` |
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

## دليل الأقسام والمهارات (6 أقسام و 17 Skill مفعّلة)

### 1. الموديول الأساسي (`core/` -> `mobrain-core`)
- **`mo-brain`**: العقل المركزي وجدول توجيه الأقسام وبروتوكول `worker.md` للـ Subagents.
- **`mo-grill`**: استجواب هندسي سؤال بسؤال (مع توصية لكل سؤال) لتوليد `PRODUCT.md` و `GLOSSARY.md` قبل كتابة أي كود.
- **`mo-ingest`**: خط استقبال وهضم المقالات التقنية، الروابط، أو ملفات المشاريع المضغوطة وتحويلها لقواعد ومكونات جاهزة في التيم.
- **`mo-learn`**: لما تقوله "متعملش كذا تاني" أو "عايزين نعتمد القاعدة دي"، بيحدث المستودع هنا ويعيد المزامنة أوتوماتيك.

### 2. قسم المعمارية والباك إند (`modules/architect/` -> `mobrain-architect`) — *`mobrain-architect`*
- **`mo-arch-init`**: تأسيس Next.js Recommended Defaults (`create-next-app@latest --yes`) + فصل `(site)` عن `(admin)` + PostgreSQL/Drizzle + Better Auth + Zod + shadcn/ui بـ Phosphor Icons + Custom Tokens + `DESIGN.md`.
- **`mo-arch-backend`**: عقود الـ Backend والبيانات (Drizzle schemas، عقود Server Actions / Route Handlers، الفهارس، وحالات الخطأ والـ Pagination).
- **`mo-research-pkg`**: بحث ومقارنة 2–3 مكتبات حديثة قبل فك حظر الـ Install Hook.

### 3. قسم التصميم والهوية الحركية (`modules/design/` -> `mobrain-design`) — *`mobrain-art-director`*
- **`mo-design-system`**: منع First/Second/Third-Order AI Slop + دعم عربي/إنجليزي RTL-First + Personal Taste Vault (`0A`–`0G` بما فيها *Material Flask*).
- **`mo-design-signature`**: محرك الافتراضي الحرفي — **21** مكوّن تفاعلي `60fps` بدون Repaint (`TopographicMistCanvas` #20، منصة `RotatingWireframeCanvas` ثلاثية الأبعاد بظلال Spring #21، `HeroVolumetricRays`, `Tilted3DPlate`, `ContextAwareCursor`, `BorderBeam`, `SpecularCard`, `CompareScrubber`) + `100svh` Living Heroes.
- **`mo-design-motion`**: هندسة الحركة والأداء (`Lenis` smooth scroll بـ Single-RAF مع `GSAP ScrollTrigger`، شاشات Splash آمنة على LCP، مشاهد التثبيت والـ Wipe متعددة الفصول بإيقاع Dwell، وقوانين `60fps`).
- **`mo-taste-add`**: تحليل أي رابط موقع يعجبك واستخراج الـ DNA البصري بتاعه وحفظه في `taste-vault.md`.

### 4. قسم الفرونت إند والـ SEO (`modules/frontend/` -> `mobrain-frontend`) — *`mobrain-frontend-eng`*
- **`mo-fe-ia-nav`**: بناء مواقع متعددة الصفحات افتراضياً + كبسولات وأنماط Navbar بارتفاع ثابت (`0` CLS) وعقد **Zero-Bug Menus**.
- **`mo-fe-dashboard`**: قوانين الـ UX للداشبورد (Routes مستقلة في Sidebar، Smart Dialog/Sheet CRUD، TanStack Table + `nuqs`، `Sonner` و `AlertDialog`).
- **`mo-fe-seo`**: طبقة Technical SEO في Next.js (`generateMetadata`, `sitemap.ts`, `robots.ts`, `hreflang`, JSON-LD) + لوحة `/admin/seo` بـ **GSC** و **SERP Preview** و **Redirects**.

### 5. قسم الأمان (`modules/security/` -> `mobrain-security`) — *`mobrain-sec-auditor`*
- **`mo-sec-shield`**: درع الأمان الإنتاجي — طبقة `dal/` بـ `import "server-only"` و DTOs محددة، حماية كل Server Action بـ Auth/RBAC/Anti-IDOR و Zod، تعقيم HTML بـ `DOMPurify`، ترويسات الأمان و CSP، رفع الملفات الآمن بـ magic bytes، ومنع Open Redirects + Rate Limiting.

### 6. قسم الجودة والمراجعة (`modules/qa/` -> `mobrain-qa`) — *`mobrain-reviewer`*
- **`mo-review`**: فحص `mobrain lint --strict` + إطلاق `mobrain-reviewer` لمراجعة المعايير والمواصفات.
- **`mo-qa-audit`**: بوابة التسليم الثلاثية (Static Lint 47 قاعدة + فحص متصفح فعلي على 4 مقاسات و RTL + قياس **Lighthouse & Performance Trace** + Fresh-Context Review).

---

## الموديولات المخطط لها مستقبلاً
المعمارية جاهزة حالياً لاستقبال 3 موديولات إضافية في `modules/`:
`devops-deploy`, `ai-agents`, `mobile`.
راجع [دليل نظام التيم OS](./team-os.md)، [دليل الأقسام](./departments-guide.md)، [دليل إنشاء الموديولات](./creating-modules.md)، و [دليل النشر على npm](./publishing-npm.md).
