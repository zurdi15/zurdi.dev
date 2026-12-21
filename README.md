<p align="center">
  <img src="public/favicon.svg" width="96" alt="zurdi.dev logo" />
</p>

<h1 align="center">zurdi.dev</h1>

<p align="center">
  My personal website.
</p>

zurdi.dev is my portfolio: who I am, the experience behind it, the projects I build and the
self-hosted apps of my ecosystem, each one with its screenshots. It is a static Nuxt site with
Vuetify, in English and Spanish, live at [zurdi.dev](https://zurdi.dev).

## Screenshots

<p align="center">
  <img src="docs/screenshots/home.png" alt="zurdi.dev: profile card, introduction and section navigation" width="100%" />
</p>

<table align="center">
  <tr>
    <td align="center" width="50%"><img src="docs/screenshots/ecosystem.png" alt="The ecosystem section: every app with its screenshots" /><br /><sub>Ecosystem</sub></td>
    <td align="center" width="50%"><img src="docs/screenshots/resume.png" alt="Experience and education as a timeline" /><br /><sub>Resume</sub></td>
  </tr>
</table>

## Development

```bash
npm install
npm run dev
```

The site is generated statically for Cloudflare Pages using the Node version in
`.node-version`. Use `npm run generate` with `.output/public` as the build output
directory.

RomM statistics are fetched in the browser. Docker Hub downloads come from
Shields.io because the Docker Hub API does not allow browser cross-origin
requests; its count is rounded and cached by Shields.io.
