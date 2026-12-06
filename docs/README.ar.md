# MoBrain — الدليل الشامل بالعربية

> **[صفحة الحزمة على npm](https://www.npmjs.com/package/mobrain)** | **[المستودع الرسمي على GitHub](https://github.com/mo3taseem666/mobrain)** | **[الإصدارات (Releases)](https://github.com/mo3taseem666/mobrain/releases)**

**MoBrain** هو "نظام تشغيل شركة رقمية متكاملة (**Multi-Division Company OS**)" في مكان واحد — نظام موديولار (**Modular Monorepo**) بيضم أقسام **الهندسة (`Architect`, `Frontend`, `Security`, `QA`)**، **التصميم (`Design`)**، **النمو (`SEO` + `Marketing/CRO`)**، وفتحات جاهزة لـ `Content/Social`, `Paid Media`, `Product Strategy`, و `Sales/RevOps` من مصدر واحد (**Single Source of Truth**) بيتزامن تلقائياً مع `Antigravity`, `Claude Code`, `Cursor`, `Codex`, و `skills.sh`.

---

## الفكرة الهندسية: ليه MoBrain مختلف عن مجرد Prompt؟

معظم ملفات القواعد التقليدية بتفشل لأن الـ AI بينسى التوجيهات بعد عدة خطوات ويرجع لعاداته القديمة. علشان كده MoBrain مبني بـ **نظام دفاع من 3 طبقات**:

1. **الطبقة الأولى — Skills & Rules بنظام Progressive Disclosure**:
   - ملفات `AGENTS.md` صغيرة جداً (`<= 6 KB`) تحمّل القواعد الذهبية وجداول التوجيه بدون استهلاك الـ Context Window.
   - مهارات (`SKILL.md <= 300 سطر`) مع ملفات `references/` عميقة تتقرأ فقط وقت الحاجة.
   - **Citation Discipline** + **`worker.md`** علشان أي Subagent يشتغل تحت إيد الـ Agent الرئيسي يلتزم بنفس الشروط.
2. **الطبقة الثانية — الفاحص الميكانيكي (`mobrain lint`)**:
   - أداة Node.js بدون أي dependencies بتفحص الكود بـ **52 قاعدة** عبر 3 مستويات:
     - **Floor (`Exit 2`)**: ممنوع يتشحن نهائياً (Emojis في الـ UI، `window.alert/confirm/prompt`، `Sparkles`/`lucide-react`، غياب `sitemap.ts`/`robots.ts`/`metadata`، أكتر من `<h1>`، تسريب أسرار في الكود أو `NEXT_PUBLIC_*`، `eval`/`innerHTML`، `dangerouslySetInnerHTML` غير المعقم، `sql.raw` بمتغيرات، Server Actions بدون Auth/Zod، Route Handlers معدّلة بدون Auth/Zod `F13`، Open Redirect بدون `isSafeRelativePath()` `F14`، أو ملفات `dal/` بدون `import "server-only"` `F15`).
     - **Reflex (`Exit 1` مع `--strict`)**: عادات الـ AI ومشاكل الـ Lag و RTL والأمان (Eyebrow pills، تدرج بنفسجي، `bg-clip-text`، `01/02/03` ديكوري، كليشيهات الـ AI بالإنجليزية والعربية `R05`، كلاسات RTL الفيزيائية، عكس/نسيان اتجاه الأيقونات `R17`، نسيان مزامنة `<html dir>` مع تبديل اللغة `R18`، تداخل أسطر العناوين العربية أو `tracking-tight` بدون `ltr:` (`R19`)، فورم inline أو `<table>` خام في الداشبورد، الخطوط الديفولت زي `Inter`/`Geist`/`Roboto`/`system-ui`، تعارض `scroll-behavior: smooth` مع Lenis، تشغيل Lenis بدون تصفير السكرول عند الانتقال بين الصفحات `R22`، حقن أكواد GA4/GTM في `/admin` أو تسريب PII داخل أحداث التحليلات `R23`، استعلام `db.select().from(users)` بدون تحديد الأعمدة `R24`، تحريك `top/left/width/height` أو `filter: blur()`، `transition-all`، عدم تنظيف `rAF`/Lenis، `setState` جوا `mousemove`، حلقات `@property` المسببة للـ Paint أو تكرار `backdrop-blur` فوق الهيرو `R21`، وتحويل صفحات `app/page.tsx` العامة لـ `"use client"`).
     - **Finish**: تفاصيل الصنعة والأداء (`<img>` بدل `next/image`، غياب `alt`، غياب `motion-reduce:` أو `prefers-reduced-motion`، استيراد `motion` كاملة بدل `<LazyMotion>`، غياب أصول بصرية مخصصة في `public/`، مكتبة Motion بدون حركة حقيقية، هيرو أقل من `100svh`، وعدم الفصل بين خط العرض والخط الأساسي للعربي والإنجليزي، و`P10` لضمان وجود `transition` سريعة `200ms–250ms` في الـ hover ومنع القفز الفوري `0ms` أو الترانزيشن البطيء `>=500ms`).
3. **الطبقة الثالثة — Lifecycle Hooks + المراجعة البصرية**:
   - `SessionStart`: يحقن تذكير بتفعيل MoBrain عند بداية كل جلسة.
   - `PreToolUse` (`research-install-gate.mjs`): يمنع التثبيت الأعمى لأي مكتبة غير موجودة في `config/approved-stack.json` قبل ما الـ Agent يشغّل `mo-research-pkg` ويقارن البدائل.
   - `7` Subagents متخصصة مقيدة بنظام **Bounded Specialists** (`mobrain-architect`, `mobrain-art-director`, `mobrain-frontend-eng`, `mobrain-sec-auditor`, `mobrain-seo-strategist`, `mobrain-growth-marketer`, `mobrain-reviewer`) كل منهم له اختصاص واضح ومحاسبة مزدوجة (**Standards** + **Spec**).

---

## التثبيت والتشغيل السريع — يدعم كل أدوات الـ AI Coding

| الأداة | أمر التثبيت المباشر | ما يتم تثبيته |
| :--- | :--- | :--- |
| **Claude Code** | `npx mobrain install --claude` | `.claude/skills/` و`.claude/agents/` (7 متخصصين) و`CLAUDE.md` وحارس التثبيت (`PreToolUse`) واللينتر |
| **Cursor** | `npx mobrain install --cursor` | ملفات `.cursor/rules/mobrain-*.mdc` (`alwaysApply: true`) و`.agents/skills/` و`AGENTS.md` |
| **OpenAI Codex / المشروع العام** | `npx mobrain install --codex` *(أو `npx mobrain install --divisions growth`)* | `.agents/skills/` و`.agents/agents/` و`AGENTS.md` المدمج بأمان و`.agents/scripts/mobrain-lint.mjs` |
| **Windsurf / Copilot / 35+ أداة (`skills.sh`)** | `npx skills add mo3taseem666/mobrain` | جميع المهارات الـ 21 القياسية (`SKILL.md` + `references/`) |
| **Google Antigravity** | `npx mobrain install --antigravity` | أقسام الشركة الـ 8 (`core`, `architect`, `design`, `frontend`, `security`, `qa`, `seo`, `marketing`) بالـ Hooks والمتخصصين في `~/.gemini/config/plugins/` |
| **فحص الكود من أي تيرمنال أو CI** | `npx mobrain lint . --strict` | فحص ميكانيكي لـ 52 قاعدة أمان وأداء وتصميم (بدون dependencies) |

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

## دليل القطاعات والأقسام والمهارات (5 قطاعات · 8 أقسام مفعّلة · 21 Skill)

### 1. القيادة المركزية (`core/` -> `mobrain-core`)
- **`mo-brain`**: العقل المركزي، جدول توجيه قطاعات الشركة، وبروتوكول **5-Seat Team Harness** (كاتب واحد لكل نطاق، عقود من 5 حقول، ومقاومة المجاملة العمياء).
- **`mo-grill`**: بناء **5-Part Brief** واضح + استجواب سؤال بسؤال لتوليد `PRODUCT.md` و `GLOSSARY.md`.
- **`mo-ingest`**: خط استقبال وهضم المقالات (برمجة، SEO، تسويق، مبيعات، منتج) أو ملفات `.zip` وتحويلها لقواعد ومهارات أو ترقية أقسام جديدة تلقائياً.
- **`mo-learn`**: حلقة تحويل كل غلطة متكررة لقواعد دائمة + السبب (`Rule + Why`) ومراجعة دفعات التحسين في `proposed/`.

### 2. قطاع الهندسة (`engineering`): المعمارية والفرونت والأمان والجودة
- **`architect` (`mobrain-architect`)**: `mo-arch-init` (تأسيس Next.js + Drizzle + Better Auth) + `mo-arch-backend` (عقود الجداول والـ Server Actions) + `mo-research-pkg` (حارس المكتبات).
- **`frontend` (`mobrain-frontend-eng`)**: `mo-fe-ia-nav` (صفحات متعددة و Navbars بارتفاع ثابت `0` CLS بدون Lenis lag) + `mo-fe-dashboard` (Routes مستقلة، Smart Dialog/Sheet CRUD، TanStack Table + `nuqs`).
- **`security` (`mobrain-sec-auditor`)**: `mo-sec-shield` (`dal/` بـ `server-only`، Auth/RBAC/IDOR + Zod، تعقيم `DOMPurify`، CSP ورفع الملفات الآمن).
- **`qa` (`mobrain-reviewer`)**: `mo-review` و `mo-qa-audit` (فحص 52 قاعدة + متصفح 4 مقاسات و RTL + مراجعة بعين جديدة معزولة) + **`mo-eval`** (اختبارات تقييم ثنائية `PASS/FAIL` بمعاير إحصائية `6–0 / 8–1 / 10–2`).

### 3. قطاع التصميم (`design`) — *`mobrain-art-director`*
- **`mo-design-system`**: منع AI Slop + عربي/إنجليزي RTL-First + Personal Taste Vault (`0A`–`0G` بما فيها *Material Flask*).
- **`mo-design-signature`**: **21** مكوّن تفاعلي `60fps` (`TopographicMistCanvas` #20، `RotatingWireframeCanvas` #21، `HeroVolumetricRays`، `Tilted3DPlate`، `ContextAwareCursor`، إلخ) + `100svh` Living Heroes.
- **`mo-design-motion` و `mo-taste-add`**: هندسة `Lenis` Single-RAF + `GSAP` الآمنة، وتحليل أي موقع مرجعي وإضافته للـ Taste Vault.

### 4. قطاع النمو (`growth`): الـ SEO والتسويق (`seo` و `marketing`) — **مفعّلان**
- **قسم الـ SEO (`modules/seo/` -> `mobrain-seo`) — *`mobrain-seo-strategist`***:
  - **`mo-seo-tech`**: سيو تقني جاهز لمحركات البحث وزواحف الـ AI (`GPTBot`, `ClaudeBot`, `PerplexityBot`) عبر RSC HTML، و `metadataBase`/`sitemap`/`robots`/JSON-LD، ولوحة `/admin/seo` بـ **GSC** و **SERP Preview** و **301 Redirects**.
  - **`mo-seo-content`**: منظومة **SEO + AEO + GEO** — بحث كلمات عربي/إنجليزي طبيعي (خليجي/مصري/فصحى بدون ترجمة حرفية)، بنية **Pillar-Cluster**، فقرات إجابة مباشرة `40–60` كلمة للـ AI Overviews، و **Information Gain** لجذب الاستشهاد من نماذج الذكاء الاصطناعي.
- **قسم التسويق والـ CRO (`modules/marketing/` -> `mobrain-marketing`) — *`mobrain-growth-marketer`***:
  - **`mo-mkt-copy`**: تحديد الـ **Positioning & ICP** قبل الكتابة، نصوص بيع عربي/إنجليزي واقعية بدون كليشيهات AI، وهيكلة صفحات الهبوط ورسائل الإطلاق والإيميلات.
  - **`mo-mkt-cro`**: فحص احتكاك التحويل في الهيرو والنماذج والأسعار، معايير أحداث **GA4 + UTM** النظيفة خارج `/admin`، وتجارب **A/B** مرتبة بالأولوية.

---

## الموديولات المخطط لها للتوسع (جاهزة للتفعيل بـ `/mo-ingest`)
المعمارية جاهزة حالياً لاستقبال **7 موديولات إضافية** عبر قطاعات الشركة:
- **`engineering`**: `devops-deploy`, `ai-agents`, `mobile`
- **`growth`**: `content-social`, `paid-media`
- **`business`**: `product-strategy`, `sales-ops`
راجع [دليل نظام التيم OS](./team-os.md)، [دليل الأقسام](./departments-guide.md)، [دليل إنشاء الموديولات](./creating-modules.md)، و [دليل النشر على npm](./publishing-npm.md).
