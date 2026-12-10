# Code0 Product Improvement Opportunities

**Candidate:** BANDARU SAI VENKAT RAM  
**Product:** Code0 — AI-Native Engineering Workspace  
**Evidence baseline:** Recorded Code0 setup observations, official Marketplace positioning, and independent AeroFreeSystem source review. No Code0 Q&A output for AeroFreeSystem was captured.

## Executive summary

This report translates developer jobs around unfamiliar repositories into 12 product opportunities. The recommendations target onboarding, repository/index confidence, architecture understanding, code search, planning, and safe agent execution.

The evidence does **not** establish 12 confirmed Code0 defects. Most items are hypotheses because the recorded hands-on Code0 session did not reach repository Q&A, architecture exploration, or agent execution. Scores are analyst estimates for prioritization, not market research, user-interview results, or measured business outcomes.

## Evidence labels

- **E1–E4 — Direct Code0 setup evidence:** Extension `frigga.code0@2.3.0` and CodeZero view were observed; one workspace was unindexed and a separate clean SkyBook clone later showed 65 indexed files; no AeroFreeSystem question was submitted. Details are in [01_Product_Experience_Report.md](./01_Product_Experience_Report.md) and [evidence/README.md](./evidence/README.md).
- **M1 — Vendor-described:** The [Code0 Marketplace listing](https://marketplace.visualstudio.com/items?itemName=frigga.code0) describes Code Graph, Feature Mapping, Git Workspace, multi-repository context, context-aware chat, plans/tasks, and coding-agent workflows. These are not treated as independently verified behavior.
- **R1 — Repository evidence:** The pinned AeroFreeSystem source snapshot has a populated implementation on a feature branch, a layered task flow across client/API/service/models, tests, and setup documentation. See [02_GitHub_Repository_Analysis.md](./02_GitHub_Repository_Analysis.md).
- **H — Hypothesis:** A user problem or product gap that needs validation through Code0 task-based testing, usability research, or telemetry. No user interviews or product metrics are claimed.

## Prioritization method

Score each opportunity on:

- **Impact (1–5):** Expected developer value if the problem and solution are validated.
- **Feasibility (1–5):** Relative implementation feasibility, considering likely engineering and data dependencies.
- **Priority score = Impact × Feasibility.**

Classification: **High = 16–25**, **Medium = 8–15**, **Low = 1–7**. The score is a directional prioritization aid; equal scores are ordered by evidence strength and how directly the opportunity unblocks core repository-understanding work.

### Prioritization table

| # | Opportunity | Impact | Feasibility | Score | Priority | Evidence status |
|---:|---|---:|---:|---:|---|---|
| 1 | First-time onboarding and setup guidance | 5 | 4 | 20 | High | Setup observed; solution hypothesis |
| 2 | Repository/index status and scope transparency | 5 | 4 | 20 | High | Index state directly observed; broader need hypothesis |
| 3 | Interactive architecture visualization | 4 | 4 | 16 | High | Code Graph vendor-described; not tested |
| 4 | Source-grounded, context-aware explanations | 5 | 3 | 15 | Medium | Chat vendor-described; no answer captured |
| 5 | Relevant codebase search | 5 | 4 | 20 | High | Not tested; repository navigation need supported by R1 |
| 6 | AI agent activity and context monitor | 4 | 3 | 12 | Medium | Agent workflows vendor-described; not tested |
| 7 | Plan approval and execution clarity | 4 | 4 | 16 | High | Plans/tasks vendor-described; not tested |
| 8 | Actionable error diagnosis and recovery | 3 | 4 | 12 | Medium | No failure path tested |
| 9 | GitHub branch and change context | 3 | 3 | 9 | Medium | Git Workspace vendor-described; AeroFreeSystem branch caveat is R1 |
| 10 | Large-repository performance controls | 5 | 2 | 10 | Medium | No large-repository test or performance data |
| 11 | Source-linked technical documentation | 3 | 4 | 12 | Medium | Not verified as an existing Code0 capability |
| 12 | Shareable team repository knowledge | 3 | 2 | 6 | Low | Hypothesis; no collaboration workflow observed |

### Impact versus feasibility matrix

|  | **Higher feasibility (4–5)** | **Moderate feasibility (3)** | **Lower feasibility (1–2)** |
|---|---|---|---|
| **Higher impact (4–5)** | Onboarding (1), index transparency (2), architecture visualization (3), code search (5), plan clarity (7) | Context-aware explanations (4), agent monitor (6), large-repository controls (10) | — |
| **Moderate impact (3)** | Error recovery (8), documentation (11) | GitHub change context (9) | Team knowledge sharing (12) |
| **Lower impact (1–2)** | — | — | — |

## Opportunity details

### 1. First-time onboarding and setup guidance

- **User problem:** A developer may not know which setup steps are required before asking meaningful repository questions.
- **Root cause:** Installation, account/organization setup, agent CLI readiness, repository selection, and indexing are separate prerequisites.
- **Example scenario:** A new developer opens Code0 in VS Code but cannot tell whether the repository is ready for questions.
- **Target users:** First-time Code0 users, developers joining a repository, engineering enablement leads.
- **Current experience and evidence:** The extension was identified and its view opened, but the complete onboarding and Q&A path were not tested (**E1–E4**). Marketplace claims establish product positioning, not step-by-step usability (**M1**).
- **Proposed solution:** An in-product checklist with step status, agent CLI diagnostics, repository/branch confirmation, index readiness, and links to recoverable setup actions.
- **Expected developer benefit:** Less uncertainty before the first useful repository question; faster path from install to a verified result.
- **Business impact:** Potentially improve activation and reduce setup-related abandonment; validate with onboarding funnel data rather than assuming improvement.
- **Feasibility:** **4/5.** Most steps appear amenable to deterministic environment and index checks, with clear states.
- **Dependencies / risks:** Extension APIs, organization/auth state, agent CLI detection, privacy-safe diagnostics, and accessible error states.
- **Complexity:** Medium.
- **Score / priority:** **5 × 4 = 20 — High.**
- **Evidence classification:** Setup observations are direct; user impact and solution effectiveness are hypotheses.

### 2. Repository and index status transparency

- **User problem:** Users need to know exactly which repository and source scope an answer will use.
- **Root cause:** A workspace folder, selected repository, branch, indexed file set, and index freshness can diverge.
- **Example scenario:** A developer opens a clean clone but cannot tell whether Code0 is using it, the previous workspace, or an older index.
- **Target users:** All repository users, especially multi-repository teams and developers switching branches.
- **Current experience and evidence:** In the recorded setup, the original workspace appeared unindexed; a separate clean SkyBook clone later showed 65 indexed files (**E3**). This is SkyBook evidence, not AeroFreeSystem behavior.
- **Proposed solution:** A persistent repository card showing canonical path/name, branch and commit, indexing progress/state, indexed file count, ignored/excluded files, last refresh, and a “refresh / inspect scope” action.
- **Expected developer benefit:** Better trust in answers, easier recovery from stale or incomplete context, fewer wrong-repository assumptions.
- **Business impact:** Potentially reduce incorrect-context interactions and support requests; measure wrong-repository incidents and index-related retries.
- **Feasibility:** **4/5.** Requires a reliable index manifest and source-control metadata but is technically bounded.
- **Dependencies / risks:** Monorepos, generated files, ignored files, privacy boundaries, and indexing cost.
- **Complexity:** Medium.
- **Score / priority:** **5 × 4 = 20 — High.**
- **Evidence classification:** Index-state UI is directly observed; the proposed scope and freshness presentation is a hypothesis.

### 3. Interactive architecture visualization

- **User problem:** Developers must mentally reconstruct module boundaries and cross-file dependencies from scattered source files.
- **Root cause:** Source code, routes, services, models, and tests are represented as separate files rather than a navigable map.
- **Example scenario:** A developer needs to understand how task creation travels from the UI through authorization and persistence.
- **Target users:** New maintainers, full-stack engineers, reviewers, technical leads.
- **Current experience and evidence:** The Marketplace lists Code Graph as a capability (**M1**), but no graph was opened or evaluated. AeroFreeSystem’s task flow spans several layers and files (**R1**).
- **Proposed solution:** A filterable graph of modules, routes, symbols, and data models with edge provenance, source links, and a path view for one workflow.
- **Expected developer benefit:** Faster orientation and clearer navigation from an architectural concept to implementation.
- **Business impact:** Potentially improve repository comprehension and increase repeat use for cross-file questions.
- **Feasibility:** **4/5.** Static language tooling and repository indexing can provide a useful initial graph; dynamic behavior remains harder.
- **Dependencies / risks:** Language support, graph legibility on large repositories, stale indexes, and clear distinction between static and runtime relationships.
- **Complexity:** Medium–high.
- **Score / priority:** **4 × 4 = 16 — High.**
- **Evidence classification:** Product capability is vendor-described; usefulness on this repository is untested.

### 4. Source-grounded, context-aware explanations

- **User problem:** A plausible explanation is not sufficient if a developer cannot verify where each claim came from.
- **Root cause:** Natural-language summaries can hide missing evidence, ambiguity, or outdated context.
- **Example scenario:** A developer asks how workspace membership protects a task endpoint and needs exact middleware, service, and route evidence.
- **Target users:** Developers, reviewers, security-minded maintainers, coding agents.
- **Current experience and evidence:** Context-aware chat is vendor-described (**M1**); no AeroFreeSystem question or answer was captured (**E4**). The source has explicit routes, middleware, services, and models for this example (**R1**).
- **Proposed solution:** Answers that cite file paths and symbols per claim, distinguish observed source from inference, expose the indexed commit, and state when evidence is insufficient.
- **Expected developer benefit:** Lower verification cost and stronger trust; easier correction of inaccurate explanations.
- **Business impact:** Potentially increase successful answer resolution and user confidence; measure citation follow-through and correction rates.
- **Feasibility:** **3/5.** Retrieval grounding is feasible, but citation completeness and claim-level support require evaluation.
- **Dependencies / risks:** Symbol-aware indexing, line/source freshness, unsupported-language behavior, and calibrated uncertainty.
- **Complexity:** High.
- **Score / priority:** **5 × 3 = 15 — Medium.**
- **Evidence classification:** The opportunity is a hypothesis; current Code0 response quality is unknown.

### 5. Relevant codebase search

- **User problem:** Finding the right implementation, test, or configuration file can be slow when names differ from the user’s mental model.
- **Root cause:** Keyword search alone may miss relationships, aliases, call paths, and domain concepts.
- **Example scenario:** “Where are task assignments validated and what sends the notification?” spans UI, service, model, and utility code.
- **Target users:** Developers onboarding to a codebase, reviewers, incident responders.
- **Current experience and evidence:** No Code0 search was tested. AeroFreeSystem’s task behavior spans multiple source layers (**R1**), creating a concrete evaluation case.
- **Proposed solution:** Hybrid search combining exact text, symbols, semantic intent, and call/reference context; show matched snippets, ranking rationale, source links, and scope.
- **Expected developer benefit:** Faster discovery with less back-and-forth and fewer irrelevant results.
- **Business impact:** Potentially increase successful task completion and reduce repeated queries.
- **Feasibility:** **4/5.** Search modes can be layered over indexed source and evaluated against task sets.
- **Dependencies / risks:** Index quality, ranking evaluation, latency, repository size, and clear distinction between semantic suggestions and exact matches.
- **Complexity:** Medium–high.
- **Score / priority:** **5 × 4 = 20 — High.**
- **Evidence classification:** High-value developer job is supported by repository structure; Code0 search quality is untested.

### 6. AI agent activity and context monitor

- **User problem:** Developers need to understand what context an agent received and what it did before accepting its output.
- **Root cause:** Agent execution can involve multiple prompts, tool calls, file reads, and edits that are difficult to review as one workflow.
- **Example scenario:** A developer approves an agent task but cannot easily determine whether it used the right branch, tests, or repository context.
- **Target users:** Developers using coding agents, team leads, maintainers responsible for review.
- **Current experience and evidence:** Marketplace materials describe local agent CLI workflows and plan/task modes (**M1**); no agent task was run or inspected (**E4**).
- **Proposed solution:** An activity timeline showing task scope, repository/branch, context sources, planned actions, consent points, files read/changed, test commands, and final status.
- **Expected developer benefit:** Better oversight, easier debugging, and clearer human review.
- **Business impact:** Potentially make agent-assisted work safer and more repeatable; validate through task completion and review-quality studies.
- **Feasibility:** **3/5.** Depends on what each supported agent CLI exposes and consistent event schemas.
- **Dependencies / risks:** Agent integrations, sensitive prompt/tool data, data retention, event completeness, and user consent.
- **Complexity:** High.
- **Score / priority:** **4 × 3 = 12 — Medium.**
- **Evidence classification:** Agent workflow is vendor-described; transparency gaps are hypotheses.

### 7. Plan approval and execution clarity

- **User problem:** Before an agent edits code, developers need to understand the planned work, affected files, risk, and verification.
- **Root cause:** A plan may be too abstract to assess, or execution may not clearly map back to plan steps.
- **Example scenario:** A proposed task change affects controller validation, service logic, model behavior, and workflow tests.
- **Target users:** Developers delegating changes, reviewers, team leads.
- **Current experience and evidence:** Plans/tasks and agent modes are vendor-described (**M1**); no plan was created or approved in the recorded session (**E4**). The repository’s task path and test structure provide a concrete test case (**R1**).
- **Proposed solution:** A review screen that maps each proposed step to source files, requirements, expected behavior, tests, and risk; require explicit approval before edits and show plan-to-result traceability afterward.
- **Expected developer benefit:** Easier plan review, fewer surprise edits, and clearer validation.
- **Business impact:** Potentially increase safe delegation and reduce review rework.
- **Feasibility:** **4/5.** A plan preview and approval gate are bounded; robust impact prediction is a harder follow-on.
- **Dependencies / risks:** Agent protocol support, change previews, permissions, and avoiding false confidence in file-impact estimates.
- **Complexity:** Medium–high.
- **Score / priority:** **4 × 4 = 16 — High.**
- **Evidence classification:** Product workflow is vendor-described; UX and quality are unverified.

### 8. Actionable error diagnosis and recovery

- **User problem:** When repository selection, indexing, agent setup, or a request fails, developers need a clear next action.
- **Root cause:** A single failure message may not distinguish environment setup, permissions, index state, network, or agent errors.
- **Example scenario:** A workspace is unindexed or an agent CLI is unavailable, and the developer does not know which prerequisite to fix.
- **Target users:** All Code0 users, especially first-time users and developers in managed environments.
- **Current experience and evidence:** One unindexed workspace state was observed (**E3**), but no failure or recovery path was intentionally tested. No confirmed product error is asserted.
- **Proposed solution:** Categorized diagnostics with safe checks, actionable remediation steps, retry, and a support bundle that excludes secrets and private source.
- **Expected developer benefit:** Faster self-service recovery and fewer abandoned sessions.
- **Business impact:** Potentially reduce support burden and improve activation; measure time-to-recovery and repeated failures.
- **Feasibility:** **4/5.** Deterministic environment and index checks are feasible; third-party service failures vary.
- **Dependencies / risks:** Error taxonomy, privacy-safe logs, platform-specific setup, and avoiding suggestions that expose secrets.
- **Complexity:** Medium.
- **Score / priority:** **3 × 4 = 12 — Medium.**
- **Evidence classification:** Need is plausible; current error UX is not evaluated.

### 9. GitHub branch and change context

- **User problem:** A developer can analyze the wrong branch or miss that the repository’s default branch differs from the code they need.
- **Root cause:** Repository identity, branch, commit, and working-tree state may be separate from the prompt context.
- **Example scenario:** AeroFreeSystem’s `main` contains only a title README, while the implementation is on a named feature branch.
- **Target users:** Developers exploring public repositories, contributors switching branches, reviewers.
- **Current experience and evidence:** The Code0 Marketplace describes Git Workspace (**M1**), but no Git workflow was tested. The branch discrepancy is verified in AeroFreeSystem (**R1**).
- **Proposed solution:** Show active branch/commit and dirty state in the context header; provide explicit branch selection and source links; warn when the selected branch is sparse or differs from a requested reference.
- **Expected developer benefit:** Fewer wrong-branch explanations and better traceability.
- **Business impact:** Potentially improve answer relevance for real repository work.
- **Feasibility:** **3/5.** Local Git metadata is accessible, but remote state, branch permissions, and worktrees add complexity.
- **Dependencies / risks:** Git provider/auth integration, large worktrees, submodules, and source-control privacy.
- **Complexity:** Medium.
- **Score / priority:** **3 × 3 = 9 — Medium.**
- **Evidence classification:** Repository scenario is direct; Code0 Git behavior is untested.

### 10. Large-repository performance controls

- **User problem:** Indexing and querying a large monorepo may be slow or expensive, while users may not know how to narrow scope.
- **Root cause:** Repository size, generated artifacts, file types, and repeated indexing can increase time and resource use.
- **Example scenario:** A developer wants to analyze one service in a large monorepo without waiting for or searching the entire repository.
- **Target users:** Monorepo maintainers, platform teams, enterprise developers.
- **Current experience and evidence:** No large repository was tested and no performance measurements are available. The 65-file observation is from a clean SkyBook clone and is not a large-repository benchmark (**E3**).
- **Proposed solution:** Progressive indexing, visible progress/ETA ranges where supportable, configurable exclusions, per-module scope, incremental refresh, and resource controls.
- **Expected developer benefit:** More predictable setup and targeted exploration at scale.
- **Business impact:** Potentially improve enterprise readiness and reduce indexing cost; requires benchmark validation.
- **Feasibility:** **2/5.** Depends on indexing architecture, storage, language tooling, and quality under partial indexes.
- **Dependencies / risks:** Cache invalidation, missing cross-module context, performance measurement, and configuration complexity.
- **Complexity:** High.
- **Score / priority:** **5 × 2 = 10 — Medium.**
- **Evidence classification:** Entirely a hypothesis until tested on representative repositories.

### 11. Source-linked technical documentation

- **User problem:** A new developer may need a reusable architecture or workflow guide rather than asking the same question repeatedly.
- **Root cause:** Repository knowledge changes, while hand-maintained documentation can lag behind implementation.
- **Example scenario:** A team wants an onboarding page that explains how a task request travels from UI to database, with links to the current source.
- **Target users:** Maintainers, engineering enablement, new team members.
- **Current experience and evidence:** No Code0 documentation-generation workflow was verified. AeroFreeSystem has architecture and workflow docs on the analyzed feature branch (**R1**), providing a reference for comparing generated output.
- **Proposed solution:** Generate editable, source-linked architecture, API-flow, or onboarding drafts; show source commit and stale sections; require human review before publishing.
- **Expected developer benefit:** Faster creation and maintenance of technical orientation material.
- **Business impact:** Potentially reduce repeated onboarding explanations and improve documentation freshness.
- **Feasibility:** **4/5.** Draft generation is feasible; keeping references accurate and detecting staleness require ongoing evaluation.
- **Dependencies / risks:** Citation fidelity, version control, review workflow, and avoiding publication of sensitive code/context.
- **Complexity:** Medium.
- **Score / priority:** **3 × 4 = 12 — Medium.**
- **Evidence classification:** Proposed opportunity; current product capability is not verified.

### 12. Shareable team repository knowledge

- **User problem:** Teams may repeat repository exploration because useful context is trapped in an individual conversation.
- **Root cause:** Personal prompts and conclusions are not necessarily reusable, reviewable, or tied to a source version.
- **Example scenario:** One maintainer has mapped a workflow, but another engineer cannot find or validate that explanation.
- **Target users:** Engineering teams, tech leads, onboarding owners.
- **Current experience and evidence:** Multi-repository context is vendor-described (**M1**); no team-sharing workflow was tested. No collaboration gap is confirmed.
- **Proposed solution:** Optional shared, source-versioned knowledge cards or reviewed answers with owners, citations, expiration/staleness markers, and access controls.
- **Expected developer benefit:** Reuse validated context while preserving team ownership and review.
- **Business impact:** Potentially increase team-level value and reduce duplicated exploration.
- **Feasibility:** **2/5.** Requires collaboration permissions, versioning, governance, and stale-content management.
- **Dependencies / risks:** Access control, data retention, review burden, and incorrect shared answers propagating.
- **Complexity:** High.
- **Score / priority:** **3 × 2 = 6 — Low.**
- **Evidence classification:** Hypothesis; validate repeat questions and sharing demand before building.

## High-priority shortlist and top-five rationale

1. **Repository/index transparency (20):** The index-state distinction is the clearest direct setup evidence. Confidence about source scope is foundational to trusting any later answer.
2. **First-time onboarding (20):** The setup journey was only partly observed. Making prerequisites explicit is a focused way to help users reach a first successful task.
3. **Relevant codebase search (20):** AeroFreeSystem’s verified task path crosses several layers. Search is a reusable entry point for both new developers and experienced maintainers, but Code0 search quality still needs testing.
4. **Interactive architecture visualization (16):** Code Graph is vendor-described and maps to the cross-file tracing need. The next step is a hands-on test of graph accuracy and navigation, not assuming the feature solves the problem.
5. **Plan approval and execution clarity (16):** The product listing describes plan/task workflows, and the source provides a realistic bounded change to test. No plan or execution was observed, so this is a validation priority rather than a confirmed defect.

The top five are prioritized as product experiments, not as implementation commitments. Before investing, run comparable developer tasks in Code0 and a manual baseline, record task completion time and path accuracy, and interview the users performing those tasks.

## Selected opportunity

**Repository/index status and scope transparency** is selected for the complete PRD. It is the strongest first proposal because the recorded setup directly showed different index states across workspaces, while repository identity and freshness are prerequisites for trustworthy answers and agent workflows. This is a product hypothesis to validate; the setup observation was on SkyBook, not AeroFreeSystem, and is not proof of a Code0 defect.

The complete PRD is included in this report below, so the opportunity analysis and its detailed proposal can be reviewed as one document.

## Validation plan

For each high-priority item:

1. Recruit developers unfamiliar with the pinned AeroFreeSystem feature branch; do not present Code0 answers as correct by default.
2. Give each participant the same bounded task (for example, trace task creation or identify the relevant test).
3. Record repository/branch context, prompt, actual response, sources opened, corrections, and completion outcome.
4. Compare with a manual VS Code/GitHub workflow; do not infer productivity from preference alone.
5. Validate proposed improvements with a prototype before interpreting priority scores as investment decisions.

## Complete Product Requirements Document

### Repository Context and Index Transparency

**Product:** Code0 — AI-Native Engineering Workspace  
**Document status:** Draft for discovery and product validation  
**Prepared:** 10 December 2026  
**Selected opportunity:** Repository/index status and scope transparency

> **Evidence boundary:** This PRD proposes a feature; it does not describe existing Code0 functionality. The recorded Code0 setup showed an unindexed local workspace and a separately indexed clean SkyBook clone with 65 files. That was not AeroFreeSystem. No Code0 Q&A or index workflow was tested against AeroFreeSystem. The product experience evidence and evidence register are in [01_Product_Experience_Report.md](./01_Product_Experience_Report.md) and [evidence/README.md](./evidence/README.md).

### 1. Product overview

Developers need to know which repository snapshot Code0 is using before they rely on a repository explanation or delegate work to an agent. This proposal adds a visible **Repository Context** panel to Code0 that identifies the active workspace and Git revision, explains indexing state and scope, and provides safe recovery actions.

The feature aims to make context inspectable—not to guarantee that an AI answer is correct. It gives the developer a clear checkpoint before asking a question or starting an agent workflow.

### 2. Problem statement and objectives

When a developer opens an unfamiliar repository, the active VS Code folder, Git branch, current commit, and indexed file set may not be the same thing. If these are unclear, a developer may ask a question against a workspace that is not indexed, stale, or different from the one they intended. The recorded setup included an unindexed workspace and a separate clone that later showed an indexed-file count. This illustrates the importance of explicit context, but does **not** prove a systemic Code0 defect or establish how often this problem occurs.

**Problem hypothesis:** Developers will trust and use repository-aware answers more effectively when they can verify the exact repository snapshot, index readiness, and included/excluded scope before acting.

**Objectives**

1. Make the active repository and source revision visible before repository-aware chat or agent execution.
2. Explain index state, freshness, and file scope in plain language.
3. Give users a predictable way to inspect scope, refresh indexing, and recover from failures.
4. Bind each repository-aware request to the context shown in the UI; do not silently switch repositories or revisions.
5. Improve user confidence without exposing source paths or contents through unnecessary telemetry.

**Non-goals**

- Replacing Code0’s code graph, search, chat, plan, or agent experiences.
- Guaranteeing answer correctness or predicting every affected file.
- Automatically switching branches or changing the user’s Git working tree.
- Uploading additional source content or raw local paths solely for telemetry.
- Building organization-wide sharing, documentation generation, or large-monorepo optimization in this MVP.

### 3. Target personas

| Persona | Context | Need |
|---|---|---|
| **New repository contributor** | Has opened a codebase they do not yet understand and may not know which branch or files are relevant. | Confirm the repository is ready and understand the scope before asking for help. |
| **Repository maintainer switching context** | Moves between repositories, worktrees, and branches during the day. | Avoid asking questions against a previous or stale context. |
| **Privacy-conscious developer** | Works with proprietary repositories and must understand what local context is used. | See what is indexed and avoid unexpected exposure of paths or source. |

### 4. User stories

1. **As a new contributor**, I want to see whether my current repository is indexed, so I know whether I can ask a repository-specific question.
2. **As a maintainer**, I want to see the branch and commit associated with the index, so I can detect stale or wrong-branch context.
3. **As a developer**, I want to inspect included and excluded file scope, so I can understand what the product can and cannot reference.
4. **As a developer**, I want an actionable retry when indexing fails, so I can recover without guessing.
5. **As a user switching repositories**, I want the context to update explicitly and the UI to confirm the new source, so no request silently uses the previous repository.
6. **As a privacy-conscious user**, I want scope and diagnostics to avoid exposing source contents or raw local paths unnecessarily.

### 5. Functional requirements

| ID | Requirement | Priority |
|---|---|---|
| **FR-1 Context identity** | Show a recognizable repository/workspace name. When Git metadata is available, show the active branch and indexed commit (short SHA); otherwise clearly state that Git metadata is unavailable. | P0 |
| **FR-2 Index state** | Show explicit states: Not indexed, Indexing, Ready, Stale, Partial, or Failed. Explain what each state means and what action is available. | P0 |
| **FR-3 Scope summary** | Show indexed-file count and excluded-file count only when those values come from the actual index manifest. Allow inspection of exclusions and reasons/patterns where supported. Do not invent counts or claim full coverage when the index is partial. | P0 |
| **FR-4 Freshness detection** | Compare the current workspace identity/revision with the indexed snapshot. If the branch, commit, or relevant workspace contents change, mark the context Stale and explain why. | P0 |
| **FR-5 User-controlled refresh** | Provide an explicit Index/Refresh action and a Retry action for recoverable failures. Never change the current Git branch or working tree automatically. | P0 |
| **FR-6 Request-context binding** | Before a repository-aware chat or agent request starts, use the repository context displayed in the panel. Show the repository and revision in the conversation/request header. If context changes, notify the user and require confirmation or re-selection. | P0 |
| **FR-7 Progress and failure detail** | During indexing, show the current phase and truthful progress when available. On failure, show a clear reason and next action; do not display fabricated percentages or unsupported ETAs. | P1 |
| **FR-8 Context switching** | When the active VS Code workspace changes, update the panel and explicitly indicate whether it is a new, indexed, stale, or unsupported context. | P1 |
| **FR-9 Privacy-safe diagnostics** | Allow users to copy a diagnostic summary that includes status and non-sensitive technical details but excludes source contents, secrets, and raw local paths by default. | P1 |
| **FR-10 Empty and unsupported states** | Explain how to proceed for a non-Git folder, unsupported repository, inaccessible workspace, or empty index. Provide links to supported setup guidance where available. | P1 |

### 6. User journey

| Step | User action | Product response | User outcome |
|---|---|---|---|
| 1. Open | Opens a repository in VS Code and opens Code0. | Shows repository name, branch/commit when available, and current index state. | Knows which workspace is active. |
| 2. Inspect | Selects “Inspect indexed scope.” | Shows indexed/excluded counts from the manifest and exclusion details. | Understands the limits of repository context. |
| 3. Prepare | Sees Not indexed, Stale, or Failed. | Explains why and offers an appropriate explicit action. | Can decide whether to index, refresh, or resolve an issue. |
| 4. Index | Starts or retries indexing. | Shows truthful phase/progress; retains the visible repository identity. | Understands that work is in progress and can see completion/failure. |
| 5. Verify | Returns to the context panel. | Shows Ready/Partial, indexed snapshot, and last successful refresh. | Can confirm the context before asking. |
| 6. Ask | Starts a repository-aware question or agent task. | Displays the bound repository/revision with the request. | Can relate the answer or task back to its source context. |
| 7. Switch | Changes repository or branch. | Updates identity; marks stale or requests refresh when needed. | Avoids silent reuse of the previous context. |

### 7. Workflow diagrams

#### Repository readiness flow

```mermaid
flowchart TD
    A[Open Code0 in VS Code] --> B[Read active workspace identity]
    B --> C{Git metadata available?}
    C -->|Yes| D[Show repository, branch and commit]
    C -->|No| E[Show folder identity and Git metadata unavailable]
    D --> F{Index matches current context?}
    E --> F
    F -->|Ready| G[Show scope summary]
    F -->|Not indexed| H[Explain and offer Index]
    F -->|Stale| I[Explain mismatch and offer Refresh]
    F -->|Partial| J[Show known scope limits and recovery action]
    F -->|Failed| K[Show actionable error and Retry if recoverable]
    H --> L[User starts indexing]
    I --> L
    J --> L
    K --> L
    L --> M[Show truthful progress and preserve context identity]
    M --> N{Index result}
    N -->|Ready| G
    N -->|Partial| J
    N -->|Failed| K
    G --> O[User starts repository-aware request]
    O --> P[Bind request to displayed context]
```

#### Context and request sequence

```mermaid
sequenceDiagram
    participant Dev as Developer
    participant Panel as Repository Context panel
    participant Index as Index state/manifest
    participant Git as Local workspace metadata
    participant Chat as Code0 chat or agent flow
    Dev->>Panel: Open Code0
    Panel->>Git: Read active workspace and Git revision
    Git-->>Panel: Workspace identity and available revision
    Panel->>Index: Read indexed snapshot and scope
    Index-->>Panel: State, manifest counts, last refresh
    Panel-->>Dev: Show identity, freshness, scope and actions
    Dev->>Panel: Inspect scope or refresh
    Panel->>Index: Start explicit index/refresh if requested
    Index-->>Panel: Progress and terminal state
    Panel-->>Dev: Show Ready, Partial, or actionable failure
    Dev->>Chat: Start repository-aware request
    Panel->>Chat: Bind request to displayed context fingerprint
    Chat-->>Dev: Show request context identity
```

### 8. Low-fidelity wireframes

These are **proposed wireframes**, not screenshots or representations of current Code0 UI. Values in brackets are placeholders, not observed repository metadata.

```text
┌─────────────────────────────────────┐
│ CODE0                               │
│ Repository Context                  │
├─────────────────────────────────────┤
│ [Repository name]                   │
│ Branch: [branch]                    │
│ Indexed commit: [short SHA]         │
│ Working tree: [clean / changed]     │
├─────────────────────────────────────┤
│ INDEX STATUS                        │
│ ● Ready · Current                   │
│ Last refreshed: [time]              │
│                                     │
│ [N] indexed files · [N] excluded    │
│ [Inspect indexed scope]             │
│                                     │
│ [Refresh index]                     │
├─────────────────────────────────────┤
│ Requests use the context shown      │
│ above.                              │
│                                     │
│ Ask about this repository…          │
│ [_________________________________] │
│ [Ask]                               │
└─────────────────────────────────────┘
```

Example stale state:

```text
┌─────────────────────────────────────┐
│ INDEX STATUS                        │
│ ! Stale                             │
│ The active branch/commit differs    │
│ from the indexed snapshot.          │
│                                     │
│ Indexed: [branch] · [short SHA]     │
│ Current: [branch] · [short SHA]     │
│                                     │
│ [Inspect difference] [Refresh index]│
└─────────────────────────────────────┘
```

### 9. Non-functional requirements

1. **Context correctness:** Identity and state shown in the panel must come from the active workspace and actual index metadata; never infer or fabricate a Ready state.
2. **Responsiveness:** On supported local workspaces, the existing context summary should render within a proposed p95 of 1 second after the panel opens. Index duration is repository-dependent and must not be hidden behind a false ETA.
3. **Freshness:** Detect supported branch/commit changes and relevant file changes; when freshness cannot be established, state that uncertainty rather than showing “Current.”
4. **Reliability:** Index state transitions must be explicit and recoverable. A failed operation must not appear successful.
5. **Privacy:** Do not add source-content transfer or raw local-path telemetry for this feature. Diagnostics must redact secrets and sensitive path details by default.
6. **Security:** Do not weaken existing repository or organization access controls. Context switching must not cross authorization boundaries.
7. **Accessibility:** All states/actions must be keyboard reachable, announced to assistive technology, and meet the project’s supported accessibility standard; status must not rely on color alone.
8. **Compatibility:** Follow Code0’s supported VS Code/platform matrix and handle non-Git folders and unsupported repository types without crashing.

### 10. Success metrics

No baseline exists in the current evidence. These are **proposed pilot targets**, to be reviewed after discovery and instrumentation design.

| Metric | Definition | Proposed pilot target |
|---|---|---|
| Repository-ready activation | New pilot users who reach a truthful Ready or Partial state and can explain which context is active. | At least 80% complete in their first guided session. |
| Context identification accuracy | Users correctly identify repository and indexed branch/commit before a test request. | At least 90% in moderated usability tasks. |
| Wrong-context request rate | Repository-aware requests started against a context different from the user’s intended repository/revision. | At most 5% in the pilot task set; investigate every occurrence. |
| Index-state comprehension | Users correctly explain Ready, Stale, Partial, and Failed states in comprehension checks. | At least 85% correct per state tested. |
| Recoverable failure resolution | Recoverable index failures resolved after using an in-product action without external assistance. | At least 80% in pilot scenarios. |
| Context panel responsiveness | Time from panel open to rendering available identity/status summary. | p95 at or under 1 second on supported test workspaces. |
| Privacy guardrail | Feature-attributable incidents of source content or raw paths sent to new telemetry. | Zero. |

Segment results by repository size, Git/non-Git status, and index outcome. Do not compare time-to-ready across unlike repository sizes without normalization. These targets are decision thresholds for an initial experiment, not claims about current performance.

### 11. Acceptance criteria

1. **Identity:** Given a supported Git repository, the panel shows its recognizable name, active branch, and the commit represented by the index; when metadata is unavailable, the UI says so.
2. **State truthfulness:** Given Not indexed, Indexing, Ready, Stale, Partial, or Failed metadata, the panel displays the corresponding state and does not display Ready when the underlying index is stale or incomplete.
3. **Scope provenance:** File counts and exclusion details are derived from the index manifest. If the manifest cannot provide them, the UI says “Unavailable” rather than estimating.
4. **Staleness:** Given a branch/commit change after indexing, the panel identifies the indexed revision and current revision and marks the context Stale.
5. **Explicit recovery:** Given an unindexed or recoverable failed context, the user can start or retry indexing; Code0 does not switch branches or change tracked files.
6. **Request binding:** Given a displayed context, a repository-aware request uses that context. If it changes before submission, the user is notified and can confirm or cancel.
7. **Switching:** Given a new VS Code workspace, Code0 updates the identity and does not silently retain the previous workspace’s context.
8. **Failure clarity:** Given an indexing failure, the UI communicates what failed and a next step when known; no success-shaped fallback or fake progress is shown.
9. **Privacy:** Diagnostic output excludes source contents and raw local paths by default; automated tests verify those fields are not added to feature telemetry.
10. **Accessibility:** Keyboard-only users can inspect state, open scope details, refresh, and read status changes using assistive technology.

### 12. Implementation milestones

These are relative planning estimates for discussion, not a committed schedule. Engineering should refine them after reviewing Code0’s existing index/context interfaces.

| Milestone | Indicative duration | Deliverables and exit gate |
|---|---|---|
| **M0 — Discovery and technical spike** | 1 week | Interview 5–8 target developers; inspect current repository identity/index metadata; define status semantics and privacy boundaries. Exit when the proposed state model maps to real index data without guessed values. |
| **M1 — UX prototype and validation** | 1 week | Prototype Ready, Stale, Not indexed, and Failed states; test with 5–8 developers. Exit when at least 80% correctly identify the active repository/revision in a task-based test, or revise the design. |
| **M2 — MVP implementation** | 2–3 weeks | Build identity/status panel, manifest-backed scope summary, explicit refresh/retry, and context binding for supported repository requests. Add unit/integration tests for state transitions and privacy behavior. |
| **M3 — Internal/limited beta** | 1–2 weeks | Release behind a feature flag; collect privacy-safe metrics; validate activation, wrong-context rate, recovery, responsiveness, and accessibility. |
| **M4 — Launch decision** | 1 week | Review pilot thresholds and incidents. Launch, revise, or stop based on measured outcomes and user feedback. |

### 13. Dependencies, risks, and open questions

**Dependencies**

- A reliable mapping between the active VS Code workspace, Git revision, and indexed snapshot.
- An index manifest that can report file counts and exclusion reasons without rescanning or inventing values.
- A context fingerprint passed consistently to chat and agent workflows.
- Existing Code0 privacy, telemetry, organization, and repository-access policies.
- Supported behavior for multi-root workspaces, Git worktrees, submodules, non-Git folders, and remote VS Code workspaces.

| Risk | Mitigation |
|---|---|
| Index freshness cannot be detected for every file or workspace type. | Use “Freshness unknown” rather than “Current”; document supported detection and test representative workspaces. |
| Showing raw local paths exposes sensitive information on screen or in logs. | Prefer repository display name; make full path reveal user-controlled; exclude raw paths from telemetry/diagnostics by default. |
| A correct status panel creates false confidence in answer correctness. | State that readiness describes source scope, not answer quality; keep source citations and verification as separate product work. |
| Large repositories make file-level scope inspection slow or overwhelming. | Start with manifest-backed summaries and searchable/virtualized detail; defer performance promises until measured. |
| Context changes during an active conversation. | Bind each request to a snapshot fingerprint and visibly flag later changes; never silently rewrite prior request context. |

**Open questions for discovery**

1. What does Code0 currently consider the identity of an indexed context: workspace path, repository, branch, commit, or another key?
2. Does the index include uncommitted working-tree changes, and how is that state represented?
3. Which file inclusion/exclusion details are available from the current indexing pipeline?
4. How are multi-root workspaces and Git worktrees represented?
5. Which request types—chat, plans, and supported agent CLIs—can consume a shared context fingerprint?
6. Which diagnostics can be shared safely without exposing private paths or source?

### 14. Decision requested

Approve a short discovery and prototype phase—not full implementation—after validating the current index architecture and conducting task-based user research. Proceed to MVP only if the product can accurately expose repository identity, index freshness, and scope without adding privacy risk.

## References

- [Official Code0 Marketplace listing](https://marketplace.visualstudio.com/items?itemName=frigga.code0) — vendor-described capabilities.
- [Product experience report](./01_Product_Experience_Report.md) — recorded Code0 setup evidence and remaining manual tests.
- [AeroFreeSystem analysis](./02_GitHub_Repository_Analysis.md) — source evidence pinned to `6e2def8cb4de485b5681c29d8f49a6cb3aab2d73`.

