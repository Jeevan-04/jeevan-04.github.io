/**
 * Immutable Registry Data Store
 * Antigravity & Jeevan Naidu © 2023
 */

const PROJECTS_DATA = {
  /*
  "episteme": {
    "link": "https://github.com/Jeevan-04/epistemic-reasoning-core",
    "title": {
      "en": "Episteme Logic Engine",
      "sa": "एपिस्टीमी-तर्कतन्त्रम्"
    },
    "status": {
      "en": "Research Prototype",
      "sa": "सक्रियप्रकल्पः"
    },
    "role": {
      "en": "Developer",
      "sa": "मुख्यसंरचयिता"
    },
    "abstract": {
      "en": "A research prototype exploring structured knowledge representation, defeasible inference and the inspection of computational conclusions.",
      "sa": "अपूरणीयतर्कणाय एकः सोपानबद्धः प्रमाणधरणप्रारूपः। अयं भाषाविश्लेषणं, विश्वाससङ्ग्रहणं, वादनिर्माणं, प्रमाणोत्पादनं च परस्परं पृथक् करोति।"
    },
    "about": {
      "en": "Episteme is an experimental reasoning system concerned with the representation and evaluation of structured beliefs. Its design separates components for input interpretation, knowledge storage and inference. The project examines how explicit constraints and traceable derivations may support more inspectable computational conclusions. Its current capabilities and limitations are determined by the implementation and available tests.",
      "sa": "आधुनिककृत्रिमबुद्धेः भ्रान्तिपूर्णतर्कणस्य निराकरणाय एपिस्टीमी-तन्त्रस्य जन्म अभवत्। अस्य लक्ष्यं तादृशस्य तन्त्रस्य निर्माणमासीत् यत् स्वविश्वासस्य कारणं जानाति अज्ञाने च मौनं धारयति।"
    },
    "philosophy": {
      "en": "The project investigates whether explicit representations of evidence, inference and conflict can make the derivation of conclusions easier to inspect. This is a design objective rather than a claim that the system resolves all forms of contradiction.",
      "sa": "तर्काय विश्वासमूलस्य स्वच्छता आवश्यकी। एपिस्टीमी-तन्त्रं प्रतीकात्मकप्रमाणरचनानां बलीकरणं करोति येन विरोधे सति तर्कतन्त्रं विना अनुमानेन निर्णयं करोति।"
    },
    "logs": [],
    "url": "https://github.com/Jeevan-04/epistemic-reasoning-core"
  },
  */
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
      "en": "An independent digital humanities project exploring the organisation and preservation of classical Sanskrit texts and related source materials.",
      "sa": "अभिजातसंस्कृतग्रन्थानां संरचनात्मकसङ्गणकीयसंरक्षणाय अन्वेषणात्मकप्रकल्पः।"
    },
    "about": {
      "en": "Nirukti is an independent digital humanities initiative focused on classical Indian texts and technical traditions. Its work includes the organisation of textual and media materials and exploratory ways of presenting historical and architectural knowledge. The project includes study of sources such as the Mānasāra and related Śilpaśāstra literature; interpretations and reconstructions are treated as research work rather than established historical conclusions.",
      "sa": "भारतीयज्ञानपरम्परायाः संरक्षणार्थं सङ्गणकीयदृष्ट्या अयं प्रकल्पः आरब्धः। ऋग्वेदादिग्रन्थानां सङ्कलनं कृत्वा तेषां छन्दोनियमानुसारं संरक्षणात् अयं ज्ञानसङ्ग्रहः निर्मितः।"
    },
    "philosophy": {
      "en": "The project treats digital preservation as both a textual and an engineering problem, with attention to source fidelity, metadata, organisation and long-term accessibility.",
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
      "en": "Computational Reality is an interactive educational project that presents computation through a sequence of layers, from digital logic and circuits to processors, memory and operating-system abstractions. It combines explanatory material with browser-based simulations intended to make selected mechanisms observable.",
      "sa": "आधुनिकसङ्गणनस्य रहस्योद्घाटनाय अयं प्रक्रमः आरब्धः। भौतिककणादारभ्य प्रचालनतन्त्रपर्यन्तं सम्पूर्णशृङ्खलायाः ज्ञानार्थम् अयं एकः संवादमयः प्रयासः अस्ति।"
    },
    "philosophy": {
      "en": "The project uses bottom-up explanations and interactive models to examine how higher-level computational behaviour depends on lower-level mechanisms.",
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
      "en": "Loom is an experimental C++ notebook environment intended to support iterative development and execution across cells. It explores persistent execution state and interactive workflows for systems programming. The native and browser-based components should be assessed against the features available in the current implementation.",
      "sa": "सी++ भाषायां संवादात्मकविकासाय अस्य साधनस्य निर्माणम् अभवत्। अजगरभाषायाः (Python) इव त्वरितपरीक्षणार्थं नूतनतन्त्रस्य विकासः अत्र कृतः।"
    },
    "philosophy": {
      "en": "The project explores the trade-offs involved in combining compiled-language execution with an interactive notebook workflow.",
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
      "en": "Exploratory Project",
      "sa": "\u0924\u0928\u094d\u0924\u094d\u0930\u092a\u094d\u0930\u0923\u093e\u0932\u0940"
    },
    "role": {
      "en": "Developer",
      "sa": "\u0935\u093f\u0915\u093e\u0938\u0915\u0903"
    },
    "abstract": {
      "en": "An exploratory systems project concerning memory allocation, spatial organisation and the representation of memory regions.",
      "sa": "\u0938\u094d\u092e\u0943\u0924\u093f\u0938\u094d\u0925\u093e\u0928\u093e\u0928\u093e\u0902 \u0935\u0947\u0917\u092f\u0941\u0915\u094d\u0924\u0902 \u0935\u093f\u0924\u0930\u0923\u0902 \u0915\u0941\u0930\u094d\u0935\u0928\u094d \u0932\u0948\u091f\u0947\u0902\u0938\u0940-\u0938\u0940\u092e\u093e\u0938\u0941 \u0915\u093e\u0930\u094d\u092f\u0915\u093e\u0930\u093f \u0938\u094d\u092e\u0943\u0924\u093f\u0928\u093f\u092f\u093e\u092e\u0915\u0938\u093e\u0927\u0928\u092e\u094d\u0964"
    },
    "about": {
      "en": "Vistara is an exploratory project concerning the organisation of memory and computational resources. Its design ideas require further implementation and evaluation before performance or correctness properties can be claimed.",
      "sa": "अमूर्तसङ्गणकीयप्रतिमानानां भौतिकस्थानविन्यासस्य च मध्यस्य दूरीकरणाय विस्तारा-प्रकल्पः परिकल्पितः। सीमितसंसाधनानाम् अनुकूलनाय एषः एकः प्रयासः अस्ति।"
    },
    "philosophy": {
      "en": "The project considers how resource constraints and memory layout can be represented in systems software.",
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
      "en": "Exploratory Project",
      "sa": "\u0924\u0930\u094d\u0915\u0936\u094b\u0927\u0915\u0903"
    },
    "role": {
      "en": "Lead Developer",
      "sa": "\u092e\u0941\u0916\u094d\u092f\u0935\u093f\u0915\u093e\u0938\u0915\u0903"
    },
    "abstract": {
      "en": "An exploratory concept concerning constraints and invariants in computational systems.",
      "sa": "\u0924\u093e\u0930\u094d\u0915\u093f\u0915\u0938\u0940\u092e\u093e\u0903 \u0938\u0924\u094d\u092f\u093e\u092a\u094d\u092f \u091c\u0928\u0930\u0947\u091f\u093f\u0935-\u092e\u0949\u0921\u0932\u094d\u0938\u094d-\u0909\u092a\u0930\u093f \u0928\u093f\u092f\u092e\u092c\u0928\u094d\u0927\u0928\u0915\u093e\u0930\u093f \u0924\u0930\u094d\u0915\u0924\u0928\u094d\u0924\u094d\u0930\u092e\u094d\u0964"
    },
    "about": {
      "en": "Invariant is an exploratory project investigating whether explicit constraints can be used to govern selected behaviours of computational or generative systems. The available implementation and evaluation are not sufficient to claim formal guarantees, cryptographic verification or comprehensive AI safety.",
      "sa": "कृत्रिमबुद्धेः सुरक्षाप्रणालीनां दौर्बल्यं ज्ञात्वा इन्वेरियन्ट्-तन्त्रस्य विकासः कृतः। अस्य लक्ष्यं तान्त्रिकरूपेण सुरक्षिततायाः प्रामाणिकं प्रवर्तनम् अस्ति।"
    },
    "philosophy": {
      "en": "The project explores the relationship between statistical model outputs and externally specified constraints. Its safety and verification properties remain open questions requiring formal specification and testing.",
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
