<div align="center">

<img src="assets/banner.svg" alt="Pine Hills Campus" width="100%" />

# Pine Hills Campus

> School prospectus website — admissions, academics, campus life

![Next.js](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js) ![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178c6?style=for-the-badge&logo=typescript&logoColor=white) ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06b6d4?style=for-the-badge&logo=tailwindcss&logoColor=white) ![License](https://img.shields.io/badge/License-MIT-22c55e?style=for-the-badge) ![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?style=for-the-badge&logo=vercel)

</div>

<div align="center">

### Live demo

**[Open the live site here](https://pinehills-kappa.vercel.app)**

</div>

## About

The Pine Hills Campus school website: a cinematic single-page prospectus with loading screen, custom cursor, smooth scrolling and sections for academics, admissions, faculty, facilities, BISE boards, results, scholarships and more.

## Features

- Cinematic loading screen & custom cursor
- Smooth-scroll single-page router
- Academics, admissions & apply form
- BISE boards & board results section
- Faculty, facilities, virtual tour & gallery
- FAQs, testimonials and student toolkit

## Tech stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 · TypeScript · Tailwind CSS · Framer-style motion |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS |
| Hosting | Vercel |

## Getting started

```bash
# clone
git clone https://github.com/Muhammad-Whiz/pinehills-website.git
cd pinehills-website

# install
npm install

# run the dev server
npm run dev

# production build
npm run build
```

## Environment

No real credentials are stored in this repository. If the app needs environment
variables, create a `.env` with your own values (see `prisma/schema.prisma`
for the expected `DATABASE_URL` shape).

## Project structure

```
pinehills-website/
├── src/            # application source (Next.js App Router)
├── public/         # static assets
├── assets/         # README banner
├── package.json
├── prisma/         # database schema
└── README.md
```

## License

Released under the [MIT License](LICENSE).

---

<div align="center">

Built by **[Muhammad Hammad](https://github.com/Muhammad-Whiz)** · Islamabad / Abbottabad, Pakistan

</div>
