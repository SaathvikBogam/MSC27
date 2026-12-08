# Model Solvay Conference 2027

Website for the Model Solvay Conference 2027 at IISER Bhopal, hosted by the Physics Club. The theme is Astro & Particle Physics.

The site is a static [Astro](https://astro.build) project, set up to deploy to GitHub Pages.

## Edit the conference

Copy, the timetable, announcements, team names, photographs, document links, and the Physics Club socials all live in [`src/data/site.ts`](src/data/site.ts).

- Rules and Guidelines, Registration and Solution Upload, Problem Statement, and Poster Presentation are linked from the home page. Set `externalUrl` on an item when the form or PDF is ready. Until then, the link stays on this site.
- Add a gallery photograph by placing the file in `public/gallery/` and appending `{ src, alt, caption }` to `gallery`. `src` is the path inside `public`, for example `gallery/opening.jpg`.
- Add a person by putting their name in the `people` array of the right team group.
- Footer links are the Physics Club’s public Instagram, LinkedIn, and club website.

## Local preview

```bash
npm install
npm run dev
```

Open http://localhost:4321/

## GitHub Pages

On a normal push, the site is published at `https://<github-username>.github.io/msc-2027/`.

1. Create a GitHub repository and push the `main` branch. The repository name can be `msc-2027` or something else.
2. In the repository, open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. The workflow in [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) builds the site and deploys it on every push to `main`.

During that build, Astro reads `GITHUB_REPOSITORY` and sets the site URL and base path. A repository named `<username>.github.io` is served from `/` instead of a subpath.

To preview the production base path on your machine:

```bash
GITHUB_REPOSITORY=your-user/msc-2027 GITHUB_ACTIONS=true npm run build
GITHUB_REPOSITORY=your-user/msc-2027 GITHUB_ACTIONS=true npm run preview
```

Then open http://localhost:4321/msc-2027/

