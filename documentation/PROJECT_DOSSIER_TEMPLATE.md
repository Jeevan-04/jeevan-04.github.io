# Project dossier template

Use this structure for substantial software projects, research prototypes, and engineering experiments. Remove sections that genuinely do not apply; do not invent content to fill them.

## 1. Record

- **Project:**
- **Short name:**
- **Status:** Idea / Prototype / Active development / Experimental / Maintained / Archived
- **Type:** Research prototype / Software system / Tool / Dataset / Coursework / Other
- **Started / last updated:**
- **Role and collaborators:**
- **Repository:**
- **Live demo / release:**
- **License:**

## 2. Abstract

A concise description of the problem, what was built, the approach, and the current result. State the implementation maturity.

## 3. Motivation and problem

- What concrete problem or question motivated this work?
- Who experiences the problem?
- What is in scope, and what is explicitly out of scope?
- What assumptions are being made?

## 4. Requirements and design goals

List functional requirements, non-functional requirements, constraints, and measurable success criteria.

## 5. Background and related work

Explain relevant concepts and prior systems. Cite primary sources, standards, papers, and documentation. Distinguish established facts from design opinions.

## 6. Architecture

Include a system diagram and explain each component, its responsibility, interfaces, data flow, and trust boundaries. Link to detailed architecture notes where needed.

## 7. Implementation

Document:
- language, frameworks, libraries, and versions;
- repository layout and important modules;
- important algorithms and data structures;
- memory, concurrency, persistence, and error-handling decisions;
- build, test, and deployment process.

Explain decisions rather than merely listing technologies.

## 8. Reproduction

Provide verified prerequisites and exact commands. Include configuration examples without secrets. State the tested operating systems and hardware. A clean setup should be able to reproduce the documented result.

## 9. Evaluation and evidence

State the test methodology, datasets, baselines, metrics, sample sizes, and environment. Report actual measurements with units. Link to logs, test output, screenshots, benchmark scripts, or releases. Never fabricate metrics.

## 10. Results and interpretation

What worked? What did not? What do the results support—and what do they not support? Separate observations from interpretation.

## 11. Limitations and known issues

List failure modes, unsupported cases, security assumptions, performance constraints, incomplete features, and validity threats. Be specific.

## 12. Security and privacy (when relevant)

Document threat model, assets, trust boundaries, attack surface, mitigations, residual risks, data handling, and responsible-disclosure status. Do not publish secrets or exploitable details about systems without authorization.

## 13. Decisions and trade-offs

Record important alternatives considered, why a choice was made, and the cost accepted.

## 14. Development log

Use dated entries. Each entry should record context, change, reason, verification, and remaining work. Link commits or issues where possible.

## 15. Roadmap

Separate next steps into:
- required to make the current claim true;
- useful improvements;
- speculative future directions.

## 16. References

Use stable links, paper identifiers/DOIs, version numbers, and access dates where relevant.

---

## Documentation rules

1. **Truth over presentation.** A prototype is a prototype; a plan is not an implemented feature.
2. **Reproducibility.** Include enough detail for another person to inspect or repeat the work.
3. **Evidence.** Claims about speed, accuracy, security, scale, or correctness need evidence.
4. **Bounded claims.** State the environment and conditions under which a result holds.
5. **Traceability.** Link claims to code, tests, data, papers, issues, or commits.
6. **Readable architecture.** Explain the system from inputs to outputs, not only its folder structure.
7. **Honest status.** Keep a visible status and last-updated date.
8. **No filler.** Omit irrelevant sections rather than writing generic prose.
