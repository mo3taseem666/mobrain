# MoBrain Custom Dashboard Tokens Preset (`shadcn/ui` + Tailwind v4)

Never ship untouched default `shadcn` gray/black variables. Apply these refined, tinted-neutral tokens inside `app/(admin)/admin/admin-tokens.css` (or scoped `.admin-theme`) so dashboards feel bespoke, legible, and calm for long daily work.

```css
/* Scope to admin shell or root dashboard theme */
.admin-theme {
  /* Tinted cool-slate canvas — never raw sterile #ffffff/#f8fafc slop */
  --background: oklch(0.985 0.004 250);
  --foreground: oklch(0.18 0.015 255);

  --card: oklch(0.998 0.002 250);
  --card-foreground: oklch(0.18 0.015 255);

  --popover: oklch(0.998 0.002 250);
  --popover-foreground: oklch(0.18 0.015 255);

  /* Crisp cobalt-ink primary — high contrast, disciplined */
  --primary: oklch(0.45 0.16 255);
  --primary-foreground: oklch(0.99 0.003 250);

  --secondary: oklch(0.955 0.008 250);
  --secondary-foreground: oklch(0.24 0.018 255);

  --muted: oklch(0.955 0.006 250);
  --muted-foreground: oklch(0.46 0.014 255); /* WCAG AA >= 4.5:1 */

  --accent: oklch(0.945 0.012 250);
  --accent-foreground: oklch(0.2 0.02 255);

  --destructive: oklch(0.54 0.2 25);
  --destructive-foreground: oklch(0.99 0.004 25);

  --border: oklch(0.905 0.008 250);
  --input: oklch(0.89 0.01 250);
  --ring: oklch(0.45 0.16 255);

  /* Refined geometry: crisp 8px radius, hairline borders over heavy shadows */
  --radius: 0.5rem;

  /* Dedicated sidebar surface contrast */
  --sidebar: oklch(0.972 0.006 250);
  --sidebar-foreground: oklch(0.22 0.015 255);
  --sidebar-primary: oklch(0.45 0.16 255);
  --sidebar-primary-foreground: oklch(0.99 0.003 250);
  --sidebar-accent: oklch(0.938 0.014 250);
  --sidebar-accent-foreground: oklch(0.18 0.018 255);
  --sidebar-border: oklch(0.905 0.008 250);
}

.dark .admin-theme,
.admin-theme.dark {
  --background: oklch(0.145 0.012 255);
  --foreground: oklch(0.95 0.006 250);

  --card: oklch(0.175 0.013 255);
  --card-foreground: oklch(0.95 0.006 250);

  --popover: oklch(0.185 0.013 255);
  --popover-foreground: oklch(0.95 0.006 250);

  --primary: oklch(0.66 0.15 252);
  --primary-foreground: oklch(0.14 0.015 255);

  --secondary: oklch(0.225 0.014 255);
  --secondary-foreground: oklch(0.92 0.006 250);

  --muted: oklch(0.22 0.012 255);
  --muted-foreground: oklch(0.71 0.014 250); /* WCAG AA >= 4.5:1 on dark */

  --accent: oklch(0.24 0.018 255);
  --accent-foreground: oklch(0.96 0.006 250);

  --destructive: oklch(0.62 0.19 25);
  --destructive-foreground: oklch(0.98 0.005 25);

  --border: oklch(0.265 0.014 255);
  --input: oklch(0.285 0.015 255);
  --ring: oklch(0.66 0.15 252);

  --sidebar: oklch(0.16 0.012 255);
  --sidebar-foreground: oklch(0.92 0.008 250);
  --sidebar-primary: oklch(0.66 0.15 252);
  --sidebar-primary-foreground: oklch(0.14 0.015 255);
  --sidebar-accent: oklch(0.23 0.018 255);
  --sidebar-accent-foreground: oklch(0.96 0.006 250);
  --sidebar-border: oklch(0.255 0.013 255);
}
```

### Dashboard Visual Rules
- **Hairline Separation Over Drop Shadows**: Rely on `1px solid var(--border)` and subtle surface steps (`sidebar` vs `background` vs `card`), avoiding `shadow-lg` on dashboard cards.
- **Status Badges**: Use muted semantic fills (`emerald-500/12 text-emerald-700 dark:text-emerald-300`, `amber-500/12`, `rose-500/12`)—never neon rainbow pills.
- **Consistent Density**: Use compact `h-9` inputs/buttons inside tables & toolbars and generous `p-5` / `p-6` modal padding.
