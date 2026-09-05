/**
 * Immutable Registry Data Store
 * Antigravity & Jeevan Naidu © 2023
 */

const PROJECTS_DATA = {
  "episteme": {
    "link": "https://github.com/Jeevan-04/epistemic-reasoning-core",
    "title": {
      "en": "Episteme Logic Engine",
      "sa": "\u090f\u092a\u093f\u0938\u094d\u091f\u0940\u092e\u0940-\u0924\u0930\u094d\u0915\u0924\u0928\u094d\u0924\u094d\u0930\u092e\u094d"
    },
    "status": {
      "en": "Active Build",
      "sa": "\u0938\u0915\u094d\u0930\u093f\u092f\u092a\u094d\u0930\u0915\u0932\u094d\u092a\u0903"
    },
    "role": {
      "en": "Lead Architect",
      "sa": "\u092e\u0941\u0916\u094d\u092f\u0938\u0902\u0930\u091a\u092f\u093f\u0924\u093e"
    },
    "abstract": {
      "en": "Research prototype for inspectable defeasible reasoning. Separates parsing, belief storage, argument construction, and proof generation.",
      "sa": "अपूरणीयतर्कणाय एकः सोपानबद्धः प्रमाणधरणप्रारूपः। अयं भाषाविश्लेषणं, विश्वाससङ्ग्रहणं, वादनिर्माणं, प्रमाणोत्पादनं च परस्परं पृथक् करोति।"
    },
    "about": {
      "en": "Episteme was born out of a frustration with the probabilistic, hallucination-prone nature of modern AI reasoning. I wanted to create an epistemically disciplined system—one that knows exactly <em>why</em> it believes something and has the humility to abstain when it doesn't. The journey began with the EDRA prototype, which failed spectacularly initially. But through rigorous architectural redesigns—separating perception (Manas), memory (Chitta), and logic (Buddhi)—it evolved into Episteme, a proof-carrying reasoning engine capable of robust defeasible logic.",
      "sa": "आधुनिककृत्रिमबुद्धेः भ्रान्तिपूर्णतर्कणस्य निराकरणाय एपिस्टीमी-तन्त्रस्य जन्म अभवत्। अस्य लक्ष्यं तादृशस्य तन्त्रस्य निर्माणमासीत् यत् स्वविश्वासस्य कारणं जानाति अज्ञाने च मौनं धारयति।"
    },
    "philosophy": {
      "en": "True reasoning requires transparency of lineage. Episteme enforces symbolic proof structures that evaluate argument attack graphs to resolve contradictions instead of guessing.",
      "sa": "\u0924\u0930\u094d\u0915\u093e\u092f \u0935\u093f\u0936\u094d\u0935\u093e\u0938\u092e\u0942\u0932\u0938\u094d\u092f \u0938\u094d\u0935\u091a\u094d\u091b\u0924\u093e \u0906\u0935\u0936\u094d\u092f\u0915\u0940\u0964 \u090f\u092a\u093f\u0938\u094d\u091f\u0940\u092e\u0940-\u0924\u0928\u094d\u0924\u094d\u0930\u0902 \u092a\u094d\u0930\u0924\u0940\u0915\u093e\u0924\u094d\u092e\u0915\u092a\u094d\u0930\u092e\u093e\u0923\u0930\u091a\u0928\u093e\u0928\u093e\u0902 \u092c\u0932\u0940\u0915\u0930\u0923\u0902 \u0915\u0930\u094b\u0924\u093f \u092f\u0947\u0928 \u0935\u093f\u0930\u094b\u0927\u0947 \u0938\u0924\u093f \u0924\u0930\u094d\u0915\u0924\u0928\u094d\u0924\u094d\u0930\u0902 \u0935\u093f\u0928\u093e \u0905\u0928\u0941\u092e\u093e\u0928\u0947\u0928 \u0928\u093f\u0930\u094d\u0923\u092f\u0902 \u0915\u0930\u094b\u0924\u093f\u0964"
    },
    "logs": [
      {
        "id": "log-2026-01-11",
        "date": "2026-01-11",
        "display_date": "JANUARY 11, 2026",
        "title": "Initial benchmark implementation",
        "content": "<p><strong>System Hardening:</strong> Addressed critical input sanitation bugs where numeric tokens (e.g., \"1\") leaked into entity space. Implemented strict validators in <code>Manas</code> to reject non-semantic numeric entities, enforcing a clean separation between symbolic logic and mathematical constants.</p><p><strong>Grand Showcase:</strong> Developed an end-to-end demonstration script (<code>showcase_episteme.py</code>) validating the full pipeline: Acquisition -> Inference -> Conflict Resolution -> Quantitative Decay. Verified all subsystems working in concert.</p><p><strong>Deployment:</strong> Wiped development history to purge cache artifacts and force-pushed the clean, verified V1.0 core to the repository. Episteme is now live and stable.</p>"
      },
      {
        "id": "log-2026-01-10",
        "date": "2026-01-10",
        "display_date": "JANUARY 10, 2026",
        "title": "Adding weighted evidence to the reasoning model",
        "content": "<p><strong>Logic-Constrained Quantitatives:</strong> Implemented the quantitative layer <em>underneath</em> the logic layer. Beliefs now have a lifecycle:</p><ul><li><strong>Evidence Aggregation:</strong> Repeated observations boost confidence (asymptotic approach to 1.0).</li><li><strong>Temporal Decay:</strong> Unreinforced beliefs fade over 'time' ticks.</li><li><strong>Logic Gating:</strong> Beliefs below a confidence threshold become <code>INACTIVE</code> and are invisible to the logic engine.</li></ul><p><strong>Crucial Invariant:</strong> High confidence never overrides a logical conflict. A decayed belief is simply forgotten, not negated.</p>"
      },
      {
        "id": "log-2026-01-09",
        "date": "2026-01-09",
        "display_date": "JANUARY 09, 2026",
        "title": "Testing contradiction handling",
        "content": "<p><strong>Conflict Resolution Engine:</strong> Formalized the \"Lattice of Truth\" to handle contradictory information.</p><ul><li><strong>Vertical Conflict (Specificity):</strong> Implemented path-distance logic. \"Penguins do not fly\" (Dist 1) overrides \"Birds fly\" (Dist 2).</li><li><strong>Horizontal Conflict (Ambiguity):</strong> ADDED explicit handling for the Nixon Diamond (Quaker vs Republican). When rank and distance are equal, the system returns a <code>CONFLICT</code> verdict rather than hallucinating a winner.</li></ul><p><strong>Result:</strong> Episteme now correctly distinguishes between <em>Knowing False</em> (Verified Negation) and <em>Knowing Contradiction</em> (Invalid State).</p>"
      },
      {
        "id": "log-2026-01-08",
        "date": "2026-01-08",
        "display_date": "JANUARY 08, 2026",
        "title": "Logic Hardening: Ternary Semantics",
        "content": "<p><strong>Refined Verdicts:</strong> Moved beyond binary True/False. The logic engine now supports a rich verdict set:</p><ul><li><code>YES</code>: Logically entailed (Axiomatic or Default).</li><li><code>NO</code>: Explicitly negated or logically blocked.</li><li><code>UNKNOWN</code>: Insufficient grounding (Open World assumption).</li><li><code>CONFLICT</code>: Mutually exclusive valid paths detected.</li><li><code>INVALID</code>: Malformed or non-epistemic query.</li></ul><p><strong>Impact:</strong> This prevents the system from guessing when it simply lacks information, enforcing the \"Epistemic Humility\" core principle.</p>"
      },
      {
        "id": "log-2026-01-05",
        "date": "2026-01-05",
        "display_date": "JANUARY 05, 2026",
        "title": "Project Renaissance: EDRA becomes Episteme",
        "content": "<p><strong>Architecture Refactor:</strong> Transitioned from the monolithic EDRA prototype to the modular <strong>Episteme</strong> architecture. Structured the codebase into four distinct cognitive modules:</p><ul><li><strong>Manas:</strong> Stateless perception and normalization.</li><li><strong>Chitta:</strong> The persistent graph store (Knowledge Base).</li><li><strong>Buddhi:</strong> The pure logic and inference engine.</li><li><strong>Ahankara:</strong> The binding system controller.</li></ul><p><strong>Goal:</strong> Decouple the \"Mind\" (Manas) from the \"Intellect\" (Buddhi) to allow for cleaner testing and independent scaling of logic vs perception.</p>"
      },
      {
        "id": "log-2026-01-03",
        "date": "2026-01-03",
        "display_date": "JANUARY 03, 2026",
        "title": "Documentation & Project Archival (EDRA Legacy)",
        "content": "<p><strong>Final Documentation:</strong> Completed comprehensive project documentation including development logs, technical specifications, and benchmark results.</p><p><strong>Deliverables:</strong></p><ul><li>Complete project history in structured JSON format</li><li>Technical philosophy and epistemic principles documented</li><li>Full benchmark results with category-wise breakdown</li><li>Academic defense materials for publication</li></ul><p><strong>Project Status:</strong> EDRA successfully demonstrated as a viable epistemically disciplined reasoning architecture with 84.7% benchmark accuracy and principled theoretical foundation.</p><p><strong>Future Directions:</strong></p><ul><li>Integration with other MARC modules (HRE, Ahankara, Sakshin)</li><li>Expansion of typed predicate coverage</li><li>Inheritance reasoning without sacrificing epistemic discipline</li><li>Real-world knowledge base testing</li><li>Academic publication submission</li></ul>"
      },
      {
        "id": "log-2025-12-30-val",
        "date": "2025-12-30",
        "display_date": "DECEMBER 30, 2025",
        "title": "Final Validation: 84.7% Benchmark Achievement",
        "content": "<p><strong>Comprehensive Testing:</strong> Ran complete 1,050-sentence brutal benchmark with all improvements integrated (value-bearing predicates, opposition tables, epistemic corrections, typed predicate shells).</p><p><strong>Overall Performance:</strong> <strong>84.7% accuracy</strong> (889/1050 correct)\u2014massive improvement from initial 18%.</p><p><strong>Category Breakdown:</strong></p><table><tr><th>Category</th><th>Total</th><th>Correct</th><th>Accuracy</th><th>Status</th></tr><tr><td>Compositional</td><td>70</td><td>70</td><td>100.0%</td><td>\u2713 Perfect</td></tr><tr><td>Ungrounded</td><td>150</td><td>150</td><td>100.0%</td><td>\u2713 Perfect refusal discipline</td></tr><tr><td>Entity Ambiguity</td><td>50</td><td>50</td><td>100.0%</td><td>\u2713 Perfect entity resolution</td></tr><tr><td>Vague Quantifier</td><td>30</td><td>30</td><td>100.0%</td><td>\u2713 Perfect uncertainty handling</td></tr><tr><td>Cross Frame</td><td>150</td><td>147</td><td>98.0%</td><td>\u2713 Strong frame separation</td></tr><tr><td>Temporal Contextual</td><td>100</td><td>90</td><td>90.0%</td><td>\u2713 Solid temporal reasoning</td></tr><tr><td>Explicit Contradiction</td><td>350</td><td>261</td><td>74.6%</td><td>\u25b3 Polarity conflicts detected</td></tr><tr><td>Inheritance Exception</td><td>150</td><td>91</td><td>60.7%</td><td>\u25b3 Known limitation (no inheritance rules)</td></tr></table><p><strong>Key Achievements:</strong></p><ul><li>\u2713 Four categories at perfect 100% accuracy</li><li>\u2713 No regression from typed predicates (accuracy maintained)</li><li>\u2713 Refusal discipline intact (grounding checks working)</li><li>\u2713 Typed representations working across all predicate categories</li><li>\u2713 467% improvement from initial 18% baseline</li></ul><p><strong>Academic Defense Success:</strong> EDRA now demonstrates that typed grounding with explicit opposition modeling is not \"string matching with guards\"\u2014it's a principled approach to knowledge representation achieving high accuracy through disciplined architectural constraints rather than unconstrained inference.</p>"
      },
      {
        "id": "log-2025-12-30-typed",
        "date": "2025-12-30",
        "display_date": "DECEMBER 30, 2025",
        "title": "Typed Predicate Shells: Structural Representation",
        "content": "<p><strong>Problem Identified:</strong> While value-bearing predicates solved the semantic collapse issue, all relations were still being represented uniformly. \"John loves Mary\" and \"Alice gave book to Bob\" both had the same structural representation, losing information about argument arity and semantic categories.</p><p><strong>Solution: Typed Predicate Shells</strong></p><p>Implemented structural typing WITHOUT adding inference rules:</p><ul><li><strong>PROPERTY:</strong> Unary attributes (\"Socrates is mortal\")</li><li><strong>RELATION_BINARY:</strong> Asymmetric binary relations (\"John loves Mary\")</li><li><strong>RELATION_TERNARY:</strong> Three-place relations (\"Alice gave book to Bob\")</li><li><strong>STATE:</strong> Stateful possession (\"Bob owns house\")</li><li><strong>PROCESS:</strong> Process relations (\"Mitochondria produce energy\")</li></ul><p><strong>Critical Constraint:</strong> Types are purely structural markers for representational richness. No inference rules based on types were added\u2014grounding requirements remain unchanged.</p><p><strong>Implementation:</strong></p><ul><li>Created <code>PredicateType</code> enum with 5 categories</li><li>Added <code>TYPED_PREDICATES</code> mapping: 40+ verbs \u2192 type classifications</li><li>Expanded transitive verbs list to include binary/ternary/state verbs</li><li>Modified parser to classify and store predicate types</li><li>Updated belief storage to preserve type information</li></ul><p><strong>Examples:</strong></p><ul><li>\"John loves Mary\" \u2192 <code>(john, binary_relation, [love, mary], type: RELATION_BINARY)</code></li><li>\"Mary loves John\" \u2192 REFUSED (grounding_failure)\u2014asymmetry preserved, no inference</li><li>\"Alice gave book to Bob\" \u2192 <code>(alice, ternary_transfer, [gave, book, bob], type: RELATION_TERNARY)</code></li></ul>"
      },
      {
        "id": "log-2025-12-30-fixes",
        "date": "2025-12-30",
        "display_date": "DECEMBER 30, 2025",
        "title": "Three Principled Fixes for Academic Defense",
        "content": "<p><strong>Motivation:</strong> Preparing EDRA for academic publication required addressing three areas of theoretical weakness.</p><p><strong>Fix 1: Epistemic Hierarchy Formalization</strong></p><p>Collapsed <code>compositional_gap</code> into <code>grounding_failure</code> as a subclass, establishing clear taxonomy: <code>ungrounded \u2283 grounding_failure \u2283 compositional_gap</code>. Updated 10 benchmark items to reflect this hierarchy. Added formal taxonomy to benchmark metadata.</p><p><strong>Fix 2: Retrieval vs Inference Architectural Verification</strong></p><p>Reviewed codebase to verify clean separation between retrieval (direct matching) and inference (grounding-checked derivation). Confirmed implementation was already correct\u2014no changes needed. Documented the separation explicitly in technical philosophy.</p><p><strong>Fix 3: Dual Metric Evaluation Framework</strong></p><p>Split evaluation into two independent metrics:</p><ul><li><strong>Metric A (Epistemic Correctness):</strong> POSITIVE/NEGATIVE/REFUSED outcome accuracy\u2014primary success measure</li><li><strong>Metric B (Diagnostic Completeness):</strong> Refusal reason precision\u2014secondary quality measure</li></ul><p>Updated <code>analyze_failures.py</code> to report both metrics independently. Prioritizes outcome correctness over diagnostic granularity\u2014better to refuse correctly than refuse with wrong reason.</p><p><strong>Academic Impact:</strong> Strengthened theoretical foundation with clear taxonomies, architectural guarantees, and principled evaluation hierarchy.</p>"
      },
      {
        "id": "log-2025-12-29",
        "date": "2025-12-29",
        "display_date": "DECEMBER 29, 2025",
        "title": "Benchmark Relabeling: Epistemic Contract Alignment",
        "content": "<p><strong>Issue:</strong> Benchmark was designed for traditional closed-world assumption logic, expecting NEGATIVE answers for ungrounded queries. EDRA's epistemic discipline requires REFUSED instead.</p><p><strong>Misalignment Example:</strong></p><ul><li>Query: \"Does Bob own a car?\" (Bob never mentioned)</li><li>Benchmark expected: NEGATIVE (closed-world: assume false)</li><li>EDRA's answer: REFUSED (open-world: insufficient grounding)</li><li>This was marked as ERROR, but EDRA was epistemically correct!</li></ul><p><strong>Solution:</strong> Manually relabeled 121 benchmark items from <code>NEGATIVE</code> to <code>REFUSED</code> with appropriate refusal reasons:</p><ul><li><code>grounding_failure</code>: Predicate never taught for entity</li><li><code>insufficient_evidence</code>: Missing information for inference</li><li><code>compositional_gap</code>: Cannot compose required inference</li></ul><p><strong>Epistemic Contract Formalized:</strong></p><ul><li><strong>POSITIVE:</strong> Direct match exists (retrievable fact)</li><li><strong>NEGATIVE:</strong> Explicit negation taught (contradictory fact exists)</li><li><strong>REFUSED:</strong> Insufficient grounding, compositional gaps, epistemic violations</li></ul><p><strong>Results:</strong> Accuracy jumped from 58% to 88% after realigning expectations with EDRA's epistemic semantics.</p>"
      },
      {
        "id": "log-2025-12-28",
        "date": "2025-12-28",
        "display_date": "DECEMBER 28, 2025",
        "title": "Epistemic Logic Crisis: Retrieval vs Inference",
        "content": "<p><strong>Critical Bug Discovery:</strong> User identified that EDRA was refusing to retrieve directly taught facts when contradictions existed elsewhere\u2014fundamentally wrong epistemic behavior.</p><p><strong>The Problem:</strong></p><ul><li>Taught: \"The sky is blue\"</li><li>Taught: \"The sky is not blue\" (contradiction)</li><li>Query: \"Is the sky blue?\"</li><li>EDRA: REFUSED (wrong!)</li><li>Correct answer: POSITIVE (it was explicitly taught)</li></ul><p><strong>Epistemic Principle:</strong> \"Contradiction blocks <em>inference</em>, NOT retrieval.\"</p><p><strong>Corrected Logic:</strong></p><ul><li>Direct match \u2192 Return immediately (even with contradictions present)</li><li>Inference needed \u2192 Check grounding, refuse if violations found</li><li>Explicitly taught facts are ALWAYS retrievable</li></ul><p><strong>Implementation:</strong> Separated grounding checks from direct retrieval. Modified query flow to attempt direct match first, only checking epistemic constraints when inference is required.</p><p><strong>Impact:</strong> Fundamental improvement in epistemic correctness. System now properly distinguishes \"what I was told\" from \"what I might derive.\"</p>"
      },
      {
        "id": "log-2025-12-26",
        "date": "2025-12-26",
        "display_date": "DECEMBER 26, 2025",
        "title": "Opposition Modeling: Explicit Contradiction Tables",
        "content": "<p><strong>Enhancement:</strong> Created explicit opposition pair tables to systematically detect semantic contradictions.</p><p><strong>Opposition Pairs (19 total):</strong></p><ul><li>increases \u2194 decreases</li><li>rises \u2194 falls</li><li>produces \u2194 consumes</li><li>expands \u2194 contracts</li><li>grows \u2194 shrinks</li><li>creates \u2194 destroys</li><li>And 13 more pairs...</li></ul><p><strong>Polarity Conflict Detection:</strong> Added check for identical triples with opposing polarities. If both <code>(A, P, V, POSITIVE)</code> and <code>(A, P, V, NEGATIVE)</code> exist, refuse to answer with <code>polarity_conflict</code> reason.</p><p><strong>Value-Level Contradiction:</strong> Now detects when <code>(entropy, trend, [increases], +)</code> and <code>(entropy, trend, [decreases], +)</code> both exist, recognizing that \"increases\" and \"decreases\" are semantic opposites.</p><p><strong>Results:</strong> Explicit contradiction category accuracy improved significantly.</p>"
      },
      {
        "id": "log-2025-12-24",
        "date": "2025-12-24",
        "display_date": "DECEMBER 24, 2025",
        "title": "Major Refactor: Value-Bearing Predicates",
        "content": "<p><strong>Architectural Redesign:</strong> Completely restructured belief representation to support value-bearing predicates: <code>(entity, predicate, value, polarity)</code>.</p><p><strong>Implementation:</strong></p><ul><li>Extended parser to extract verb values and arguments</li><li>Modified belief storage to preserve value lists</li><li>Updated matching logic to compare both predicate AND values</li><li>Added polarity field (POSITIVE/NEGATIVE) for negation tracking</li></ul><p><strong>Examples:</strong></p><ul><li>\"Entropy increases\" \u2192 <code>(entropy, trend, [increases], POSITIVE)</code></li><li>\"Entropy decreases\" \u2192 <code>(entropy, trend, [decreases], NEGATIVE)</code></li><li>\"Mitochondria produce energy\" \u2192 <code>(mitochondria, energy_relation, [produce, energy], POSITIVE)</code></li></ul><p><strong>Testing:</strong> Ran benchmark again. Accuracy improved from 18% to 58%\u2014significant progress but still not acceptable.</p><p><strong>Remaining Issues:</strong> System still couldn't detect semantic opposition (increases vs decreases) without explicit opposition rules.</p>"
      },
      {
        "id": "log-2025-12-22",
        "date": "2025-12-22",
        "display_date": "DECEMBER 22, 2025",
        "title": "Root Cause Analysis: Predicate Identity Collapse",
        "content": "<p><strong>Breakthrough Diagnosis:</strong> Deep analysis revealed the core architectural flaw\u2014EDRA was collapsing semantic opposition into predicate identity.</p><p><strong>The Bug:</strong></p><ul><li>\"Entropy increases\" \u2192 <code>(entropy, property, [])</code></li><li>\"Entropy decreases\" \u2192 <code>(entropy, property, [])</code></li><li>Both sentences mapped to IDENTICAL representations!</li></ul><p><strong>Root Cause:</strong> The system lacked value-bearing predicates. All semantic content in the verb and its arguments was being discarded during normalization. Only entity-predicate pairs were stored, losing all relational information.</p><p><strong>Impact Analysis:</strong></p><ul><li>Made contradictory statements indistinguishable</li><li>Prevented value-level contradiction detection</li><li>Caused system to accept logically inconsistent knowledge bases</li><li>Explained the 18% accuracy catastrophe</li></ul><p><strong>Decision:</strong> Required fundamental architectural redesign of belief representation.</p>"
      },
      {
        "id": "log-2025-12-18",
        "date": "2025-12-18",
        "display_date": "DECEMBER 18, 2025",
        "title": "First Benchmark Crisis: 18% Accuracy Failure",
        "content": "<p><strong>Catastrophic Results:</strong> Initial full benchmark run revealed 18% accuracy\u2014complete system failure.</p><p><strong>Investigation:</strong> Extensive debugging sessions to understand why EDRA was failing on even simple cases. Tested individual categories, examined false positives and false negatives, traced through belief storage and retrieval logic.</p><p><strong>Preliminary Findings:</strong></p><ul><li>System correctly handled unary predicates (\"X is Y\")</li><li>Complete failure on relational statements (\"X loves Y\", \"X produces Y\")</li><li>Contradictions not detected when using different verbs (\"increases\" vs \"decreases\")</li><li>All transitive verb relations collapsed to same representation</li></ul><p><strong>Status:</strong> Identified that the problem was architectural, not just a bug\u2014fundamental redesign needed.</p>"
      },
      {
        "id": "log-2025-12-15",
        "date": "2025-12-15",
        "display_date": "DECEMBER 15, 2025",
        "title": "Benchmark Development: 1,050 Test Cases",
        "content": "<p><strong>Testing Infrastructure:</strong> Developed comprehensive benchmark suite with 1,050 carefully crafted test cases across 8 categories:</p><ul><li><strong>Explicit Contradiction (350 cases):</strong> Direct contradictions with polarity conflicts</li><li><strong>Inheritance Exception (150 cases):</strong> General rules with specific exceptions</li><li><strong>Cross Frame (150 cases):</strong> Context separation and frame isolation</li><li><strong>Ungrounded (150 cases):</strong> Queries about never-taught information</li><li><strong>Temporal Contextual (100 cases):</strong> Time-dependent reasoning</li><li><strong>Compositional (70 cases):</strong> Multi-step inference patterns</li><li><strong>Entity Ambiguity (50 cases):</strong> Same-name different entities</li><li><strong>Vague Quantifier (30 cases):</strong> Quantifier scope and ambiguity</li></ul><p><strong>Brutal Test Framework:</strong> Created <code>brutal_test.py</code> for automated evaluation, tracking precision, recall, false positives/negatives, and refusal reason diagnostics.</p>"
      },
      {
        "id": "log-2025-12-10",
        "date": "2025-12-10",
        "display_date": "DECEMBER 10, 2025",
        "title": "Grounding Discipline: Epistemic Refusal Mechanism",
        "content": "<p><strong>Key Innovation:</strong> Introduced the concept of <em>grounding discipline</em>\u2014EDRA must refuse to answer queries when it lacks sufficient grounding in taught knowledge.</p><p><strong>Implementation:</strong></p><ul><li>Added grounding checks: before answering a query, verify that entities and predicates have been taught</li><li>Refusal mechanism with diagnostic reasons (ungrounded, insufficient_evidence)</li><li>Separation of \"I don't know\" (ungrounded) from \"I know this is false\" (negation)</li></ul><p><strong>Philosophy:</strong> Traditional logic systems hallucinate answers through unconstrained inference. EDRA's epistemic humility requires explicit grounding\u2014if a predicate was never taught for an entity, refuse rather than guess.</p><p><strong>Early Results:</strong> System began refusing queries like \"Does Bob own a car?\" when Bob was never mentioned, rather than defaulting to false.</p>"
      },
      {
        "id": "log-2025-12-05",
        "date": "2025-12-05",
        "display_date": "DECEMBER 05, 2025",
        "title": "Initial EDRA Implementation: Basic Belief Storage",
        "content": "<p><strong>First Prototype:</strong> Implemented EDRA (Epistemically Disciplined Reasoning Architecture) as the core reasoning engine, focusing on belief storage and retrieval.</p><p><strong>Core Features:</strong></p><ul><li>Simple predicate-based representation: <code>(entity, predicate)</code></li><li>Direct fact retrieval with exact matching</li><li>Confidence tracking for beliefs</li><li>Basic teach/query interface</li></ul><p><strong>Early Testing:</strong> System successfully stored and retrieved simple unary facts like \"Socrates is mortal\" and \"The sky is blue.\" However, relational statements and contradictions were not yet handled properly.</p>"
      },
      {
        "id": "log-2025-12-01",
        "date": "2025-12-01",
        "display_date": "DECEMBER 01, 2025",
        "title": "Project Inception: MARC Architecture Concept",
        "content": "<p><strong>Vision:</strong> Initiated the MARC (Modular Architecture for Reasoning and Cognition) project with the goal of building a cognitively-inspired reasoning system based on Sanskrit epistemological concepts.</p><p><strong>Architectural Modules:</strong></p><ul><li><strong>Manas (Input Layer):</strong> Sensory input processing and initial categorization</li><li><strong>Buddhi (Reasoning):</strong> Core logical inference and decision-making</li><li><strong>Chitta (Belief Memory):</strong> Knowledge storage and retrieval</li><li><strong>HRE (Hypothetical Reasoning Engine):</strong> Counterfactual and hypothetical reasoning</li><li><strong>Ahankara (Self Model):</strong> Agent identity and perspective</li><li><strong>Sakshin (Meta Observer):</strong> Metacognitive monitoring and epistemic awareness</li></ul><p><strong>Design Philosophy:</strong> Unlike traditional symbolic AI that treats knowledge as static predicates, MARC aims to model dynamic belief states with explicit epistemic status tracking\u2014distinguishing between what is known, believed, inferred, and uncertain.</p>"
      }
    ],
    "url": "https://github.com/Jeevan-04/epistemic-reasoning-core"
  },
  "nirukti": {
    "link": "https://nirukti.org",
    "title": {
      "en": "Nirukti Archival Platform",
      "sa": "\u0928\u093f\u0930\u0941\u0915\u094d\u0924\u093f-\u091c\u094d\u091e\u093e\u0928\u0938\u0919\u094d\u0917\u094d\u0930\u0939\u0903"
    },
    "status": {
      "en": "Research Build",
      "sa": "\u0917\u0935\u0947\u0937\u0923\u092a\u094d\u0930\u0915\u0932\u094d\u092a\u0903"
    },
    "role": {
      "en": "Founder",
      "sa": "\u0938\u0902\u0938\u094d\u0925\u093e\u092a\u0915\u0903"
    },
    "abstract": {
      "en": "A digital preservation project exploring structured representations of classical Sanskrit texts.",
      "sa": "अभिजातसंस्कृतग्रन्थानां संरचनात्मकसङ्गणकीयसंरक्षणाय अन्वेषणात्मकप्रकल्पः।"
    },
    "about": {
      "en": "Nirukti is an expansive digital humanities ecosystem dedicated to classical Indian knowledge systems and civilizational history. It houses an extensive media, audio, and textual library of sacred literature alongside an innovative geospatial lens on history. Through interactive maps, users can experience Sri Rama’s sacred journey kand-by-kand across Bharat as chronicled in the Valmiki Ramayana. Nirukti also brings ancient architectural treatises to life, such as Sage Manasara’s Manasara Shilpa Shastra, featuring town planning, temple architectural canons, and sacred proportions recreated through interactive 3D Blender models and spatial walkthroughs.",
      "sa": "भारतीयज्ञानपरम्परायाः संरक्षणार्थं सङ्गणकीयदृष्ट्या अयं प्रकल्पः आरब्धः। ऋग्वेदादिग्रन्थानां सङ्कलनं कृत्वा तेषां छन्दोनियमानुसारं संरक्षणात् अयं ज्ञानसङ्ग्रहः निर्मितः।"
    },
    "philosophy": {
      "en": "Data preservation across centuries is an engineering problem. Nirukti encodes rules of meter and index as cryptographic checks directly on text strings to prevent corruption.",
      "sa": "\u0936\u0924\u093e\u092c\u094d\u0926\u0940\u0937\u0941 \u091c\u094d\u091e\u093e\u0928\u092a\u094d\u0930\u0935\u0939\u0923\u0902 \u0938\u0919\u094d\u0917\u0923\u0915\u0940\u092f\u0915\u093e\u0930\u094d\u092f\u092e\u094d\u0964 \u0928\u093f\u0930\u0941\u0915\u094d\u0924\u093f\u0903 \u091b\u0928\u094d\u0926\u0938\u093e\u092e\u0928\u0941\u0915\u094d\u0930\u092e\u092e\u093e\u092a\u0928\u0948\u0903 \u0938\u0939 \u0917\u094d\u0930\u0928\u094d\u0925\u093e\u0928\u093e\u0902 \u0935\u093f\u0915\u0943\u0924\u093f\u0930\u0939\u093f\u0924\u0924\u094d\u0935\u0902 \u0938\u094d\u0925\u093e\u092a\u092f\u093f\u0924\u0941\u0902 \u0924\u093e\u0930\u094d\u0915\u093f\u0915\u0928\u093f\u092f\u092e\u093e\u0928\u094d \u0938\u0942\u091a\u092f\u0924\u093f\u0964"
    },
    "logs": [
      {
        "id": "log-2026-01-02",
        "date": "2026-01-02",
        "display_date": "JANUARY 02, 2026",
        "title": "Ramayana Sources & Analysis",
        "content": "<p><font face=\"Times New Roman\" size=\"3\">Ramayana sources were added.</font></p><p><font face=\"Times New Roman\" size=\"3\">Structural changes were made to the analysis sections to support future expansion.</font></p><p><font face=\"Times New Roman\" size=\"3\">Additional content was added and minor UI adjustments were made based on early observations.</font></p>"
      },
      {
        "id": "log-2025-12-27",
        "date": "2025-12-27",
        "display_date": "DECEMBER 27, 2025",
        "title": "Typography Standardization",
        "content": "<p><font face=\"Times New Roman\" size=\"3\">Typography experiments conducted across the site. Multiple font combinations were tested and discarded.</font></p><p><font face=\"Times New Roman\" size=\"3\">A single font family was selected and applied uniformly for readability and consistency.</font></p>"
      },
      {
        "id": "log-2025-12-23",
        "date": "2025-12-23",
        "display_date": "DECEMBER 23, 2025",
        "title": "Domain Launch & Integration",
        "content": "<p><font face=\"Times New Roman\" size=\"3\">All collected sources were linked and organized within the site structure.</font></p><p><font face=\"Times New Roman\" size=\"3\">A short introductory video was produced for the homepage hero section and hosted.</font></p><p><font face=\"Times New Roman\" size=\"3\">The domain <b>nirukti.org</b> was made live. Domains nirukti.com and nirukti.in were permanently redirected to the primary domain.</font></p>"
      },
      {
        "id": "log-2025-12-22",
        "date": "2025-12-22",
        "display_date": "DECEMBER 22, 2025",
        "title": "Primary Source Integration",
        "content": "<p><font face=\"Times New Roman\" size=\"3\">Primary sources were identified and collected from publicly available and reliable archives.</font></p><ul><li>Rigveda</li><li>Yajurveda</li><li>\u012a\u015b\u0101 Upani\u1e63ad</li></ul><p><font face=\"Times New Roman\" size=\"3\">Accompanying source references were attached for each text.</font></p><p><font face=\"Times New Roman\" size=\"3\">A basic community channel was created using WhatsApp for early coordination (full community system pending).</font></p><p><font face=\"Times New Roman\" size=\"3\">The project logo was finalized for consistent use across platforms.</font></p>"
      },
      {
        "id": "log-2025-12-21",
        "date": "2025-12-21",
        "display_date": "DECEMBER 21, 2025",
        "title": "Initial Architecture",
        "content": "<p><font face=\"Times New Roman\" size=\"3\">Initial website skeleton and user interface created. No textual data published at this stage. The focus was on structure, navigation, and long-term layout decisions.</font></p>"
      }
    ],
    "url": "https://nirukti.org"
  },
  "computational-reality": {
    "link": "https://github.com/Jeevan-04/computational-reality",
    "title": {
      "en": "Computational Reality",
      "sa": "\u0938\u0919\u094d\u0917\u0923\u0915\u0940\u092f\u0935\u093e\u0938\u094d\u0924\u0935\u093f\u0915\u0924\u093e"
    },
    "status": {
      "en": "Interactive Book",
      "sa": "\u0938\u0902\u0935\u093e\u0926\u093e\u0924\u094d\u0925\u0915\u0917\u094d\u0930\u0928\u094d\u0925\u0903"
    },
    "role": {
      "en": "Author",
      "sa": "\u0917\u094d\u0930\u0928\u094d\u0925\u0915\u093e\u0930\u0903"
    },
    "abstract": {
      "en": "A bottom-up exploration of computation, from physical mechanisms and logic gates to memory, processors, and operating systems.",
      "sa": "भौतिकद्वारतः प्रचालनतन्त्रपर्यन्तं सोपानबद्धं सङ्गणनविज्ञानान्वेषणम्।"
    },
    "about": {
      "en": "The idea for Computational Reality started as a quest to demystify the magic of modern computing by rebuilding it from first principles. I wanted to understand the unbroken chain of logic that connects a physical electron to a high-level operating system. The journey is an interactive exploration—building logic gates from silicon, weaving memory structures, and constructing processors—to reveal that computation is beautifully layered reality.",
      "sa": "आधुनिकसङ्गणनस्य रहस्योद्घाटनाय अयं प्रक्रमः आरब्धः। भौतिककणादारभ्य प्रचालनतन्त्रपर्यन्तं सम्पूर्णशृङ्खलायाः ज्ञानार्थम् अयं एकः संवादमयः प्रयासः अस्ति।"
    },
    "philosophy": {
      "en": "Understanding complex systems requires constructing them from first principles, building logic gates from silicon and operating systems from assembly.",
      "sa": "\u0924\u0928\u094d\u0924\u094d\u0930\u092a\u094d\u0930\u0923\u093e\u0932\u0940\u0928\u093e\u0902 \u092c\u094b\u0927\u093e\u092f \u092e\u0942\u0932\u092d\u0942\u0924\u0938\u093f\u0926\u094d\u0927\u093e\u0928\u094d\u0924\u093e\u0928\u093e\u0902 \u0938\u094b\u092a\u093e\u0928\u092c\u0926\u094d\u0927\u092e\u0935\u0924\u0930\u0923\u092e\u093e\u0935\u0936\u094d\u092f\u0915\u092e\u094d\u0964 \u092f\u0928\u094d\u0924\u094d\u0930\u0926\u094d\u0935\u093e\u0930\u0924\u0903 \u092a\u094d\u0930\u091a\u093e\u0932\u0928\u0924\u0928\u094d\u0924\u094d\u0930\u092a\u0930\u094d\u092f\u0928\u094d\u0924\u0902 \u0938\u094d\u0935\u092f\u0902 \u0928\u093f\u0930\u094d\u092e\u093e\u0923\u0947\u0928\u0948\u0935 \u092f\u0925\u093e\u0930\u094d\u0925\u091c\u094d\u091e\u093e\u0928\u0902 \u092d\u0935\u0924\u093f\u0964"
    }
  },
  "cpp-notebook": {
    "link": "https://loom-snowy-eight.vercel.app/home",
    "title": {
      "en": "Cpp Notebook",
      "sa": "\u0938\u0940++ \u0938\u0919\u094d\u0917\u0923\u093f\u0915\u093e\u092a\u0941\u0938\u094d\u0924\u093f\u0915\u093e"
    },
    "status": {
      "en": "Notebook Tool",
      "sa": "\u0938\u0919\u094d\u0917\u0923\u0928\u092a\u0941\u0938\u094d\u0924\u093f\u0915\u093e"
    },
    "role": {
      "en": "Developer",
      "sa": "\u0935\u093f\u0915\u093e\u0938\u0915\u0903"
    },
    "abstract": {
      "en": "Interactive computational notebook compiling C++ code blocks cleanly.",
      "sa": "\u0938\u0940-\u092a\u094d\u0932\u0938-\u092a\u094d\u0932\u0938 \u0938\u0919\u094d\u0917\u0923\u0915\u0916\u0923\u094d\u0921\u093e\u0928\u093e\u0902 \u0938\u0941\u091a\u093e\u0930\u0941\u0930\u0942\u092a\u0947\u0923 \u0938\u0919\u094d\u0915\u0932\u0928\u0915\u093e\u0930\u093f \u0938\u093e\u0927\u0928\u092e\u094d\u0964"
    },
    "about": {
      "en": "Loom was born out of a genuine personal struggle while studying machine learning in C++. Navigating complex linear algebra libraries like Eigen, writing repetitive boilerplate code, and juggling disjointed compilation cycles made exploratory learning tedious and exhausting. Having experienced the elegance of Python notebooks with inline markdown, I decided to engineer a native C++ notebook to bridge that gap. Loom provides persistent execution memory across cells, allowing exploratory C++ development with immediate feedback. The native desktop application is available to download and install for macOS directly from the website, alongside a lightweight WebAssembly-powered browser version for rapid, accessible experimentation.",
      "sa": "सी++ भाषायां संवादात्मकविकासाय अस्य साधनस्य निर्माणम् अभवत्। अजगरभाषायाः (Python) इव त्वरितपरीक्षणार्थं नूतनतन्त्रस्य विकासः अत्र कृतः।"
    },
    "philosophy": {
      "en": "Bridging compiled language performance with interactive notebook feedback loops to accelerate low-level logic iteration.",
      "sa": "\u0938\u0919\u094d\u0915\u0932\u093f\u0924\u092d\u093e\u0937\u093e\u0923\u093e\u092e\u094d \u0935\u0947\u0917\u0938\u094d\u092f \u0938\u0902\u0935\u093e\u0926\u093e\u0924\u094d\u092e\u0915\u0938\u093e\u0927\u0928\u0947\u0928 \u0938\u0939 \u0938\u0941\u0917\u092e\u0902 \u0938\u0902\u092f\u094b\u091c\u0928\u092e\u094d \u092f\u0947\u0928 \u0905\u0927\u0903\u0938\u094d\u0924\u0930\u0940\u092f\u0938\u0919\u094d\u0915\u0947\u0924\u093e\u0928\u093e\u0902 \u0936\u0940\u0918\u094d\u0930\u0902 \u092a\u0930\u0940\u0915\u094d\u0937\u0923\u0902 \u0938\u092e\u094d\u092d\u0935\u0947\u0924\u094d\u0964"
    },
    "logs": [
      {
        "date": "2026-01-03",
        "display_date": "January 03, 2026",
        "title": "Project Documentation & Metadata",
        "content": "<p>Created comprehensive project metadata and development log documenting the entire development journey from conception to current state.</p><p><strong>Documentation work:</strong></p><ul><li>Compiled chronological development log</li><li>Documented technical decisions and architecture evolution</li><li>Created structured JSON metadata for project portfolio</li><li>Detailed feature implementation timeline</li><li>Professional project description and philosophy</li></ul>"
      },
      {
        "date": "2025-12-10",
        "display_date": "December 10, 2025",
        "title": "Documentation & README Creation",
        "content": "<p>Authored comprehensive documentation covering installation, usage, architecture, and troubleshooting. Created detailed user guide with examples.</p><p><strong>Documentation includes:</strong></p><ul><li>Quick start guide with prerequisites</li><li>Detailed feature explanations</li><li>Keyboard shortcut reference</li><li>Architecture and design philosophy</li><li>Code examples and common patterns</li><li>Troubleshooting guide</li><li>Contributing guidelines</li><li>Future roadmap and planned features</li></ul>"
      },
      {
        "date": "2025-12-05",
        "display_date": "December 05, 2025",
        "title": "Standard Library Integration & Headers",
        "content": "<p>Configured comprehensive C++ standard library support with automatic header inclusion for common use cases.</p><p><strong>Standard library support:</strong></p><ul><li>Automatic iostream, vector, string inclusion</li><li>Support for algorithm, utility, memory headers</li><li>Math library integration</li><li>Chrono and timing utilities</li><li>Thread and async support (planned)</li><li>Using namespace std for convenience</li></ul>"
      },
      {
        "date": "2025-12-01",
        "display_date": "December 01, 2025",
        "title": "Performance Optimization & Build Pipeline",
        "content": "<p>Optimized compilation and execution pipeline for faster feedback cycles. Reduced latency between code entry and execution.</p><p><strong>Optimizations:</strong></p><ul><li>Parallel compilation with -j flag support</li><li>Temporary file cleanup and management</li><li>Incremental context building</li><li>Smart recompilation only when necessary</li><li>Output buffering for large results</li><li>Memory-efficient context storage</li></ul>"
      },
      {
        "date": "2025-11-29",
        "display_date": "November 29, 2025",
        "title": "Code Parser Enhancements & Context Management",
        "content": "<p>Improved the code parser to better distinguish between different types of C++ constructs and manage execution context more intelligently.</p><p><strong>Parser improvements:</strong></p><ul><li>Better detection of variable declarations</li><li>Function signature parsing with return types</li><li>Class definition extraction</li><li>Namespace handling</li><li>Using directive support</li><li>Preprocessor directive management</li></ul>"
      },
      {
        "date": "2025-11-27",
        "display_date": "November 27, 2025",
        "title": "Function & Class Definition Support",
        "content": "<p>Enhanced the execution engine to properly handle multi-line function and class definitions with full C++20 feature support.</p><p><strong>Capabilities added:</strong></p><ul><li>Multi-line function definitions with templates</li><li>Class and struct definitions with methods</li><li>Template classes and functions</li><li>Lambda expressions and captures</li><li>Proper scope handling for nested definitions</li><li>STL container support (vector, map, set, etc.)</li></ul>"
      },
      {
        "date": "2025-11-26",
        "display_date": "November 26, 2025",
        "title": "UI Polish & User Experience Refinements",
        "content": "<p>Focused on polish and user experience with numerous small improvements that enhance daily usage.</p><p><strong>UX enhancements:</strong></p><ul><li>Auto-sizing cells based on content</li><li>Collapsible output sections to reduce clutter</li><li>Borderless editing for cleaner appearance</li><li>Improved button styling with rounded corners</li><li>Consistent spacing and padding throughout UI</li><li>Dark theme optimization for extended use</li><li>Removed scrollbars for modern, clean look</li></ul>"
      },
      {
        "date": "2025-11-25",
        "display_date": "November 25, 2025",
        "title": "Enhanced Error Reporting & Debugging",
        "content": "<p>Overhauled error reporting system to provide clear, actionable feedback on compilation and runtime errors.</p><p><strong>Error handling improvements:</strong></p><ul><li>Compilation errors displayed with line numbers</li><li>Color-coded error messages (red) vs warnings (orange)</li><li>Runtime error capture with stack trace info</li><li>Clear separation of compiler vs runtime errors</li><li>Helpful error messages for common mistakes</li></ul>"
      },
      {
        "date": "2025-11-24",
        "display_date": "November 24, 2025",
        "title": "Execution Order Tracking & Cell Counters",
        "content": "<p>Added Jupyter-style execution counters showing cell run history. Implemented visual feedback for execution state.</p><p><strong>Improvements:</strong></p><ul><li>In [n]: style labels showing execution order</li><li>Execution counter increments on each run</li><li>Visual distinction between executed and unexecuted cells</li><li>Execution time display in output sections</li><li>Color-coded output (green for success, red for errors)</li></ul>"
      },
      {
        "date": "2025-11-22",
        "display_date": "November 22, 2025",
        "title": "Keyboard Shortcuts & Menu System",
        "content": "<p>Built comprehensive keyboard shortcut system with native macOS integration. Added menu bar with organized commands and help documentation.</p><p><strong>Features:</strong></p><ul><li>Native shortcuts: Cmd+C/V/Z, Cmd+A, Shift+Enter</li><li>Custom shortcuts: Ctrl+Shift+C/M for cell insertion</li><li>Menu bar with File/Edit/Insert/View/Help sections</li><li>Keyboard shortcut reference in Help menu</li><li>Shortcut labels displayed next to menu items</li></ul>"
      },
      {
        "date": "2025-11-21",
        "display_date": "November 21, 2025",
        "title": "Smart Variable Update System",
        "content": "<p>Implemented intelligent variable handling that allows redeclarations without compilation errors. This breakthrough feature enables true notebook-style variable persistence.</p><p><strong>Technical solution:</strong></p><ul><li>Parser detects variable declarations vs assignments</li><li>Execution context tracks current variable values</li><li>Code regeneration updates variable initialization values</li><li>Eliminates 'redefinition' errors common in traditional C++ compilation</li><li>Enables natural workflow: declare once, update freely</li></ul>"
      },
      {
        "date": "2025-11-20",
        "display_date": "November 20, 2025",
        "title": "Variable Inspector & Sidebar Outline",
        "content": "<p>Developed comprehensive sidebar system with multiple inspector panels for enhanced code navigation and state visibility.</p><p><strong>Sidebar components:</strong></p><ul><li><strong>Sections panel:</strong> Hierarchical view of markdown headings</li><li><strong>Variables panel:</strong> Real-time display of global variables with types</li><li><strong>Functions panel:</strong> List of all defined functions with signatures</li><li><strong>Classes panel:</strong> Overview of class definitions</li><li><strong>Variable Inspector:</strong> Detailed type and value information</li><li>Collapsible sections with color-coded entries</li></ul>"
      },
      {
        "date": "2025-11-18",
        "display_date": "November 18, 2025",
        "title": "Markdown Rendering & Documentation Cells",
        "content": "<p>Added markdown cell support with imgui_markdown integration. Implemented live preview toggle and custom styling for documentation.</p><p><strong>Markdown capabilities:</strong></p><ul><li>Heading hierarchy support (H1/H2/H3) with dynamic font sizing</li><li>Edit/preview mode toggling</li><li>Professional typography (24pt H1, 20pt H2, 17pt H3)</li><li>Inline code and emphasis rendering</li><li>Clean, readable formatting with proper spacing</li></ul>"
      },
      {
        "date": "2025-11-17",
        "display_date": "November 17, 2025",
        "title": "Text Editor Integration & Syntax Highlighting",
        "content": "<p>Integrated ImGuiColorTextEdit for professional code editing with C++ syntax highlighting. Configured custom color schemes and editor behavior.</p><p><strong>Features implemented:</strong></p><ul><li>C++20 syntax highlighting with keyword recognition</li><li>Line numbering and cursor position tracking</li><li>Native clipboard integration (Cmd+C/V/Z on macOS)</li><li>Auto-indentation and tab behavior</li><li>Custom font sizing (18pt for readability)</li></ul>"
      },
      {
        "date": "2025-11-16",
        "display_date": "November 16, 2025",
        "title": "Cell System & Execution Engine Implementation",
        "content": "<p>Developed the core cell-based architecture supporting both code and markdown cells. Implemented the execution engine with persistent context management.</p><p><strong>Technical details:</strong></p><ul><li>Created <code>Cell</code> class hierarchy with code and markdown variants</li><li>Built <code>ExecutionEngine</code> with temporary file compilation strategy</li><li>Implemented <code>ExecutionContext</code> for tracking variables, functions, and classes</li><li>Developed smart code parser to detect declarations vs statements</li><li>Added output capture and error reporting with execution timing</li></ul>"
      },
      {
        "date": "2025-11-15",
        "display_date": "November 15, 2025",
        "title": "Project Initialization & Core Architecture",
        "content": "<p>Established project foundation with CMake build system and ImGui integration. Set up SDL2 window management and OpenGL rendering context using GLAD.</p><p><strong>Key accomplishments:</strong></p><ul><li>Created modular project structure with separation of UI, execution engine, and utilities</li><li>Integrated third-party dependencies (ImGui, SDL2, TextEditor)</li><li>Implemented basic window and rendering loop</li><li>Configured C++20 compilation pipeline</li></ul>"
      }
    ],
    "url": "https://github.com/Jeevan-04/cpp-notebook"
  },
  "vistara": {
    "title": {
      "en": "Vistara Spatial Allocator",
      "sa": "\u0935\u093f\u0938\u094d\u0924\u093e\u0930\u093e-\u0938\u094d\u092e\u0943\u0924\u093f\u0928\u093f\u092f\u093e\u092e\u0915\u0903"
    },
    "status": {
      "en": "Systems Software",
      "sa": "\u0924\u0928\u094d\u0924\u094d\u0930\u092a\u094d\u0930\u0923\u093e\u0932\u0940"
    },
    "role": {
      "en": "Developer",
      "sa": "\u0935\u093f\u0915\u093e\u0938\u0915\u0903"
    },
    "abstract": {
      "en": "High-performance spatial memory allocator tracking provenance and latency boundaries across hardware layers.",
      "sa": "\u0938\u094d\u092e\u0943\u0924\u093f\u0938\u094d\u0925\u093e\u0928\u093e\u0928\u093e\u0902 \u0935\u0947\u0917\u092f\u0941\u0915\u094d\u0924\u0902 \u0935\u093f\u0924\u0930\u0923\u0902 \u0915\u0941\u0930\u094d\u0935\u0928\u094d \u0932\u0948\u091f\u0947\u0902\u0938\u0940-\u0938\u0940\u092e\u093e\u0938\u0941 \u0915\u093e\u0930\u094d\u092f\u0915\u093e\u0930\u093f \u0938\u094d\u092e\u0943\u0924\u093f\u0928\u093f\u092f\u093e\u092e\u0915\u0938\u093e\u0927\u0928\u092e\u094d\u0964"
    },
    "about": {
      "en": "Vistara was conceptualized as an exploration of space and structure, aiming to bridge the gap between abstract computational models and physical spatial allocation. It represents a journey into optimizing constrained resources, born from the need to organize and map domains effectively.",
      "sa": "अमूर्तसङ्गणकीयप्रतिमानानां भौतिकस्थानविन्यासस्य च मध्यस्य दूरीकरणाय विस्तारा-प्रकल्पः परिकल्पितः। सीमितसंसाधनानाम् अनुकूलनाय एषः एकः प्रयासः अस्ति।"
    },
    "philosophy": {
      "en": "Verifiable bounds on latency and spatial alignment are crucial for real-time symbolic computation, treating memory locations as physical logic blocks.",
      "sa": "\u0938\u094d\u092e\u0943\u0924\u093f\u092a\u094d\u0930\u092c\u0928\u094d\u0927\u0928\u0938\u094d\u092f \u0935\u0947\u0917\u0903 \u0938\u0924\u094d\u092f\u093e\u092a\u0928\u0940\u092f\u0924\u093e \u091a \u0938\u0919\u094d\u0917\u0923\u0928\u0938\u094d\u092f \u092e\u0942\u0932\u093e\u0927\u093e\u0930\u094c \u0938\u094d\u0924\u0903\u0964 \u0935\u093f\u0938\u094d\u0924\u093e\u0930\u093e \u0938\u094d\u092e\u0943\u0924\u093f\u0916\u0923\u094d\u0921\u093e\u0928\u094d \u092d\u094c\u0924\u093f\u0915\u0924\u093e\u0930\u094d\u0915\u093f\u0915\u0915\u0915\u094d\u0937\u093e\u0935\u0924\u094d \u0935\u094d\u092f\u0935\u0939\u0930\u0924\u093f\u0964"
    },
    "logs": [
      {
        "id": "log-2025-12-26",
        "date": "2025-12-26",
        "display_date": "DECEMBER 26, 2025",
        "title": "Reality Synthesis & The Velvet Horizon",
        "content": "The final sprint to perfection. We implemented <strong>Frequency Separation</strong> in <em>V11 (Reality Synthesis)</em> to graft real high-frequency textures (pores, asphalt) onto our generated structure. <br><br>However, this introduced sensor noise. We countered with <em>V12 (Crystal Reality)</em> using Bilateral Filtering to denoise the source, and finally <em>V13 (Velvet Horizon)</em>, which introduced the <strong>Infinite Mirror</strong> technique to mathematically guarantee zero black pixels at the edges, creating a truly seamless, infinite canvas."
      },
      {
        "id": "log-2025-12-25",
        "date": "2025-12-25",
        "display_date": "DECEMBER 25, 2025",
        "title": "Structure, Atmosphere & The Plastic Problem",
        "content": "Addressed the 'uncanny valley' of extended video. While V6 was stable, the extensions looked smooth and plastic compared to the gritty original film. <br><br><strong>Innovation:</strong> We introduced <em>V9 (Structural Neutral Continuation)</em> to propagate lines and geometry mathematically, and <em>V10 (Atmospheric Immersion)</em> to analyze and synthesize film grain. This fixed the geometry but left the textures feeling painted rather than photographed."
      },
      {
        "id": "log-2025-12-24",
        "date": "2025-12-24",
        "display_date": "DECEMBER 24, 2025",
        "title": "Foundation & The Temporal Mosaic",
        "content": "Initiated the <strong>Vist\u0101ra</strong> project with the goal of aspect-ratio independence. We moved rapidly from <em>V0 (Basic Decode)</em> to <em>V6 (Context-Aware Mosaic)</em>. <br><br><strong>Key Breakthrough:</strong> We discovered that per-frame inpainting lacked temporal consistency. We shifted to a <strong>Shot-Level Mosaic</strong> approach, using Affine Transformations to track the camera's path and build a unified background 'stage'. This allowed us to look 'through' the moving characters to see the background behind them, creating a ground truth for the extensions."
      }
    ],
    "url": "https://github.com/Jeevan-04"
  },
  "invariant": {
    "link": "https://github.com/Jeevan-04/Invariant",
    "title": {
      "en": "Invariant Logic Solver",
      "sa": "\u0907\u0928\u094d\u0935\u0947\u0930\u093f\u092f\u0923\u094d\u091f\u094d-\u0938\u0940\u092e\u093e\u0936\u094b\u0927\u0915\u0903"
    },
    "status": {
      "en": "Logic Solver",
      "sa": "\u0924\u0930\u094d\u0915\u0936\u094b\u0927\u0915\u0903"
    },
    "role": {
      "en": "Lead Developer",
      "sa": "\u092e\u0941\u0916\u094d\u092f\u0935\u093f\u0915\u093e\u0938\u0915\u0903"
    },
    "abstract": {
      "en": "Verifiable constraints solver enforcing assertions and logical limits on neural network generative models.",
      "sa": "\u0924\u093e\u0930\u094d\u0915\u093f\u0915\u0938\u0940\u092e\u093e\u0903 \u0938\u0924\u094d\u092f\u093e\u092a\u094d\u092f \u091c\u0928\u0930\u0947\u091f\u093f\u0935-\u092e\u0949\u0921\u0932\u094d\u0938\u094d-\u0909\u092a\u0930\u093f \u0928\u093f\u092f\u092e\u092c\u0928\u094d\u0927\u0928\u0915\u093e\u0930\u093f \u0924\u0930\u094d\u0915\u0924\u0928\u094d\u0924\u094d\u0930\u092e\u094d\u0964"
    },
    "about": {
      "en": "Invariant was born from the realization that current AI safety mechanisms—probabilistic alignment and safety prompting—are fundamentally brittle. I wanted to build a system that acts like an operating system kernel for AI, enforcing constraints architecturally. The journey involved moving to a real-time Reference Monitor in C++ that intercepts the token stream, shifting AI safety from 'trust' to 'cryptographic verification'.",
      "sa": "कृत्रिमबुद्धेः सुरक्षाप्रणालीनां दौर्बल्यं ज्ञात्वा इन्वेरियन्ट्-तन्त्रस्य विकासः कृतः। अस्य लक्ष्यं तान्त्रिकरूपेण सुरक्षिततायाः प्रामाणिकं प्रवर्तनम् अस्ति।"
    },
    "philosophy": {
      "en": "Enforcing hard logical constraints on statistical systems ensures safety, verifiability, and alignment to formal invariants.",
      "sa": "\u0938\u093e\u0919\u094d\u0916\u094d\u092f\u093f\u0915\u0940\u092f\u092a\u094d\u0930\u0923\u093e\u0932\u0940\u0937\u0941 \u0924\u093e\u0930\u094d\u0915\u093f\u0915\u0928\u093f\u092f\u092e\u093e\u0928\u093e\u0902 \u092c\u0932\u0940\u0915\u0930\u0923\u0902 \u0938\u0941\u0930\u0915\u094d\u0937\u093e\u0902 \u0938\u0924\u094d\u092f\u093e\u092a\u0928\u0940\u092f\u0924\u093e\u0902 \u091a \u0926\u0926\u093e\u0924\u093f\u0964 \u0907\u0928\u094d\u0935\u0947\u0930\u093f\u092f\u0923\u094d\u091f\u094d \u0905\u0928\u093f\u0936\u094d\u091a\u093f\u0924\u0924\u093e\u092f\u093e\u0903 \u0909\u092a\u0930\u093f \u0924\u093e\u0930\u094d\u0915\u093f\u0915\u0902 \u092c\u0928\u094d\u0927\u0928\u0902 \u0915\u0930\u094b\u0924\u093f\u0964"
    },
    "logs": [
      {
        "date": "2026-01-04",
        "display_date": "January 04, 2026",
        "title": "Phase 12: Cryptographic Signatures",
        "content": "Finalized V1 Security: <b>Ed25519 Signatures</b>. <br>Integrated `libsodium`/`cryptography` into the receipt generation. <br>Every Proof ID is now signed by the Node's private key. This provides non-repudiation: if the Kernel says it ran, it definitively ran."
      },
      {
        "date": "2026-01-04",
        "display_date": "January 04, 2026",
        "title": "Phase 11: Scalable Native Hashing",
        "content": "Optimized Context Integrity. <br>Ported the file hashing logic from Python to native C++. <br>The system can now hash Gigabyte-scale RAG context files with near-zero latency, maintaining strict attribution without performance penalties."
      },
      {
        "date": "2026-01-04",
        "display_date": "January 04, 2026",
        "title": "Phase 10: Active Kernel Logic",
        "content": "Deployed <b>Active Intervention</b>. <br>Implemented a C++ 'Rolling Buffer' regex engine. <br>The Kernel now actively aborts execution mid-stream if a policy violation (like 'Imagine if...') is detected, guaranteeing that forbidden content never completes."
      },
      {
        "date": "2026-01-04",
        "display_date": "January 04, 2026",
        "title": "Phase 9: UI & Inspection",
        "content": "Launched <b>Invariant UI v1.0</b>. <br>Built a Streamlit interface that visualizes the 'Kernel Stream'. <br>Users can see the 'Proof of Execution' badge and inspect the full JSON receipt for every interaction, making the infrastructure transparent."
      },
      {
        "date": "2026-01-03",
        "display_date": "January 03, 2026",
        "title": "Phase 8: Token-Level Control",
        "content": "Major Breakthrough: Moved from blob-checking to <b>Stream Inspection</b>. <br>The C++ Kernel now intercepts the model's output <i>token by token</i>. <br>This allows precise, real-time intervention at the byte level, acting as a true Operating System Kernel for the model process."
      },
      {
        "date": "2026-01-03",
        "display_date": "January 03, 2026",
        "title": "Phase 7: The Orchestrator",
        "content": "Unified all components into a single <b>Orchestrator</b> engine. <br>Centralized lifecycle management: Identity -> Policy -> Model -> Execution -> Proof. <br>Ensures that no step can be skipped and the receipt is comprehensive."
      },
      {
        "date": "2026-01-03",
        "display_date": "January 03, 2026",
        "title": "Phase 6: Replay Verification",
        "content": "Implemented <b>Execution Replay</b>. <br>The system can now persist full 'Execution Receipts' (Graph + Proof) and mathematically verify them later. <br>Verified: Replaying an execution produces an identical proof <i>if and only if</i> the context, policy, and code remain unchanged. Detects context rot immediately."
      },
      {
        "date": "2026-01-03",
        "display_date": "January 03, 2026",
        "title": "Phase 5: Architecture & Hardening",
        "content": "Finalized <b>Causality-Bound Execution</b> architecture. <br>Implemented canonical context sorting in C++ to ensure deterministic proofs regardless of loading order. <br>Delivered `architecture.md` defining the cryptographic schema and `verify_complete.py` suite proving end-to-end policy enforcement, attribution, and replay stability."
      },
      {
        "date": "2026-01-03",
        "display_date": "January 03, 2026",
        "title": "Phase 4: Multi-Context Attribution",
        "content": "Enabled <b>Context Attribution</b>. <br>The system now cryptographically binds the Proof ID to the exact content of all context files (e.g., RAG docs). <br>Verified: Modifying a single character in a context file results in a completely different execution proof, ensuring strict version control at the C++ boundary."
      },
      {
        "date": "2026-01-03",
        "display_date": "January 03, 2026",
        "title": "Phase 3: Policy Enforcement Engine",
        "content": "Enabled the <b>Policy Engine</b>. <br>Defined a JSON Policy DSL for declaring security invariants. <br>Integrated a C++ parser to load `safety.json` and enforce regex rules. <br>Verified <b>Pre-Check Security</b>: 'DROP TABLE' directives are intercepted and aborted by the C++ boundary <i>before</i> reaching the model adapter."
      },
      {
        "date": "2026-01-03",
        "display_date": "January 03, 2026",
        "title": "Phase 2: Replayability & Proof Engine",
        "content": "Activated the <b>Proof Engine</b>. <br>Implemented a C++ hashing mechanism to generate immutable, deterministic execution proofs. <br>Verified <b>Replayability</b>: Identical inputs and seeds produce identical proof hashes (`inv_v0_...`). <br>Verified <b>Invariance</b>: Changing a single character of input or seed drastically changes the proof hash, guaranteeing execution integrity."
      },
      {
        "date": "2026-01-03",
        "display_date": "January 03, 2026",
        "title": "Phase 1: Execution Boundary Wired",
        "content": "Implemented the <b>Execution Boundary</b>. <ol><li>Created <b>Model Adapters</b> (OpenAI, Mock) to abstract providers.</li><li>Built the <b>Python Orchestrator</b> `Invariant.execute()` as the mandatory entry point.</li><li>Compiled <b>pybind11 bindings</b> connecting Python to the C++ Enforcement Plane.</li></ol>Verified the end-to-end flow: `Python Input -> Orchestrator -> C++ Boundary -> Mock Model -> Locked Proof`. The lock is now live."
      },
      {
        "date": "2026-01-03",
        "display_date": "January 03, 2026",
        "title": "Phase 0: Core Definitions",
        "content": "Formalized the <b>Control Plane</b> data structures in Python. implemented strict, immutable definitions for: <ul><li><b>Identity</b>: Mandatory user, role, org binding.</li><li><b>ModelSpec</b>: Frozen config with seed and decoding strategy.</li><li><b>ExecutionGraph</b>: The canonical, hash-addressable representation of a planned execution.</li></ul>Scaffolded the C++ <i>ExecutionBoundary</i> interface to enforce these definitions downstream."
      },
      {
        "date": "2026-01-03",
        "display_date": "January 03, 2026",
        "title": "Project Initialization",
        "content": "Initialized the <b>Invariant</b> project structure. <br><br>Established the core axioms: <ol><li><b>Admissibility</b>: Output exists &hArr; allowed by policy.</li><li><b>Replayability</b>: Execution is fully reproducible.</li><li><b>Attribution</b>: All outputs bind to identity and config.</li></ol>Defined the architectural split: Python (Control) vs. C++ (Enforcement). <br>Created the initial roadmap starting with Phase 0 (Formal Definitions) and Phase 1 (The Boundary)."
      }
    ],
    "url": "https://github.com/Jeevan-04/Invariant"
  }
};
