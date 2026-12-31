# Thapendra Donepudi

An interactive portfolio of AI, robotics, and web engineering projects. Pip guides visitors through the work, reacts to the stack challenge, and recommends a lab based on the current visit.

## Run locally

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

## Update the site

- Edit the bio, projects, skills, and lab entries in `src/data`.
- Change Pip’s cues in `src/data/guide.ts` and accessories in `src/components/Pip.tsx`.
- Keep optimized images, demo footage, and local fonts in `public`.

The inquiry form opens the visitor’s email client. The site requires no API keys.

## Production

Run `npm run lint`, then `npm run build`. Vite writes the site to `dist`. Use `npm run preview` to check the production build locally. Vercel serves the React Router paths using the rewrites in `vercel.json`.

## Credits

This project started from [Rajesh Chityal’s portfolio](https://github.com/raxx21/rajesh-portfolio). See the [MIT license](LICENSE) and the font licenses in `public/fonts`.
