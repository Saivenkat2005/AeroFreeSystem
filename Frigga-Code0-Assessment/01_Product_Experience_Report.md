# Code0 Product Experience Report

**Candidate:** BANDARU SAI VENKAT RAM  
**Role:** Product Management Intern  
**Company:** Frigga Cloud Labs  
**Product:** Code0 / CodeZero — AI-Native Engineering Workspace  
**Prepared:** 10 December 2026

## Executive summary

Code0 is positioned as a VS Code workspace for understanding repositories and giving coding agents broader system context before planning and implementation. The Marketplace describes Code Graph, Feature Mapping, multi-repository context, Git Workspace, context-aware chat, and plan/task workflows. These are **vendor-described capabilities**, not all capabilities I personally tested.

The recorded hands-on Code0 evidence is limited to setup and indexing. The installed extension was identified as `frigga.code0` version `2.3.0`; its CodeZero view opened; the original local workspace was shown as unindexed; and a separate clean public SkyBook clone was later shown as indexed with 65 files. **That was not the AeroFreeSystem repository.** No Code0 prompt or AI response was captured for AeroFreeSystem. In the recorded session, the chat input was not accessible to the available safe UI automation, so no prompt was submitted. This is an execution limitation, not evidence that a human user cannot use the input.

I independently inspected AeroFreeSystem on GitHub. That source review is reported separately from Code0 use below and in [02_GitHub_Repository_Analysis.md](./02_GitHub_Repository_Analysis.md). Overall Code0 product effectiveness is **inconclusive**: setup and index-state communication were partly observed, while answer accuracy, source citations, cross-file reasoning, agent handoff, and plan execution remain untested.

## 1. Introduction to Code0

