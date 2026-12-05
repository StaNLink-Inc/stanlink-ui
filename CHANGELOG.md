# @stanlink/ui

## 0.3.1

### Patch Changes

- fix(deps): remove `@google/gemini-cli` (it pulled hundreds of unrelated packages into every consumer) and `dayjs` from runtime dependencies. React, React DOM, MUI and Emotion are now peer dependencies only, so consumers no longer get duplicate copies. `@mui/x-date-pickers` stays as the only runtime dependency (used by `DatePicker`/`TimePicker`).
- fix(build): externalize subpath imports (`react/jsx-runtime`, `@mui/material/*`, `@mui/x-date-pickers/*`), which were being bundled into `dist`. `dist/index.js` drops from ~1.4 MB to ~72 KB.
- fix(types): ship `dist/index.d.ts`. `types` pointed at a file that was never generated because the build's `tsc` step checked nothing. Fixed the 24 type errors this surfaced (MUI v7 `Grid` `size` prop, `DatePicker`/`TimePicker`/`Select` prop types, unused imports, LandingPage `Footer` props).

## 0.3.0

### Minor Changes

- 5110750: feat(ui): add stickyStepper prop to OnboardingPage to optionally align Stepper to the top in vertical layouts

## 0.2.1

### Patch Changes

- c87912e: revert(ui): remove alignSelf from Stepper vertical layout

## 0.2.0

### Minor Changes

- 6b1b988: feat(theme): enhance BottomNavigation with floating pill design based on reference aesthetics

## 0.1.11

### Patch Changes

- 71e1789: docs: add MIT license and update package metadata
