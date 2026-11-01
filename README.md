<div align="center">

<a href="https://tick.company/founders/"><img src="assets/screenshots/hub.jpg" alt="TICK Group Founders: two portfolio worlds side by side, a pastel candy world for Ruqia Enayat and a neon night city for Parsa Esmaeili" width="100%"></a>

# TICK Group · Founders

### Two founders. Two worlds. Pick one and start driving.

Drivable 3D portfolio websites for **Ruqia Enayat** and **Parsa Esmaeili**, the founders of [TICK Group](https://tick.company).<br>
Instead of scrolling a CV, you take a car out for a spin and drive into each part of our story.

[![Live site](https://img.shields.io/badge/live-tick.company%2Ffounders-16b35e?style=for-the-badge)](https://tick.company/founders/)
[![GitHub Pages](https://img.shields.io/badge/mirror-GitHub_Pages-222222?style=for-the-badge&logo=github)](https://iamruqia.github.io/tick-founders/)
[![Three.js](https://img.shields.io/badge/three.js-r128-000000?style=for-the-badge&logo=three.js&logoColor=white)](https://threejs.org)
[![No build step](https://img.shields.io/badge/build_step-none-ff6fa8?style=for-the-badge)](#run-it-locally)
[![License: MIT](https://img.shields.io/badge/license-MIT-2f7bff?style=for-the-badge)](LICENSE)

**[🌸 Drive Ruqia's world](https://tick.company/founders/ruqia-enayat/)**  ·  **[🌃 Drive Parsa's city](https://tick.company/founders/parsa-esmaeili/)**  ·  **[🏁 Founders page](https://tick.company/founders/)**

</div>

---

## ✨ What it is

Most portfolios are a page you read. These are places you **visit**.

Each founder has a small open world rendered in real time in the browser. You drive around it, and when you roll into one of the glowing circles, a card opens with part of that person's story: about, experience or education, projects, skills and contact. Along the way there are things to play with, hidden stars to collect, and a race against the other founder's car.

The two worlds are connected. Each one has a **portal gate** that drives you straight into your co-founder's world, so the two sites work as one experience while still standing on their own. That makes them easy to share separately in our profiles, CVs and bios.

<table>
<tr>
<td width="50%" valign="top">

### 🌸 Ruqia Enayat
**UI/UX & Product Designer · Founder**

A soft pastel **candy world** that never ends. You drive a **pink G-Wagon** past voxel letters, cotton-candy trees, lollipops and gumdrops.

- 🎳 A bowling alley where the car is the ball
- 🛹 A jump ramp, balloons to pop and confetti
- 🎨 A paint shop to recolor the G-Wagon
- ⭐ Five hidden secrets to find
- 🏁 Race Parsa's blue supercar

**[Enter Ruqia's world →](https://tick.company/founders/ruqia-enayat/)**

</td>
<td width="50%" valign="top">

### 🌃 Parsa Esmaeili
**AI & Automation Engineer · Founder**

A rain-soaked **neon city** at night. You drive a **blue supercar** between glowing towers, neon signs and street lamps.

- 🌧️ Rain with splashes on wet, reflective asphalt
- 💨 A drift plaza and light trails behind the car
- 🌅 A city that switches from night to day
- ⭐ Five hidden stars to find
- 🏁 Race Ruqia's pink G-Wagon

**[Enter Parsa's city →](https://tick.company/founders/parsa-esmaeili/)**

</td>
</tr>
<tr>
<td><img src="assets/screenshots/ruqia-enayat-drive.jpg" alt="The pink G-Wagon driving through the pastel candy world next to the bowling alley"></td>
<td><img src="assets/screenshots/parsa-esmaeili-drive.jpg" alt="The blue supercar driving through the rainy neon city next to the RACE pad"></td>
</tr>
</table>

---

## 🎮 How to play

| | Ruqia's world | Parsa's city |
|---|---|---|
| **Drive** | `W` `A` `S` `D` or arrow keys | `W` `A` `S` `D` or arrow keys |
| **Brake** | `Space` | `Space` |
| **Boost** | `Shift` | — |
| **Horn** | `H` | — |
| **Map** | `M` | `M` |
| **Reset the car** | `R` | `R` |
| **Race** | Drive onto the gold **RACE** pad | Drive onto the gold **RACE** pad |
| **Phone & tablet** | On-screen joystick with brake, boost and horn buttons | On-screen joystick with a brake button |

Open the **map** at any time to jump straight to a section. It also shows which hidden stars you've already found.

<div align="center">
<img src="assets/screenshots/ruqia-enayat-map.jpg" alt="The island map in Ruqia's world, with every section and a list of places to jump to" width="80%">
</div>

### 🖼️ Gallery

<table>
<tr>
<td width="40%"><img src="assets/screenshots/ruqia-enayat-intro.jpg" alt="Ruqia's welcome screen over the candy world"></td>
<td width="10%"><img src="assets/screenshots/ruqia-enayat-phone.jpg" alt="Ruqia's world on a phone"></td>
<td width="40%"><img src="assets/screenshots/parsa-esmaeili-intro.jpg" alt="Parsa's welcome screen over the neon city"></td>
<td width="10%"><img src="assets/screenshots/parsa-esmaeili-phone.jpg" alt="Parsa's city on a phone"></td>
</tr>
<tr>
<td align="center" colspan="2"><sub>Ruqia's world on desktop and phone</sub></td>
<td align="center" colspan="2"><sub>Parsa's city on desktop and phone</sub></td>
</tr>
</table>

---

## 🛠️ How it's built

These sites are written by hand in plain HTML, CSS and JavaScript, with **[Three.js](https://threejs.org)** for the 3D. There is no framework, no bundler and no build step. That was a deliberate choice, and it shapes everything below.

### Everything is generated in code

There isn't a single 3D model file, image file or audio file in the worlds. All of it is created when the page loads:

- **🧱 Every 3D object is built from code.** The cars, buildings, trees, lollipops, bowling pins, street lamps, ramps and the big voxel letters spelling each name are all assembled from simple shapes in JavaScript. No downloads are needed.
- **🖌️ Every texture is painted on a canvas.** The wet asphalt with its lane markings, building windows, neon signs, the words written on the ground and the glowing floor pads are drawn on HTML canvases and turned into textures.
- **🎵 Every sound is synthesized.** The engine hum that follows your speed, the horn, collisions, coins, countdown beeps, the race fanfare, the rain and the background music are all made live with the **Web Audio API** using oscillators, filters, noise and reverb. There isn't a single MP3.

So each world is **one self-contained HTML file of about 120 KB**, smaller than a typical hero photo, and the whole experience starts quickly even on a slow connection.

### A small game engine in each file

Each page carries its own tiny engine, organized into clearly separated sections:

```mermaid
flowchart LR
    I[Input<br/>keyboard · joystick] --> P[Arcade physics<br/>speed · steering · drift]
    P --> C[Collisions<br/>walls · pushable boxes · pins]
    C --> Z[Zones<br/>section cards · race pad · gate]
    Z --> R[Render<br/>Three.js scene · camera follow]
    R --> A[Audio<br/>engine pitch · effects · music]
    A --> L((Main loop<br/>requestAnimationFrame))
    L --> I
```

- **Arcade car physics.** Acceleration, braking, steering that depends on speed and drift grip are all tuned by hand. That's what makes the cars fun to throw around corners rather than realistic and stiff.
- **Collision system.** Lightweight circle and box colliders keep the car out of buildings. Loose boxes and bowling pins get knocked around when you hit them.
- **Race mode with a computer rival.** The RACE pad loads a separate 2-lap track built the first time you race. It has a countdown, gates to pass through, coins to collect and a rival car driven by the computer: Ruqia races Parsa's supercar, and Parsa races Ruqia's G-Wagon. Your best time is saved.
- **Day and night.** The lighting, sky, fog and glow are re-tuned live when the time of day changes.
- **A live mini-map.** It is drawn from the same layout data as the 3D world, so the map can never fall out of date with the scene.

### Built for everyone, on every screen

- **📱 Works on phones.** Touch controls appear automatically on touch screens, and the layout respects notches and rounded corners (`safe-area-inset`).
- **⚡ Kind to batteries.** The pixel ratio is capped at 2× so high-density phones don't render more pixels than anyone can see.
- **♿ Respects motion settings.** Visitors who turn on *reduce motion* in their system settings get calmer animations (`prefers-reduced-motion`).
- **🔇 Sound is opt-in.** Music and sound effects each have their own switch, and nothing plays until the visitor chooses to start.
- **💾 Remembers you.** Found stars, best race times, the coins you've collected and your chosen car color are kept in the visitor's own browser, and never sent anywhere. Saving is wrapped safely, so the page still works in private browsing where storage is blocked.
- **🧼 Clean, contained code.** Each world runs in strict mode inside its own scope, so nothing leaks into the global page, and every section of the code is labelled.
- **🔗 Shareable.** Each page has its own title, description and Open Graph tags, so links look good in messages and on social media.

### Checked on every push

A small dependency-free script ([`scripts/check.mjs`](scripts/check.mjs)) runs in GitHub Actions on every push and pull request. It confirms that:

- every page's JavaScript compiles,
- every page has its language, viewport, title and description set,
- every link between the pages points to a page that exists.

---

## 📁 Project structure

```
tick-founders/
├── index.html                  # Founders page: both worlds side by side
├── ruqia-enayat/
│   └── index.html              # Ruqia's candy world (one self-contained file)
├── parsa-esmaeili/
│   └── index.html              # Parsa's neon city (one self-contained file)
├── assets/screenshots/         # Images used in this README
├── scripts/check.mjs           # Quality checks, run in CI
├── .github/workflows/check.yml # Runs the checks on every push
├── package.json                # npm start / npm run check
└── LICENSE
```

Each world's single file reads from top to bottom like a book: **styles → page layout → setup → audio → scene → world building → car → particles → input → race mode → day and night → map → physics → main loop**. Every section is marked with a clear comment banner, so you can jump straight to the part you want.

---

## 🚀 Run it locally

The sites are static files, so any web server works. You only need [Node.js](https://nodejs.org) 18 or newer.

```bash
git clone https://github.com/iamRuqia/tick-founders.git
cd tick-founders
npm start          # serves the folder at http://localhost:8080
npm run check      # runs the same checks as CI
```

Prefer Python? `python3 -m http.server 8080` from the project folder works just as well.

> **Tip:** Open the pages through a local server rather than double-clicking the file, so the links between the worlds work exactly as they do online.

---

## 🌍 Deploy

The live version runs at **[tick.company/founders](https://tick.company/founders/)**, with a mirror on GitHub Pages at **[iamruqia.github.io/tick-founders](https://iamruqia.github.io/tick-founders/)** that updates automatically on every push to `main`. Because the project is just static files, it can be hosted almost anywhere:

- **Any web host (cPanel, DirectAdmin, FTP):** upload the repo's contents into a `founders` folder inside `public_html`.
- **GitHub Pages:** in the repo's **Settings → Pages**, choose *Deploy from a branch*, select `main` and `/ (root)`, and save. (The `.nojekyll` file tells Pages to serve the files exactly as they are.)
- **Netlify, Vercel or Cloudflare Pages:** import the repo, leave the build command empty and set the output folder to `/`.

All links between the pages are relative, so the sites work the same at the root of a domain or inside any sub-folder.

---

## 👩‍💻👨‍💻 Made by

<table>
<tr>
<td align="center" width="50%">

**Ruqia Enayat**<br>
UI/UX & Product Designer · Founder of TICK Group<br>
[Portfolio](https://tick.company/founders/ruqia-enayat/) · [GitHub](https://github.com/iamRuqia) · [Instagram](https://www.instagram.com/mounes.en) · [Telegram](https://t.me/mounnees)

</td>
<td align="center" width="50%">

**Parsa Esmaeili**<br>
AI & Automation Engineer · Founder of TICK Group<br>
[Portfolio](https://tick.company/founders/parsa-esmaeili/) · [GitHub](https://github.com/parsa83esmaeili) · [Instagram](https://www.instagram.com/_parsa_esmaeili)

</td>
</tr>
</table>

Inspired by the playful spirit of [Bruno Simon's](https://bruno-simon.com) driving portfolio. Built with [Three.js](https://threejs.org), the Web Audio API and fonts from [Google Fonts](https://fonts.google.com).

## 📄 License

The **code** is released under the [MIT License](LICENSE). You're welcome to learn from it and build your own world with it. The personal content (names, biographies, CVs and contact details) and the TICK Group name and logo are not covered by the license, so please swap in your own.

<div align="center">
<br>
<sub>Made with care by the founders of <a href="https://tick.company">TICK Group</a>.</sub>
</div>
