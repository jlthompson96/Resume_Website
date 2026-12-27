<p align="center">
  <img src="docs/assets/banner.svg" alt="Joey Thompson — Senior Software Engineer, Tech Enthusiast, Fraud Technology. A cyberpunk resume site" width="100%">
</p>

<p align="center">
  <a href="https://josephlthompson.com"><img src="https://img.shields.io/badge/live-josephlthompson.com-00e5ff?style=for-the-badge&logo=googlechrome&logoColor=white&labelColor=0a0e17" alt="Live at josephlthompson.com"></a>
  <img src="https://img.shields.io/badge/React-19-00e5ff?style=for-the-badge&logo=react&logoColor=white&labelColor=0a0e17" alt="React 19">
  <img src="https://img.shields.io/badge/MUI-7-00e5ff?style=for-the-badge&logo=mui&logoColor=white&labelColor=0a0e17" alt="MUI 7">
  <img src="https://img.shields.io/badge/Vite-7-ff00e4?style=for-the-badge&logo=vite&logoColor=white&labelColor=0a0e17" alt="Vite 7">
  <img src="https://img.shields.io/badge/EmailJS-contact-ff00e4?style=for-the-badge&labelColor=0a0e17" alt="EmailJS contact form">
  <img src="https://img.shields.io/badge/font-Orbitron-ff00e4?style=for-the-badge&labelColor=0a0e17" alt="Orbitron font">
</p>

# Cyber Portfolio

My resume, reimagined as a cyberpunk terminal. Neon cyan and magenta on a deep-space background, Orbitron headings that flicker like a failing sign, and glowing cards that lift on hover. It covers my skills, certifications, experience, education and projects. You can download the resume as PDF or Word, or send me a message straight from the page.

**Live site:** https://josephlthompson.com

<p align="center">
  <img src="docs/assets/screenshots/home.png" alt="Header: Joey Thompson in neon, the title line and the Download Resume button, under a navigation bar" width="100%">
</p>

## Sections

<p align="center">
  <img src="docs/assets/sections.svg" alt="Site sections: Header, Skills Interface, Certification Vault, Experience Matrix, Knowledge Core, Project Grid, Transmission Hub and Neural Network" width="100%">
</p>

- **Header.** My name in flickering neon, my title, and a **Download Resume** menu offering the PDF or the Word document.
- **Skills Interface.** Gradient chips with brand icons for Java, React.js, Spring, Oracle DB, MongoDB, Kubernetes, OpenShift, Jenkins, GitHub Actions, Harness, Splunk and Generative AI. Each chip has a tooltip and links to that technology's docs.
- **Certification Vault.** Certifications with a link to each credential. Currently Microsoft Certified: Azure Fundamentals (AZ-900).
- **Experience Matrix.** Every role, grouped by company, with dates and highlights: Wells Fargo (Senior Software Engineer, Software Engineer, Technology Analyst) and Greenway Chemical Systems & Services (IT Systems Administrator).
- **Knowledge Core.** B.A. in Computer Science from UNC Charlotte, including the 9erPark capstone.
- **Project Grid.** Glowing cards for ATLAS, HolocronAI, Space Exploration, 9erPark and BullRun, each with its tech stack and a GitHub link.
- **Transmission Hub.** A contact form that emails me directly through EmailJS. No backend needed.
- **Neural Network.** LinkedIn and GitHub.

A sticky navigation bar jumps to any section and highlights the section currently in view. On phones it collapses into a slide-out drawer.

**Recruiter Mode** switches the page to a high-contrast professional layout with no neon flicker or pulse. The choice is saved in the browser. **UI sounds** are off by default; turn them on from the navigation bar for subtle hover and click tones. Printing or saving as PDF uses a clean, ink-friendly layout that hides the nav bar, contact form, and decorative backgrounds.

## Screenshots

