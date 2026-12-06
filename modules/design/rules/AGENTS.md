# Design Department Rules (`mobrain-design`)

- **Dials**: Public `(site)/` `DESIGN_VARIANCE=8 | HERO_ALIVE=8 | MOTION_INTENSITY=7 | VISUAL_DENSITY=4`; Steering: `bolder` | `overdrive` | `quieter` | `distill` | `polish` | `critique`.
- **Always**: Zero-paint `min-h-[100svh]` Living Hero (`LH1`–`LH5` `P13`) + `>=5` non-repeating sections + `>=3` 60fps primitives (`P12`); distinct AR+EN Display & Body `next/font` faces (`R09`/`P09`, serif `ltr:leading-[1.15+]`, AR `leading-[1.36–1.45]` `R19`); `public/images/` visual assets (`P06`); DPR-capped (`<=1.5`) + `IntersectionObserver`-paused `<canvas>`/WebGL (`R20`); matte Hero fills (`0` animated `@property` loops or Hero blur stacks `R21`); `200ms` hovers (`P10`), `subgrid` dividers, `0px` parity.
- **Never**: Starter fonts (`Geist`/`Inter`/`Roboto`), `R01–R05` slop, persistent `clipPath: inset(0%)` cropping descenders (`P11`).
