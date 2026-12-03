# MoBrain — الدليل الشامل بالعربية

**MoBrain** هو "دماغك الهندسي وذوقك البصري" في مكان واحد — نظام موديولار (**Modular Monorepo**) يجمع قواعد البرمجة، معايير تصميم الويب (Anti-AI-Slop)، قوانين UX للداشبورد، دعم العربية/RTL، ومعايير الـ SEO، ويزامنها تلقائياً من مصدر واحد (**Single Source of Truth**) لكل أدوات الـ AI Coding (`Antigravity`, `Claude Code`, `Cursor`, `Codex`, و `skills.sh`).

---

## الفكرة الهندسية: ليه MoBrain مختلف عن مجرد Prompt؟

معظم ملفات القواعد التقليدية بتفشل لأن الـ AI بينسى التوجيهات بعد عدة خطوات ويرجع لعاداته القديمة. علشان كده MoBrain مبني بـ **نظام دفاع من 3 طبقات**:

1. **الطبقة الأولى — Skills & Rules بنظام Progressive Disclosure**:
   - ملفات `AGENTS.md` صغيرة جداً (`<= 6 KB`) تحمّل القواعد الذهبية وجداول التوجيه بدون استهلاك الـ Context Window.
   - مهارات (`SKILL.md <= 300 سطر`) مع ملفات `references/` عميقة تتقرأ فقط وقت الحاجة.
   - **Citation Discipline** + **`worker.md`** علشان أي Subagent يشتغل تحت إيد الـ Agent الرئيسي يلتزم بنفس الشروط.
2. **الطبقة الثانية — الفاحص الميكانيكي (`mobrain lint`)**:
   - أداة Node.js بدون أي dependencies بتفحص الكود بـ **21 قاعدة** عبر 3 مستويات:
     - **Floor (`Exit 2`)**: ممنوع يتشحن نهائياً (Emojis في الـ UI، `window.alert/confirm/prompt`، `Sparkles`/`lucide-react`، غياب `sitemap.ts`/`robots.ts`/`metadata`، أكتر من `<h1>`).
     - **Reflex (`Exit 1` مع `--strict`)**: عادات الـ AI المكررة (Eyebrow pills، تدرج بنفسجي، `bg-clip-text`، ترقيم `01/02/03` ديكوري، عبارات "Elevate your..."، كلاسات RTL الفيزيائية `ml-/mr-/text-left`، فورم inline في الداشبورد، `<table>` خام، خط `Inter` وحيد، تعارض `scroll-behavior: smooth` مع Lenis، وتحريك `top/left/width/height` بدل GPU transforms).
     - **Finish**: تفاصيل الصنعة (`<img>` بدل `next/image`، غياب `alt`، غياب `motion-reduce:` أو `prefers-reduced-motion`).
3. **الطبقة الثالثة — Lifecycle Hooks + المراجعة البصرية**:
   - `SessionStart`: يحقن تذكير بتفعيل MoBrain عند بداية كل جلسة.
   - `PreToolUse` (`research-install-gate.mjs`): يمنع التثبيت الأعمى لأي مكتبة غير موجودة في `config/approved-stack.json` قبل ما الـ Agent يشغّل `mo-research-pkg` ويقارن البدائل.
   - `mobrain-reviewer`: مراجع مستقل بعين جديدة على محورين (**Standards** + **Spec**).

---

## التثبيت والتشغيل السريع

```bash
git clone https://github.com/mo3taseem666/mobrain.git
cd mobrain

# 1. فحص صحة المهارات والروابط وحدود الحجم
npm run validate

# 2. تشغيل الاختبارات الأوتوماتيكية الكاملة
npm test

# 3. تثبيت/تحديث إضافات Antigravity وتوليد النسخ المحمولة
npm run sync:all

# 4. فحص حالة النظام والإضافات المثبّتة
npm run doctor
```

### تثبيت MoBrain جوا أي مشروع ويب جديد أو قائم
```bash
node bin/mobrain.mjs sync --target project --dest /path/to/your-next-app
```
ينسخ المهارات إلى `.agents/skills/` ويدمج قواعد MoBrain داخل `AGENTS.md` بطريقة آمنة تحافظ على محتوى `AGENTS.md` الخاص بـ Next.js بدون حذفه.

