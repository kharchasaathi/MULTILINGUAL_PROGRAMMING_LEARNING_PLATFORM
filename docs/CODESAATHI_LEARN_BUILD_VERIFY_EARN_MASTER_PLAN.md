# CodeSaathi — Learn, Build, Verify & Earn

> **Current canonical roadmap (31 Dec 2026):** [CodeSaathi Unified Master Roadmap](CODESAATHI_UNIFIED_MASTER_ROADMAP.md). It consolidates the earlier phase/task IDs, live evidence, content expansion, Build/Verify/Earn and the owner's ₹50/month, 3-day trial decision. Treat older prices and status snapshots below as historical; use the unified roadmap for active work. No payment or AI service is activated by this note.

**Version:** 1.0 | **Recorded:** 2026-12-31  
**Status:** Owner-requested strategic direction; implementation roadmap, not proof of implemented features  
**Repository:** `kharchasaathi/MULTILINGUAL_PROGRAMMING_LEARNING_PLATFORM`  
**Production branch:** `release/v1-frontend`  
**Product promise:** Don't just learn programming. Learn how to build, prove your skills, and earn.

> Future development sessions: read this document together with [the master project roadmap](PROJECT_MASTER_STRUCTURE.md) and the [existing product design and learning experience specification](https://github.com/kharchasaathi/MULTILINGUAL_PROGRAMMING_LEARNING_PLATFORM/blob/release/v1-frontend/docs/PRODUCT_DESIGN_AND_LEARNING_EXPERIENCE_SPEC.md). Preserve all existing lessons, lesson IDs, curriculum paths, multilingual architecture, validated runtimes, progress records, and previously agreed quality gates. Do not restart CodeSaathi. Treat this as the expansion direction, not permission to immediately implement every feature, purchase infrastructure, merge an unrelated course PR, or deploy to production.

## 1. Why the product must evolve in the AI era

AI can already explain concepts, generate examples, write application code, and help debug. Charging only for information that a learner can ask an AI to produce is a weak long-term differentiator. Continue building original, high-quality courses; they are the knowledge foundation. Add practical experience, independently verified skills, accountable project workflows, real opportunities, and trusted client relationships. AI is a study and professional tool, not a substitute for understanding or proof of competence.

The defensible value is not a promise that AI can never solve a task. It is a system that measures whether a particular person can understand, test, maintain, adapt, and safely deliver work, and connects that verified person to real opportunities.

```mermaid
flowchart TD
    A["Programming Academy<br/>Structured lessons & fundamentals"] --> B["Build Academy<br/>Projects linked to lessons"]
    B --> C["Virtual Software Company<br/>Client tasks, bugs, GitHub, deadlines"]
    C --> D["Skill Verification<br/>Tests, explanations, live defence"]
    D --> E["Skill Passport & Rankings"]
    E --> F["Freelancing & Hiring Marketplace"]
    B --> G["Technical Labs"]
    G --> D
    H["AI assistance<br/>Permitted according to mode"] -.-> B
    H -.-> C
```

## 2. Two connected learning paths

### Programming Academy — Learn by Language

Maintain existing courses and original examples, explain/practise/assessment sections, source-coverage audits, language-appropriate explanations, and real code execution where supported. Keep the approved English-first content workflow and multilingual expansion (English + 22 scheduled Indian languages; expose only actually available locales). Preserve technical keywords, code, IDs, and expected outputs across translation. Do not label drafts as reviewed, validated or deployed.

### Build Academy — Learn by Building

Provide a separate project/domain catalogue headed **What do you want to build?** A beginner starts from an outcome rather than having to guess which language or framework is necessary. Every technical work topic must identify:
- What is being built, what it does, prerequisites, difficulty, expected time, stack choices and why each is used.
- A logical step-by-step build guide, expected artifacts/screenshots/output after each step, original examples, implementation guidance, common errors, safe testing, and acceptance criteria.
- Exact existing lesson IDs and clickable lesson links for the knowledge necessary at each step (e.g., an actual chapter/lesson 3.2 only after verifying the curriculum). Distinguish required, optional and alternative prerequisites. Never invent lesson IDs or imply missing content already exists.
- What else can be built using the skills, progression to the next project, and relevant domain or career paths.
- Starter repository/assets, checkpoints and validation instructions where appropriate; record versions and runtime compatibility.

Keep the **build guide** separate from the underlying **knowledge lesson**, linked both ways. A lesson should also display a section such as **What can you build with this knowledge?**, showing related project cards and the specific role of that concept. For example, JavaScript events support a calculator, to-do app, registration form and quiz. Do not duplicate lesson prose in projects when a canonical link is sufficient.

### Example: Build your first website

This is an illustrative mapping, not a claim about existing topic IDs. Replace concept labels with verified curriculum IDs during implementation.

| Step | Build action | Required knowledge lesson(s) | Observable output |
|---|---|---|---|
| 1 | Plan requirements and create page structure | Web fundamentals; HTML elements/document structure | Structured HTML page |
| 2 | Add navigation and content | HTML links, lists, semantics, accessibility | Working navigation |
| 3 | Design responsive layout | CSS box model, Flexbox, Grid, media queries | Mobile and desktop layout |
| 4 | Style colors and typography | CSS colors, fonts, contrast | Styled accessible UI |
| 5 | Add interactive controls | JavaScript functions, DOM and events | Working interactions |
| 6 | Create a registration form | HTML forms and JS validation | Validated form (not real authentication) |
| 7 | Connect to backend | HTTP, APIs, backend fundamentals | Client-server interaction |
| 8 | Persist data | Database and SQL fundamentals | Correct persistent records |
| 9 | Protect accounts/data | Authentication, authorization, input validation | Protected, tested access |
| 10 | Test, version, publish | Git/GitHub, testing, hosting, DNS and HTTPS | Verified live site when approved |

Each domain must show learning trees (e.g., Website > Frontend: HTML/CSS/JS, then TypeScript/frameworks; Backend: Node.js/Python/PHP/Java/C# alternatives; Database: SQL or suitable alternatives; authentication, security, testing, deployment). Explain which technologies are alternatives, not mandatory to learn all at once.

### Mapping model and validation

Plan a separate, versioned mapping catalogue with stable project/step IDs; each step references canonical lesson IDs, locale fallback, dependency type, expected artifact, and validation criteria. A generated reverse index provides lesson-to-build references. Before publishing: validate IDs and routes, references to real registered lessons, prerequisite ordering/cycles, locale fallbacks, links, missing lessons, and responsive rendering. Do not change existing lesson schema or paths without a reviewed migration; a separate catalogue is preferable for the pilot. Show missing content as planned rather than broken links.

## 3. Build domains — 20-category long-term catalogue

These are proposed domain areas, not claims of course availability; start with Website Development as an end-to-end pilot.

| Domain | Representative knowledge/technology | Example builds |
|---|---|---|
| Website Development | HTML, CSS, JavaScript, TypeScript, React/Vue/Angular, APIs, backend alternatives, databases, auth, deployment | Portfolio, business website, e-commerce, SaaS, booking |
| Mobile App Development | Kotlin/Java, Swift/SwiftUI, Flutter/Dart or React Native, SQLite, APIs, publishing | Expense tracker, attendance, shopping, business apps |
| Game Development | Canvas/JS, Godot/GDScript, Unity/C#, Unreal/C++, math, physics, multiplayer | Original puzzle, racing, 2D and 3D games |
| AI & Machine Learning | Python, statistics, linear algebra, NumPy/Pandas, scikit-learn, PyTorch/TensorFlow, LLMs, RAG, evaluation | Chatbot, recommendation, vision, document analysis |
| Ethical Hacking & Cybersecurity | Networking, Linux/Windows, Python/Bash, web security, cryptography, secure coding, monitoring, ethics | Authorized isolated CTFs, vulnerability fixes, defensive security labs |
| Robotics & Embedded Systems | C/C++, MicroPython, Arduino, ESP32, Raspberry Pi, sensors, motors | Smart irrigation, sensor monitoring, robots |
| Desktop Software | C#, Java, Python, C++, UI frameworks | POS, billing, desktop tools |
| Database Engineering | SQL, PostgreSQL, MySQL, data modelling, transactions | Reliable business databases |
| Data Science | Python, R, statistics | Forecasting and data models |
| Data Analytics | Excel, SQL, BI tools | Reports, dashboards |
| Cloud Computing | Cloud fundamentals, AWS/Azure/GCP alternatives | Cloud-hosted applications |
| DevOps | Linux, containers, Docker, GitHub Actions | CI/CD automation |
| Software Testing | Unit/integration/E2E, Playwright/Selenium | Automated tests and QA |
| Blockchain | Smart-contract foundations, Solidity, defensive review | Sandbox smart contract prototypes |
| Internet of Things | ESP32, MQTT, sensors, secure communications | Smart devices and telemetry |
| Automation | Python, APIs, RPA | Business automation |
| Networking | TCP/IP, DNS, routing, firewalls | Authorized network simulations |
| AR & VR | Unity/C#, 3D math and interaction | Original virtual experiences |
| UI/UX Design | Figma, research, accessibility, design systems | Original app and website prototypes |
| System Programming | C, C++, Rust, OS concepts | Utilities and compiler fundamentals |

Ethical hacking requires an explicit authorized scope, isolated per-learner practice applications, restricted networking, synthetic data, resettable environments, resource limits, legal/ethical education, responsible disclosure, and defensive remediation. Do not offer unrestricted scanning or testing of real external systems, identities, or accounts. No vulnerable lab may share the production app origin or credentials. Defer these labs until isolation and abuse prevention are independently reviewed.

## 4. Virtual Software Company

Simulate real development work, not a single static exercise. Provide project requirements, acceptance criteria, deadlines, task boards, GitHub issues, commits, pull requests, code reviews, bugs, client communications and change requests, release/testing, documentation, and final project defence. Practice can include anonymized, synthetic cases inspired by real development experience (e.g., inventory calculation, duplicate transaction prevention, financial report reconciliation, data isolation and CI failures). Do not use confidential customer data or private source assets without authorization.

Illustrative progression: initial requirements -> develop and test -> new client request -> bug report -> security/data-integrity review -> documentation & deployment in a safe environment -> project defence. Actual sequencing must depend on tasks and evidence, not one fixed universal order. Provide learning hints/relevant lesson links in learning mode.

## 5. AI-resistant, fair skills verification

The owner explicitly identified two loopholes: AI can complete entire tasks for students, and repeated identical task sequences can be copied. Design the system to address both without pretending cheating can be eliminated.

### Three modes
| Mode | AI/resources | Purpose and ranking |
|---|---|---|
| Learning | AI, docs, hints, examples allowed | Practice and learning progress; no official verified hiring rank |
| Professional | AI and documentation allowed, disclose permitted assistance; explain and validate work | Real-world AI-assisted professional competence |
| Verified Examination | Defined resource policy, randomized comparable tasks, supervised independent modification and explanation | Independently verified credential and eligibility, with accessible accommodations |

AI use alone is not a fake grade. The student must demonstrate ownership of the reasoning, maintainability and ability to modify the delivered work. Clearly label assessment mode and verification scope on credentials. Avoid AI detectors as sole misconduct evidence, and do not equate typing speed, webcam monitoring, or commit volume with competence. Use human review for disputed/high-stakes results and an appeals/retest process. Obtain informed consent, minimize data/retention, and provide accessibility and language accommodations. Do not promise guaranteed cheat prevention or infer dishonesty without evidence.

### Dynamic project/task engine
- Maintain calibrated equivalent-difficulty templates and versioned rubrics; individualize requirements, fixtures, business rules, dataset seed, bugs, constraints, and order where dependencies permit.
- E.g., comparable inventory projects for mobile shop (IMEI/FIFO/credit), pharmacy (batch/expiry/supplier returns), or supermarket (barcode/returns/discounts), with fairness-calibrated requirements.
- Lock submissions and assessment versions; create follow-up tasks based on submitted code and earlier decisions. Give each learner new client changes and live modifications rather than reusable answers.
- Randomize within valid prerequisite graphs, not arbitrarily. Test equivalence and periodically calibrate difficulty and scoring; rate-limit retakes, maintain attempt versioning, and rotate retired tasks. Keep actual private test assets and random seeds outside public repository/client code.
- Verify functionality using deterministic hidden tests on server-side trusted infrastructure, independent of learner code. Test edge cases, security, correctness, error handling and resilience. Provide actionable aggregate feedback without exposing the answer key or secret tests.

### Evidence and project defence
- Student explains randomly selected portions of their own project, predicts behavior, diagnoses newly introduced defects, justifies choices, and makes a new modification in a controlled session; check the result against tests.
- Assess code understanding, practical debugging, security, data integrity, testing, deployment, and client communication. A passing product alone does not establish personal competence.
- Inspect GitHub commit/PR/issue history, review feedback and test history. Treat provenance as corroborating evidence only; AI or someone else could generate commits.
- Use an equally accessible supervised alternative when a learner cannot join standard live assessment. Verification should be meaningful, auditable, time-bound where appropriate, and revocable for proven misconduct with due process.
- Keep examinations separate from tutorial walkthroughs. A learner may practise with AI and later prove independently that they can maintain the project.

### Proposed 1,000-point rubric (pilot calibration required)
| Criterion | Points |
|---|---:|
| Project functionality | 200 |
| Code understanding | 150 |
| Debugging | 150 |
| Independent/live modification | 150 |
| Security knowledge | 100 |
| Code quality | 75 |
| Testing and deployment | 75 |
| GitHub workflow | 50 |
| Client communication | 25 |
| Deadline management | 25 |
| **Total** | **1,000** |

Critical security/correctness failures or proven impersonation/plagiarism can block hiring verification regardless of score, with documented review. Scores from different tracks/versions must not be compared without calibration. Never sell grades, ranks or verified status.

## 6. Talent Hub, rankings and freelance marketplace

After verifying skills, give students a **Developer Skill Passport**: skills, projects, passing evidence, assessments/verification mode, approximate level, portfolio, recent validation, code-review history where publishable, and credential status. Public profile is consent-based; minimize personal data and keep private submissions private. Do not imply institutional accreditation or job guarantees.

- Global **Top 100** plus category-specific Top 100 (Frontend, Backend, Full Stack, Python, C#/.NET, Android, Security, Games and other tracks); monthly and level-based rankings where enough comparable data exists.
- Use verified scores and transparent eligibility; do not rank unverified learning activity as competence. Show date/track, version, scope, and tie-breaking; periodic revalidation and fair access.
- Clients can browse/filter skill passports, ratings, portfolios, availability and pricing and hire directly within CodeSaathi.
- Qualified developers outside Top 100 must also be eligible for the marketplace; do not permanently exclude new entrants.
- Client project briefs, proposals/quotes, milestone acceptance, delivery, messaging, ratings, payment verification, refund/dispute and complaint workflows; require clear IP/confidentiality terms and protection from fraud, harassment and nonpayment.
- Real internships, apprenticeships, team projects, mentoring and employers can follow. Use actual verified clients, not fake listings. Consider age-appropriate participation and applicable privacy, employment, tax, payments and consumer rules before enabling paid work.
- Payments via an approved provider and trusted backend only; no client-side payment claims, unsafe DIY custody/escrow, or money transfers before policies and compliance are reviewed.

## 7. Other high-value training features

Live coding competitions (individual and team; separate practice and verified rankings), bug-hunting arena, AI code verification academy (detect incorrect logic, insecure access, performance and maintainability issues), advanced project labs, interview training/real-project defence, cloud and deployment labs, human mentor/code reviews, real internship and employment connections, and a college/institution portal for assignments, exams, project reports and skill analytics. Protect institution/student data across tenants.

## 8. Visual design — explicitly requested by owner

Build the site in the same clean, image-rich, organized style as the planning discussion. The primary homepage should ask **What do you want to build?** with a clear search and visual cards for Websites, Mobile Apps, Games, AI & ML, Cybersecurity, Robotics, Cloud, Databases, Desktop Apps, Data Science, Automation and All Domains. Clearly distinguish Learn by Language and Learn by Building. Link to Programming Academy, Build Academy, Virtual Company, Technical Labs, Skill Verification, Rankings, and Talent Hub.

### UI/UX requirements
- Premium, modern, neat, consistent visual identity and responsive mobile-first layouts; readable typography, generous spacing, uncluttered cards, helpful microcopy, accessible contrast, keyboard/focus states and RTL/script-aware localization.
- Use relevant high-quality original/generated or appropriately licensed realistic imagery and original instructional diagrams. Website cards: web workspace and responsive site examples; mobile: app interfaces; games: original 2D/3D scenes; AI: model/data workflows; cyber: authorized training lab; robotics: embedded hardware; cloud/devops: deployment workflows. Avoid unrelated filler and copyrighted game or proprietary interface replicas. Do not copy third-party layouts, images, branding or content.
- Project pages: title, short outcome, stack, prerequisite links, step timeline/checkpoints, relevant example previews or screenshots and clear completion states. Lesson pages: useful **What can you build?** image cards with actual project links.
- Virtual company: project/task board, issue/bug status, deadlines, change requests, GitHub links, evaluation evidence and project defence. Learner dashboard: active build, suggested next lesson/step, verified vs learning progress.
- Talent Hub: real opt-in developer profiles, meaningful filters, verified scope and score, rank, portfolio and hire actions; no fabricated ratings or profiles portrayed as real.
- Use optimized responsive images (e.g., WebP/AVIF where supported), lazy loading for below-the-fold content, alt text, meaningful aspect ratios, local/approved asset storage, loading/error fallbacks, and record source/license. Images should strengthen comprehension, not make the website slower or replace essential text. Translation-friendly labels and no text permanently embedded in images where avoidable.
- Use visual diagrams and actual code/output together for technical teaching. Illustrative screenshots must be labelled; never depict static output as a genuine execution result.
- Keep the existing website's URLs, navigation and accessible language behavior working while introducing the new sections incrementally. Verify images, links, readability, keyboard accessibility, performance and mobile/desktop layouts before release.

```mermaid
flowchart LR
    H["Home: What do you want to build?"] --> L["Learn by Language"]
    H --> B["Learn by Building"]
    L <-->|"Exact lesson ↔ project-step links"| B
    B --> T["Virtual Company / Labs"]
    T --> V["Verify skills"]
    V --> P["Skill Passport"]
    P --> R["Rankings"]
    P --> M["Hire / Freelance"]
```

## 9. Monetization and validation of demand

Keep core lessons, basic examples/MCQs and basic playground access as the recommended free foundation. Potential paid services: advanced projects, controlled execution labs, AI assistance with quotas, professional skill assessments, mentorship/interviews, institutional management, and marketplace services. Trial prices discussed: Student Pro ₹99/month; Developer Pro ₹299/month; institutional custom pricing; marketplace commission illustrative (e.g., 10%). These are hypotheses, not approved final tariffs or guaranteed revenue. Validate willingness to pay, retention, real employers and clients, costs, refunds, payment charges/tax, abuse limits and operating margins before pricing. Do not paywall existing content or enable paid infrastructure merely because this roadmap was recorded. Appropriate scholarships/free access and transparent entitlements should be considered. Human review, compute, storage, AI and support costs must be tracked and budget-capped.

## 10. Implementation roadmap — extension phases, not replacements

Do not restart existing phase numbers or mark old content work complete. Track extension phases separately as EXP-01 to EXP-12. All new feature implementation below is **PLANNED / NOT VERIFIED** on the date recorded.

| Phase | Deliverable | Release/acceptance gate |
|---|---|---|
| EXP-01 | Preserve curriculum; inspect actual repository, CI and current design | Verified baseline, existing routes/IDs remain |
| EXP-02 | Build Academy navigation, image-based design, mapping catalogue | Exact real lesson links, reverse mapping, responsive accessibility |
| EXP-03 | Website project guides and practical starter library | End-to-end working steps, knowledge/output links and tests |
| EXP-04 | Dynamic task and client request generator | Comparable variants, valid prerequisites, versioned rubrics |
| EXP-05 | Secure execution / hidden test engine | Isolation, cost/abuse limits, deterministic tests, no answer-key exposure |
| EXP-06 | Virtual Software Company | Task, deadline, bug, GitHub/PR, change and review workflows |
| EXP-07 | AI-aware verification / project defence | Live modifications, explainability evidence, fairness, appeal/retest |
| EXP-08 | Skill Passport + Top 100 category rankings | Accurate scoped credentials, consent, calibration, anti-gaming |
| EXP-09 | Freelancing Marketplace | Real clients, proposals, milestones, safety, payment/dispute policies |
| EXP-10 | Institutions, mentors, employers and internships | Verified partners, privacy and outcome tracking |
| EXP-11 | Expand specialized domains and cybersecurity/cloud/robotics labs | Per-domain curriculum, licensed assets, sandbox and safety reviews |
| EXP-12 | Global expansion, monetization and ongoing measurement | Localization parity, user demand, security, legal/payment and cost readiness |

**Recommended first implementation:** one small web-development pathway end to end. First audit existing HTML/CSS/JavaScript lessons and project infrastructure, create accurate build-to-lesson mappings and one complete responsive website guide, validate mobile/desktop UI and actual outputs. Then test with learners; add independent verification and task variations before selling credentials or inviting clients. Continue existing curriculum batches independently when safe; do not wait for all 20 domains or all 23 locales before testing the pilot. No payment upgrades or new paid services without owner approval and cost review (preserve master roadmap S10 constraints).

Maintain measurable indicators (project step completion, verification reliability and appeal rates, course-to-project conversion, legitimate client demand, successful deliveries, learner retention, accessibility and runtime costs). Every phase must have a checklist, tests and evidence, and honest statuses: PLANNED, IN PROGRESS, BLOCKED, VALIDATED, COMPLETED, DEPLOYED. Commit and verify changes; inspect relevant current-head CI; never represent old PASS as new evidence. Production integration and deployment require explicit approval and live verification in the applicable workstream.

## 11. Continuation rule

At the start of a future CodeSaathi session, read this master expansion plan and existing project notes. Check actual repository/branch/PR/CI status, identify the active workstream and next unfinished task, preserve prior verified work, and report honest progress. Do not invent lesson counts or IDs, duplicate courses, use protected content, expose secrets or assessment answers, or claim the proposed features exist before implementation and validation.

**This note is the durable product decision record.** The user requested this vision be preserved in GitHub so future work does not lose it, and that the website be built with the neat, image-based, practical-project-focused design described above.