The [official VS Code Marketplace listing](https://marketplace.visualstudio.com/items?itemName=frigga.code0) presents CodeZero as an AI engineering workspace for understanding codebases, repositories, dependencies, Git history, and feature implementation, then planning and building with a coding agent. It describes the workflow as **Understand → Plan → Build** and says CodeZero works with locally installed coding-agent CLIs.

The proposed product value is reducing manual repository archaeology and repeated context-setting for developers and coding agents. This is the product’s stated value proposition; this assessment does not measure time saved or compare outcomes against a baseline.

## 2. Target users and developer problems

Likely target users, based on the product positioning, include:

- Developers joining an unfamiliar repository or service.
- Full-stack engineers tracing behavior across UI, API, and persistence layers.
- Maintainers reviewing changes that affect shared modules.
- Engineering teams working across multiple repositories.
- Coding agents that need repository-specific context before proposing or executing changes.

Common jobs implied by the product’s positioning are locating feature ownership, understanding module relationships, tracing a workflow, determining relevant files, and reviewing a plan before code changes. These are plausible user needs, not findings from interviews or measured user research.

## 3. Evidence and assessment boundaries

| Label | Evidence | What it supports |
|---|---|---|
| **Observed setup** | VS Code extension listing returned `frigga.code0@2.3.0`; the CodeZero activity-bar view opened. | Extension discovery and view activation in the recorded environment. |
| **Observed index state** | The original local workspace appeared unindexed. A separate clean public SkyBook clone later appeared indexed with 65 files. | Setup/index-state behavior for SkyBook only—not for AeroFreeSystem. |
| **Observed interaction limit** | No repository prompt was submitted. Available safe UI automation could not access the chat input in that session. | No conclusion about Code0 answer quality or about whether a human can use the input. |
| **Vendor-described** | The Marketplace lists Code Graph, Feature Mapping, Git Workspace, context-aware chat, multi-repository context, plans/tasks, Auto Mode, and Coffee Mode. | Public product positioning only; not independent verification. |
| **Independent repository analysis** | AeroFreeSystem source and documentation were read from GitHub at a pinned branch commit. | The companion repository report; not a Code0-generated answer. |

No screenshots or recordings were exported. No user interviews, usage statistics, or Code0 response transcripts are claimed.

## 4. Core workflows explored

### 4.1 Code0 workflows with recorded observations

| What I attempted | What happened | Why it matters | Supporting evidence | Suggested improvement |
|---|---|---|---|---|
| Identify the installed extension and open its view. | The extension was listed as `frigga.code0@2.3.0`; the CodeZero view opened. | Confirms basic discoverability and activation, but not the complete onboarding journey. | E1, E2 | Provide a visible setup checklist covering account, organization, coding-agent CLI, repository selection, and index readiness. Validate this with first-time users. |
| Check whether the open workspace was ready for repository Q&A. | The original workspace was shown as unindexed. A separate clean SkyBook clone was later listed with 65 indexed files. | Index state is a prerequisite for repository context. The separate clean clone preserved the privacy boundary because the original folder contained `.env`. | E3 | Show the selected repository, branch/commit, indexing state, freshness, and included/excluded files together. Do not assume users know which folder is indexed. |
| Submit a repository question. | No prompt was submitted: the chat input was not accessible to the available safe UI automation, and the typing attempt was rejected. | There is no evidence here about answer usefulness, citations, latency, or consistency. The automation limitation must not be misreported as a product defect. | E4 | Complete a human-entered prompt test. Separately test keyboard and accessibility behavior; improve focus/error feedback only if a real user test confirms a gap. |
| Use Code0 to explore AeroFreeSystem architecture, modules, dependencies, or navigation. | Not performed. The source analysis was conducted independently from GitHub. | Code0’s ability to explain this repository cannot be evaluated from the current evidence. | R1, E4 | Run the manual test checklist below on the pinned feature branch and compare every claim with source. |
| Review a Code0 plan or coding-agent execution. | Not attempted. | Approval controls, plan quality, context transfer, and execution visibility remain unknown. | M1 only | Test a harmless sandbox task and record the proposed plan, approval step, agent context, changed files, and verification. |

### 4.2 AeroFreeSystem source workflows inspected independently

These are source-reading tasks, **not Code0 interactions**:

1. Followed task creation from the React task page through Axios, Express route, controller, task service, MongoDB model, and notification/activity side effects.
2. Reviewed the authentication path from the React auth context to the API, password hashing, JWT creation, and protected routes.
3. Checked the repository branch structure, data models, test files, development scripts, and Docker Compose configuration.

The detailed source paths and relationship diagrams are in [02_GitHub_Repository_Analysis.md](./02_GitHub_Repository_Analysis.md).

## 5. Ease of use, navigation, and onboarding observations

- **Observed:** The extension could be found in the installed-extension list and the CodeZero view opened.
- **Observed:** The view communicated that the original workspace was not indexed; the later clean clone reached an indexed state.
- **Not observed:** Account creation/sign-in, organization and repository selection, index duration, graph navigation, source jumping, chat responses, plan review, or agent execution.
- **Potential onboarding risk (hypothesis):** Developers may confuse the currently open folder with the repository or branch that CodeZero has indexed. The previous setup involved a separate clean clone; this indicates why repository identity and privacy status should be explicit, but does not prove a general usability defect.
- **Repository-specific context:** AeroFreeSystem’s populated implementation is on a feature branch, while `main` contains only a title README. A repository-aware tool should make the selected branch and commit visible. This is a repository observation, not an observed Code0 failure.

## 6. Strengths and useful capabilities

### Directly observed

- Extension identity/version was discoverable.
- The CodeZero view opened.
- The view reported an unindexed workspace, and a separate clone later appeared indexed with a file count.

### Described by the Marketplace, not independently tested

- Code Graph for system/module relationships.
- Feature Mapping for tracing implementation.
- Git history and working-tree operations in Git Workspace.
- Context-aware and multi-repository chat.
- Plans/tasks and agent workflow options.

These capabilities map to real repository-understanding jobs. Their accuracy, discoverability, and usefulness still need task-based testing.

## 7. Usability issues and friction points

No confirmed Code0 defect is established by this evidence. The following are limits or hypotheses:

1. **Evaluation friction:** no AeroFreeSystem prompt/response is available because the chat input could not be safely automated in the recorded session. This blocks an answer-quality assessment; it does not establish a product input defect.
2. **Repository identity risk:** the earlier setup used an unindexed original workspace and a separately indexed SkyBook clone. Explicit branch/commit identity and index freshness would reduce ambiguity.
3. **Evidence gap:** no genuine screenshots, response citations, or source-verified Code0 results were captured.
4. **Workflow coverage gap:** graph, search, API tracing, Git operations, plans, errors, and agent handoff were not exercised.

## 8. Evidence-backed recommendations

| Recommendation | Evidence basis | Validation needed |
|---|---|---|
| Make repository, branch, commit, and index freshness persistent and visible. | E3 shows an unindexed original workspace and a separately indexed clone; R1 shows AeroFreeSystem’s default and populated branches differ. | Observe first-time users selecting and switching repositories/branches. |
| Pair repository answers with source paths/symbols and distinguish direct evidence from inference. | The repository’s task flow spans multiple source layers; no Code0 answer has yet been checked. | Ask Code0 to trace the same workflow and verify every cited step manually. |
| Provide a clear, accessible prompt entry and recovery state. | E4 records an automation limitation only; it is not proof of a product defect. | Test with a human user, keyboard-only navigation, and accessibility inspection. |
| Help reviewers connect a proposed change to affected code and tests. | R1 includes route/controller/service/model relationships and a small set of API/workflow tests. | Run a controlled change-impact task and compare with a manually prepared baseline. |

## 9. Overall product experience

**Assessment: Inconclusive — setup partly observed; repository reasoning not evaluated.** The current evidence supports basic extension detection, view activation, and partial index-state communication. It does not support a rating of Code0’s architecture explanations, search relevance, source accuracy, or agent usefulness.

### Code0 workflows still to test manually

1. Complete sign-in, organization/repository selection, and agent CLI setup.
2. Index the intended AeroFreeSystem branch; record repository, branch, commit, included files, and freshness.
3. Ask for a repository overview and verify every path.
4. Trace task creation and authentication end to end; record exact prompts and responses.
5. Test symbol/file navigation, search relevance, and how uncertainty is communicated.
6. Ask for a bounded change-impact and test-coverage analysis; compare with source and tests.
7. Test a plan, approval, and harmless agent execution in a safe branch.
8. Test unsupported questions, index errors, and recovery.
9. Repeat selected prompts to evaluate answer consistency.
10. Capture genuine screenshots only after actual interactions, with no secrets or private data visible.

## Evidence references

- **E1:** Recorded VS Code extension listing: `frigga.code0@2.3.0`.
- **E2:** Recorded CodeZero activity-bar view opened.
- **E3:** Original workspace unindexed; separate clean public SkyBook clone listed as indexed with 65 files. This is not an AeroFreeSystem result.
- **E4:** No Code0 prompt/response recorded; available safe UI automation could not access the chat input in that session.
- **M1:** [Official Code0 Marketplace listing](https://marketplace.visualstudio.com/items?itemName=frigga.code0), vendor-described product capabilities.
- **R1:** [AeroFreeSystem source snapshot](https://github.com/Saivenkat2005/AeroFreeSystem/tree/6e2def8cb4de485b5681c29d8f49a6cb3aab2d73), populated feature branch at commit `6e2def8cb4de485b5681c29d8f49a6cb3aab2d73`.

