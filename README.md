# Mocho Bakery — landing page

A bilingual (English / Arabic, full RTL) landing page for Mocho Bakery, built with React 19 + TypeScript + Vite.
Its goal is to turn visitors into enquiries: every section leads to the contact form, which hands the
finished enquiry to WhatsApp or Instagram.

## Quick start

```bash
npm install
npm run dev        # local dev server
npm run build      # type-check + production build into dist/
npm run lint       # ESLint (strict TypeScript rules + React hooks)
```

## Before going live

Open `src/config/site.ts` and fill in:

| Setting          | What it does                                                                 |
| ---------------- | ---------------------------------------------------------------------------- |
| `whatsappNumber` | Digits only, e.g. `9627XXXXXXXX`. Turns on the "Send on WhatsApp" button.     |
| `phoneDisplay`   | Optional phone number shown in the contact section.                           |
| `email`          | Optional e-mail shown in the contact section.                                 |
| `formEndpoint`   | Optional form backend (Formspree, Getform, your API). Enquiries are POSTed as JSON. |

## Project structure

```
src/
  config/site.ts          business settings (contact details, endpoints)
  i18n/content.ts         all copy, typed, in English and Arabic
  i18n/LanguageContext    locale state, <html lang/dir>, remembered choice
  hooks/
    useTilt.ts            rAF-smoothed pointer tilt → CSS variables (no re-renders)
    useReveal.ts          scroll-in animation via IntersectionObserver
    useReducedMotion.ts   respects the OS "reduce motion" setting
  lib/enquiry.ts          form validation, message formatting, WhatsApp link, submit
  components/
    brand/                Logo, Croissant, Cupcake, Icon (all SVG/CSS, no image deps)
    Header, Hero (+ 3D PackStage), Marquee, Flavours, Shops, Steps, Contact, Footer
  styles/tokens.css       brand colours, fonts, spacing (light + dark)
  styles/global.css       base styles, buttons, reveal utility
  assets/                 product photos
```

## Notes

- **3D effects** are pure CSS 3D transforms driven by pointer position, so there is no WebGL
  dependency and they degrade gracefully on touch devices and with reduced motion.
- **Accessibility:** skip link, labelled fields with `aria-invalid` / `aria-describedby`,
  focus moved to the first error and to the success message, 44px+ touch targets, visible focus.
- **Arabic digits** (٠٧٩…) are accepted in the phone field.
- To add a flavour, add it to `flavours.items` in both languages in `content.ts` and give it a
  colour/image in `components/Flavours/FlavourCard.tsx`.
- The product photos were cropped from social-media screenshots; swap in the original
  high-resolution files in `src/assets/` (same names) for the sharpest result.
