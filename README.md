<div align="center">

# Group 02 · Netlify Clone

### A film about a platform that deploys its own premiere

Presentation of **18 December 2026**: animated slides about our self-hosted deployment platform, told as a film studio.

<img src="docs/stats.svg" alt="17 slides, HTML with CSS and JavaScript, GSAP 3.12.5, static with no build needed, works offline" width="800">

<img src="docs/preview.jpg" alt="Slide 4: a hostile build tries five tricks and every one runs into a limit" width="800">

</div>

> [!IMPORTANT]
> **This is a copy, and it contains a typo on purpose.** The presentation comes from our team's project repository,
> `howest-ti-sep/group-02-netlify-clone` (private), where we build it for a **school assignment** at Howest.
> This public copy exists so that our platform has a repository to clone and deploy.
> It contains only the presentation, not the source code of the platform.
>
> **The typo:** the title of slide 12 (Live demo) reads *Live Dimi* here. During the talk we fix it, commit,
> push and deploy, and the slides on screen are replaced by the new version. The private repository has the correct title.
>
> **Team (Group 02):** [@jonas-lesage](https://github.com/jonas-lesage) ·
> [@LeventGov](https://github.com/LeventGov) · [@SeasonThapa](https://github.com/SeasonThapa) ·
> [@victoria-ghoos](https://github.com/victoria-ghoos)

---

## Contents

- [What is this?](#what-is-this)
- [Team](#team)
- [The slides](#the-slides)
- [The platform in one picture](#the-platform-in-one-picture)
- [Quick start](#quick-start)
- [Deploy it on our platform](#deploy-it-on-our-platform)
- [The live typo fix](#the-live-typo-fix)
- [Controls](#controls)
- [Project structure](#project-structure)
- [Credits and licenses](#credits-and-licenses)

## What is this?

Our group builds a **self-hosted Netlify clone**: you give it the URL of a Git repository, it builds the site in a
locked-down container and puts it live on its own subdomain.

This repository holds our presentation as a plain static website. The story is a film studio: a push is handing in the
script, a build is shooting and editing, going live is the premiere, and a container is a soundproof set.
That makes the repository two things at once:

| | |
| --- | --- |
| **The talk** | What the platform does, what you can already do with it, and what each of us researches for the bachelor thesis |
| **The demo** | A public repository that our platform clones and deploys, so the slides are served by the product they describe |

## Team

<table>
  <tr>
    <td width="50%"><a href="https://github.com/jonas-lesage"><img src="docs/team/jonas-lesage.svg" alt="Jonas Lesage on GitHub" width="100%"></a></td>
    <td width="50%"><a href="https://github.com/LeventGov"><img src="docs/team/leventgov.svg" alt="Levent Govaerts on GitHub" width="100%"></a></td>
  </tr>
  <tr>
    <td width="50%"><a href="https://github.com/SeasonThapa"><img src="docs/team/seasonthapa.svg" alt="Season Thapa on GitHub" width="100%"></a></td>
    <td width="50%"><a href="https://github.com/victoria-ghoos"><img src="docs/team/victoria-ghoos.svg" alt="Victoria Ghoos on GitHub" width="100%"></a></td>
  </tr>
</table>

| Member | GitHub | Bachelor thesis question |
| --- | --- | --- |
| **Jonas Lesage** | [@jonas-lesage](https://github.com/jonas-lesage) | **Build isolation:** what stops hostile builds? |
| **Levent Govaerts** | [@LeventGov](https://github.com/LeventGov) | **Modular monolith:** can the boundaries hold in one process? |
| **Season Thapa** | [@SeasonThapa](https://github.com/SeasonThapa) | **Queue:** does a deployment run once and never get lost? |
| **Victoria Ghoos** | [@victoria-ghoos](https://github.com/victoria-ghoos) | **Live switch:** can we switch versions without errors? |

## The slides

The four bachelor thesis topics sit next to the part of the platform they belong to, instead of at the end.

| # | Slide | The point |
| :-: | --- | --- |
| 1 | The Studio | Four people, one film: the cast and the rules of the set |
| 2 | What is Netlify? | A push becomes a live website on an address |
| 3 | What is a container? | A closed box on our machine, like a soundproof set |
| 4 | A hostile build | Five tricks from inside a build, each one stopped by a limit |
| 5 | Is a container a sandbox? | **BAP Jonas:** four ways to build the wall around a build |
| 6 | Node.js apps run too | A running app stays on air |
| 7 | What if the power cuts out? | **BAP Season:** pick up where we stopped |
| 8 | Who owns what | Your projects are yours |
| 9 | Four rooms, one building | **BAP Levent:** a modular monolith, with rooms that talk through a hatch |
| 10 | It has a face now | A dashboard and a command line |
| 11 | Since last week | Three things that are ready |
| 12 | Live demo | A real typo, fixed on our real site |
| 13 | Roll back | Back to a previous deployment |
| 14 | Switch the traffic, drop nothing | **BAP Victoria:** Caddy moves visitors from v1 to v2 |
| 15 | Watching the set | CPU and memory of every app |
| 16 | Coming soon | What we ship next |
| 17 | Thank you! | Four topics, one product, and questions |

Slides marked **BAP** show a research question that is not answered yet: they say so on the slide.

## The platform in one picture

<div align="center">
  <img src="docs/pipeline.svg" alt="From Git repository through API, queue, worker and isolated build to a live version; a failed build keeps the previous version live" width="800">
</div>

**Stack:** a .NET modular monolith, PostgreSQL 17, Docker build containers and Caddy as the proxy.

## Quick start

No install, no build. Clone and open `index.html` in a browser:

```bash
git clone https://github.com/LeventGov/group-02-presentation-2026-12-18.git
cd group-02-presentation-2026-12-18
```

Everything the deck needs, including the animation library and the fonts, is inside this folder.

## Deploy it on our platform

> [!NOTE]
> This needs the group's platform running locally. Its source is in a private team repository.

1. Start the platform and check that `http://platform.localhost/healthz` answers `Healthy`.
2. Open `http://platform.localhost`, register and log in.
3. In the dashboard, choose **New project** and fill in the repository URL
   `https://github.com/LeventGov/group-02-presentation-2026-12-18`.
4. Open the project and click **Deploy**.
5. When the deployment is live, open the printed URL.

Because `index.html` is in the root, the project needs no build command and no output directory.

## The live typo fix

This is the demo of slide 12:

1. Open the live site and show the title *Live Dimi*.
2. In `assets/js/demo.js`, change `Live Dimi` to `Live demo`, and do the same in `index.html`.
3. Commit and push to `main`.
4. Click **Deploy** in the dashboard. The old version stays online while the new one is built.
5. Reload the live site: the title now reads *Live demo*.

## Controls

| Key | Action |
| --- | --- |
| <kbd>→</kbd> / <kbd>Page Down</kbd> | Next slide |
| <kbd>←</kbd> / <kbd>Page Up</kbd> | Previous slide |
| <kbd>T</kbd> | Contents |
| <kbd>Space</kbd> | Pause or play |
| <kbd>R</kbd> | Replay the current slide |
| <kbd>C</kbd> | Cinema mode: the slides advance by themselves |
| <kbd>A</kbd> | Animations on or off |
| <kbd>Home</kbd> / <kbd>End</kbd> | First or last slide |

A refresh stays on the same slide.

## Project structure

```text
.
├── index.html          # the slides
├── assets/
│   ├── css/            # style
│   ├── js/             # slide engine, one script per slide, mascot, GSAP
│   └── fonts/          # Inter and JetBrains Mono, with their licenses
└── docs/
    ├── preview.jpg     # screenshot in this README
    ├── *.svg           # info tiles and pipeline drawing
    └── team/           # team cards
```

## Credits and licenses

| Component | License |
| --- | --- |
| [GSAP 3.12.5](https://gsap.com) | [GreenSock standard license](https://gsap.com/standard-license) |
| [Inter](https://github.com/rsms/inter) | [SIL Open Font License](assets/fonts/OFL-Inter.txt) |
| [JetBrains Mono](https://github.com/JetBrains/JetBrainsMono) | [SIL Open Font License](assets/fonts/OFL-JetBrainsMono.txt) |

The team cards are based on cards made with [GitSkins](https://www.gitskins.com/) from public GitHub profile data.

<div align="center">

---

Made by **Group 02**: Jonas · Levent · Season · Victoria

</div>