<table>
  <tr>
    <td width="50%"><img src="docs/assets/screenshots/skills-certs.png" alt="Skills Interface chips and the Certification Vault"></td>
    <td width="50%"><img src="docs/assets/screenshots/projects.png" alt="Project Grid with ATLAS, HolocronAI, Space Exploration, 9erPark and BullRun cards"></td>
  </tr>
  <tr>
    <td align="center"><b>Skills Interface</b> and <b>Certification Vault</b></td>
    <td align="center"><b>Project Grid</b></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/assets/screenshots/experience.png" alt="Experience Matrix showing the Wells Fargo Senior Software Engineer role"></td>
    <td width="50%"><img src="docs/assets/screenshots/contact.png" alt="Transmission Hub contact form and Neural Network social links"></td>
  </tr>
  <tr>
    <td align="center"><b>Experience Matrix</b></td>
    <td align="center"><b>Transmission Hub</b> and <b>Neural Network</b></td>
  </tr>
</table>

<p align="center">
  <img src="docs/assets/screenshots/mobile.png" alt="The site on a phone, with the navigation collapsed into a menu button" width="300">
  <br><sub>On a phone.</sub>
</p>

## How it's built

One page, bundled with Vite. `App.js` sets up the MUI theme and stacks the sections, each with an anchor the navigation scrolls to. All the resume content (roles, projects, education, certifications) lives in `src/data.js`, so updating the resume means editing one file.

```mermaid
flowchart TD
    D[("src/data.js<br/>experiences · projects<br/>education · certifications")]
    T["MUI theme<br/>Cyberpunk or Recruiter Mode"]
    App["App.js"] --> Nav["Navigation<br/>sticky bar · mobile drawer<br/>Recruiter Mode · UI sounds"]
    App --> H["Header<br/>Download Resume ▾"]
    App --> S["Skills Interface"]
    App --> C["Certification Vault"]
    App --> E["Experience Matrix"]
    App --> K["Knowledge Core"]
    App --> P["Project Grid"]
    App --> X["Transmission Hub"]
    App --> N["Neural Network"]
    T -.-> App
    D --> C & E & K & P
    H -- "PDF / DOCX" --> PUB["public/Joseph_Thompson_Resume.*"]
    X -- "emailjs.send()" --> EJ["📨 EmailJS → my inbox"]
```

### The look

| Token | Value | Used for |
| --- | --- | --- |
| Primary | `#00e5ff` neon cyan | Card borders and glow, links, icons |
| Secondary | `#ff00e4` neon magenta | Section headings, accents |
| Background | `#0a0e17` / paper `#1a2332` | Page and cards |
| Headings | Orbitron | Name, section titles |
| Body | Roboto Mono | Everything you read |

Buttons use a cyan-to-magenta gradient that reverses on hover. The background pulses, and the name flickers (`pulse` and `flicker` keyframes in `src/index.css`). Recruiter Mode replaces that palette with navy, white, and clear borders. Motion is skipped automatically when the browser requests reduced motion.

## Getting started

```bash
git clone https://github.com/jlthompson96/Resume_Website.git
cd Resume_Website
npm install
npm start
```

Open http://localhost:5173.

To change the content, edit `src/data.js`. To swap the downloadable resume, replace `public/Joseph_Thompson_Resume.pdf` and `.docx`. The contact form's EmailJS service, template and public key are in `src/components/Contact.js`.

## Scripts

| Command | Description |
| --- | --- |
| `npm start` | Start the Vite dev server on port 5173 |
| `npm run build` | Build for production into `dist/` |
| `npm run preview` | Preview the production build |
| `npm test` | Run tests once with Vitest |
| `npm run lint` | Lint the project with ESLint |

## Project structure

```
index.html                 # Vite entry HTML
public/
└── Joseph_Thompson_Resume.pdf / .docx   # Download Resume targets
src/
├── App.js               # Theme, Recruiter Mode, and section layout
├── data.js              # Resume content: experience, projects, education, certifications
├── index.css            # Theme tokens, pulse, flicker, print, and reveal styles
└── components/
    ├── Navigation.js    # Sticky nav, active section, Recruiter Mode, UI sounds
    ├── Header.js        # Name, title, resume download menu
    ├── Skills.js        # Skills Interface
    ├── Certifications.js
    ├── Experience.js
    ├── Education.js
    ├── Projects.js
    ├── Contact.js       # Transmission Hub (EmailJS)
    └── SocialLinks.js   # Neural Network
```

## Acknowledgments

- Built with ❤️ and caffeine by Joey Thompson.
- Initial code structure generated with xAI's Grok.
- Inspired by cyberpunk aesthetics and sci-fi dreams.
