# Pragha website

The Pragha website is built with Next.js App Router, React, TypeScript, and Tailwind CSS. It includes product pages, a contact form, and a Netlify Function for sending contact emails.

## Local development

Use Node.js 22 and npm. Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in a browser.

## Environment variables

Configure these values in a local `.env.local` file and in the Netlify site environment settings. Do not commit secret values.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_RECAPTCHA_SITE_KEY` | Public reCAPTCHA key used by the contact form |
| `RECAPTCHA_SECRET_KEY` | Server-only reCAPTCHA verification key |
| `RESEND_API_KEY` | Server-only Resend API key for contact email |
| `NEXT_PUBLIC_GA_ID` | Optional Google Analytics measurement ID |
| `NEXT_PUBLIC_CONTACT_ENDPOINT` | Optional contact endpoint override; set to `/.netlify/functions/send-email` to use the Netlify Function. Defaults to `/api/contact`. |

## Production checks

```bash
npm run lint
npx tsc --noEmit
npm run build
```

## Netlify deployment

Connect the repository to Netlify, use `npm run build` as the build command, and configure the environment variables above. The repository configures Netlify Functions in `netlify/functions`. Set `NEXT_PUBLIC_CONTACT_ENDPOINT` to `/.netlify/functions/send-email` when the contact form should call that function; otherwise, the Next.js `/api/contact` route is used.