---

## دليل المهارات (13 Skill مفعّلة في المرحلة الأولى)

### الموديول الأساسي (`core/` -> `mobrain-core`)
- **`mo-brain`**: العقل المركزي وجدول التوجيه وبروتوكول `worker.md` للـ Subagents.
- **`mo-grill`**: استجواب هندسي سؤال بسؤال (مع توصية لكل سؤال) لتوليد `PRODUCT.md` و `GLOSSARY.md` قبل كتابة أي كود.
- **`mo-research-pkg`**: بحث ومقارنة 2–3 مكتبات حديثة قبل فك حظر الـ Install Hook.
- **`mo-review`**: فحص `mobrain lint --strict` + إطلاق `mobrain-reviewer` لمراجعة المعايير والمواصفات.
- **`mo-learn`**: لما تقوله "متعملش كذا تاني" أو "عايزين نعتمد القاعدة دي"، بيحدث المستودع هنا ويعيد المزامنة أوتوماتيك.

### موديول الويبسايتس (`modules/websites/` -> `mobrain-websites`)
- **`mo-web-init`**: تأسيس Next.js Recommended Defaults (`create-next-app@latest --yes`) + فصل `(site)` عن `(admin)` + PostgreSQL/Drizzle + Better Auth + Zod + shadcn/ui بـ Phosphor Icons + Custom Tokens + TanStack Table + Sonner + `nuqs`.
- **`mo-web-design`**: منع First-Order & Second-Order AI Slop + بروتوكول **Hero-First Cold Review** + 5 مدارس تصميم (بما فيها Swiss Architectural المستلهمة من `moataseem.com`) + دعم عربي/إنجليزي و RTL-First + Personal Taste Vault (بما فيه تحليل `moataseem.com` و `p-perfect.moataseem.com`).
- **`mo-web-motion`**: هندسة الحركة والأداء (`Lenis` smooth scroll بـ Single-RAF مع `GSAP ScrollTrigger`، `motion/react`، شاشات Splash ذكية آمنة على LCP، حركة صور الهيرو و WebGL shaders منخفضة الاستهلاك، مشاهد scroll أفقية مثبتة، وقوانين `60fps` و `prefers-reduced-motion`).
- **`mo-web-ia-nav`**: بناء مواقع متعددة الصفحات افتراضياً (إلا لو طلبت صفحة واحدة) + 5 أنماط Navbar احترافية + عقد **Zero-Bug Menus** (ARIA Disclosure، إغلاق تلقائي مع تغير المسار، `Escape`، Scroll-lock، Focus Trap، RTL).
- **`mo-web-dashboard`**: قوانين الـ UX الصارمة للداشبورد (Routes مستقلة في Sidebar وممنوع صفحات في Tabs، Smart Modal/Sheet CRUD، أزرار Row مباشرة بـ Phosphor Icons أو `DropdownMenu`، Pagination مربوط بالـ URL بـ `nuqs`، `Sonner` و `AlertDialog`).
- **`mo-web-seo`**: طبقة Technical SEO في Next.js (`generateMetadata`, `sitemap.ts`, `robots.ts`, `hreflang`, JSON-LD آمن من XSS) + لوحة `/admin/seo` الجاهزة لإضافة أكواد **Google Search Console** و GA4/GTM/Pixel + محرر SEO بـ **SERP Live Preview** + **301/302 Redirects Manager**.
- **`mo-web-audit`**: بوابة التسليم الثلاثية (Static Lint + فحص متصفح فعلي على 4 مقاسات و RTL + Fresh-Context Review).
- **`mo-taste-add`**: تحليل أي رابط موقع يعجبك واستخراج الـ DNA البصري بتاعه وحفظه في `taste-vault.md`.

---

## الموديولات المخطط لها مستقبلاً
المعمارية جاهزة حالياً لاستقبال 5 موديولات إضافية في `modules/`:
`backend-apis`, `devops-deploy`, `security-testing`, `ai-agents`, `mobile`.
راجع [دليل إنشاء الموديولات](./creating-modules.md) و [دليل النشر على npm](./publishing-npm.md).
