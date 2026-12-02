# UVA Driving Course — Next.js Application

Modern Next.js (App Router, React 19, TypeScript) implementation of the **UVA Driving Course** platform, fully migrated with 1:1 design and functional parity from the original static HTML5/CSS3/jQuery site.

## Architecture

- **Framework**: Next.js 16 (App Router)
- **UI Engine**: React 19, Server Components & Client Components
- **TypeScript**: Strict typechecking enabled
- **Styles**: Legacy modular stylesheets (`/assets/css/*.css`), Flaticons, FontAwesome, plus tailored CSS in `src/app/globals.css`
- **Backend API**: `/api/enquiry` — Serverless enquiry dispatch integrating EmailJS API with rate-limiting, Origin headers, phone validation, and honeypot protection.

## Pages & Routes

- `/` — Homepage (Hero banner, courses, driving techniques, marquee ticker, testimonials, CTA callback)
- `/about` — About UVA Driving Course (Company history, stats, pass rates, team, certified instructors)
- `/services` — Driving Courses catalog (Automatic & manual packages, test preparation, pricing)
- `/services/road-safety-guide` — Road Safety Guide (DVSA recommendations, tips, student guidance)
- `/happy-clients` — Passing Stars gallery (Student testimonials, pass cards, sharing)
- `/contact` — Contact page & inquiry form (Direct dial, opening hours, interactive form)

## Development & Build Commands

```bash
# Install dependencies
npm install

# Run development server (http://localhost:3000)
npm run dev

# Run TypeScript check & production build
npm run build

# Start production server
npm run start

# Run linter
npm run lint
```

## Environment Variables

See `.env.example` for required EmailJS configuration variables:

```bash
EMAILJS_SERVICE_ID=service_uva_web
EMAILJS_TEMPLATE_ID=template_contact_form
EMAILJS_PUBLIC_KEY=your_emailjs_public_key
EMAILJS_ORIGIN=https://www.uvadrivingcourse.com
```
