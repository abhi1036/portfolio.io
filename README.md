# Abhishek Gadekar — Cloud Engineer Portfolio

A minimal, multi-page portfolio built with React, Vite, Tailwind CSS, React Router and Framer Motion.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Production build

```bash
npm run build
npm run preview
```

## Before publishing

Update the following placeholders and verify every claim:

1. `src/data/profile.js` — email, LinkedIn, GitHub and resume URL.
2. `src/data/projects.js` — add the final public repository URLs and screenshots.
3. Add your resume PDF at `public/Abhishek-Gadekar-Resume.pdf`.
4. Add project screenshots under `public/images/` and update the image paths in `projects.js`.
5. Add verified certification names, issuers and credential links in `src/data/profile.js`.

## Deployment

Import the repository into Vercel. The default Vite build settings are:

- Build command: `npm run build`
- Output directory: `dist`

For a Vercel deployment, the included `vercel.json` rewrites application routes to `index.html`.

## Project notes

The AWS Two-Tier Web & Database Server entry describes the working architecture discussed for this portfolio: public Apache/PHP web EC2, private MySQL 8.4 database EC2, VPC networking, NAT Gateway, security-group-restricted TCP 3306, and a host-restricted read-only database account.

The linked `linux-web-db-project` repository is a reference implementation, not necessarily your own repository. Replace the project link with your own public repository when it is ready.
