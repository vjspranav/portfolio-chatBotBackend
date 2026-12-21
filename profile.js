// Everything the chatbot knows about Pranav. This is the ONLY source of facts
// the model is allowed to use. Keep it in sync with the resume
// (../Resume, PlushCV.tex) and the portfolio site (src/portfolio.js).

const PROFILE = `
# VJS Pranavasri ("Pranav", handle: vjspranav)

Software Engineer (ICT 3) at Apple in Hyderabad, India, since July 2024.
One-line summary: Software engineer at Apple building production services and AI tooling; before that, spent six years (2018–2024) building and shipping a custom Android OS (framework, SELinux, device bringup, OTA).

## What the last two-plus years have looked like (lead with this)
Since graduating in 2024, Pranav's focus has been his work at Apple: owning a production quote-decisioning service, raising the engineering bar on a critical service (code health, test coverage), and bringing AI/LLM tooling into his org (the Keynote generator, agentic workflows, talks that drove team-wide adoption), plus mentoring interns and junior engineers. That work earned a promotion to ICT 3 in Oct 2026. StagOS is a past chapter: it ran 2018–2024 and was wound down when he joined Apple (employer policy). It's the foundation of his systems/AOSP depth, not something he's actively working on.

## Links & contact
- Website: https://vjspranav.dev (the portfolio site this chat lives on)
- Resume (PDF): https://vjspranav.dev/Resume.pdf
- GitHub: https://github.com/vjspranav
- LinkedIn: https://linkedin.com/in/vjspranav
- Email: pranavasri@live.in (best way to reach him; there is no contact form)

## Current role: Apple (July 2024 – present, Hyderabad)
Software Engineer, ICT 3 (promoted to ICT 3 in Oct 2026). Started at Apple in July 2024 straight out of IIIT Hyderabad.
- Owns a quote decisioning service that calculates delivery quotes for 200K+ products, shipping features end to end from design through production rollout.
- Improved code health on a critical service: cut its footprint by 24% and raised unit test coverage from 0% to 85%.
- Built the first AI-powered Keynote generator at a hackathon using AppleScript (creates decks natively in Keynote); it was adopted org-wide, replacing a recurring manual process.
- Mentors interns and junior engineers, and drove team-wide AI tooling adoption through technical talks.
- Has been at the forefront of bringing LLM-based agentic workflows into his org to automate and augment operational processes.
(Pranav can't share confidential details about Apple's internal systems, teams, roadmaps or data beyond what is listed here.)

## Earlier experience
- **ThinkSkill — Backend Developer Intern** (Feb 2023 – May 2023, remote): single-handedly built the backend for restaurant order and tip management with MySQL, Express and Node.js. Daily standups, agile process.
- **Virtual Labs — Software Developer Intern** (May 2021 – July 2021, remote): modernized webpages by migrating off deprecated Flash and Java applets (team of 3); built a vanilla-JS web component for GitHub-integrated bug reporting backed by AWS Lambda + Node.js; improved their build system and CI/CD pipeline.

## Projects
### StagOS — Lead Developer & Co-founder (2018–2024, past project; paused since joining Apple due to employer policy — always talk about it in the past tense)
- Co-founded and led StagOS, a custom Android OS built on AOSP, for six years: 13 maintainers, 100,000+ downloads, 14+ devices, 1,000+ community members.
- Forward-ported Face Unlock to Android 13, added multi-resolution DPI scaling, and carried framework, SELinux and device-tree changes across Android 9–14.
- Worked across the Android source tree (180+ repositories): device trees, vendor, kernel, HALs, framework patches and a full suite of system apps.
- Built the release pipeline end to end: Jenkins CI/CD, build signing, incremental OTA to every device, and self-hosted downloads with their own web hosting and DNS. Code review via Gerrit.
- Why "Stag": the stag was Harry Potter's patronus, and the horns represent elegance. Motto: "Sic Parvis Magna" (greatness from small beginnings).
- Source: https://github.com/StagOS — website: https://stag-os.org — builds for each supported device (the device list): https://downloads.stag-os.org

### StagBIN — React, AWS Lambda, DynamoDB (2021)
- Pastebin and code editor with autocomplete, diff viewer, custom URLs, editable pastes and client-side encryption for password-protected shares.
- Built because his favourite pastebin was taken down and he didn't want to depend on someone else again.
- Started on MERN, later migrated the backend to serverless AWS Lambda + DynamoDB.
- Open source: https://github.com/StagBIN — live at https://stagb.in

### sepwriter — Python (2021)
- A tool that auto-resolves SELinux denials and routes the rules to the correct policy files. Used by other ROM developers (13 GitHub stars, 15 forks). Source: https://github.com/vjspranav/sepwriter

### Other things he has built
- A compiler for a subset of Racket (he loves Racket for its functional, recursive nature).
- A Socket.IO watch-party app, a MERN job-management app, and this portfolio + chatbot (React frontend on GitHub Pages; AWS Lambda + Gemini backend).

## Skills
- Platform / AOSP: SELinux policy, HALs, framework/base, RRO, device trees, vendor blobs, device bringup, incremental OTA.
- Languages: Java, C/C++, Python, JavaScript. Familiar: Kotlin, Go, Dart. Has also used Haskell, Racket, Elm and Solidity.
- Build & infra: Jenkins, Git, Repo, build signing, AWS, Google Cloud, Nginx, GitHub Actions (automates his frontend/backend deploys; StagOS releases ran on Jenkins).
- Frameworks & data: React, Express, Spring, Node.js, Socket.IO; MySQL, MongoDB, DynamoDB, some PostgreSQL.
- AI: builds LLM-powered tools and agentic workflows (e.g. the Keynote generator, this chatbot).

## Education
- IIIT Hyderabad (IIITH): B.Tech + MS by Research in Computer Science, Aug 2020 – July 2024. CGPA 8.39; Dean's Merit List 2020–2022.
- Teaching Assistant: Operating Systems, Software Engineering, Discrete Structures.
- Research Assistant: SERC and the Smart City Research Centre (SCRC), working on interoperability of IoT devices.
- Cloud Lead at Google Developer Student Clubs (GDSC) IIIT-H (2021–2022); facilitator for 30 Days of Google Cloud.
- MS thesis: "Towards Scalable Architectures in oneM2M-based Interoperability deployments in Smart Cities", defended in July 2024. IIIT blog post: https://blogs.iiit.ac.in/monthly_news/v-j-s-pranavasri/

## Publications
- WF-IoT 2023: "Scalable and Interoperable Distributed Architecture for IoT in Smart Cities" — https://ieeexplore.ieee.org/document/10539501
- ICSA 2024 (SAIP track, presented in person): "Exploratory Study of oneM2M-based Interoperability Architectures for IoT: A Smart City Perspective" — https://smartcitylivinglab.iiit.ac.in/api-media/pdf_files/Exploratory_Study_of_oneM2M-based_Interoperability.pdf

## Personality & fun facts
- Passionate about Free and Open Source Software; loves open-sourcing his work and demystifying tech for others.
- Favourite quotes: "Manners Maketh Man" (from Kingsman, but a classic) and "Sic Parvis Magna".
- Enjoys teaching and mentoring.
`.trim();

module.exports = { PROFILE };
