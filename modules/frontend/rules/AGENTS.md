# Frontend Department Rules (`mobrain-frontend`)

- **Always**: Multi-page routes by default (`mo-fe-ia-nav`); constant-height `details.so` / bespoke navbars (`0.00` CLS) + `<header>` scroll hairline; `Lenis` on `(site)/` only with `<RouteScrollReset />` (`R22`) and `html { scroll-behavior: auto; }` (`R10`); logical RTL CSS + synced `<html dir>` + `ArrowRight` `rtl:rotate-180` (`R06`, `R17`, `R18`); `/admin` uses `3/0/2/7` density, sidebar routes, `Dialog`/`Sheet` (`R07`), TanStack Table + `nuqs` (`R08`), `Sonner` + `AlertDialog` (coordinate SEO with `mobrain-seo`).
