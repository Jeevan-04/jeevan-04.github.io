


import { SimulationEngine } from './sim/engine.js';
import { SCENARIOS } from './sim/scenarios.js?v=25';

// 1. Sidebar Injector (Full Syllabus)
const NAVIGATION = [
    {
        title: "Part 0: The Preamble",
        items: [
            { href: "ch00.html", text: "00. The Lie" }
        ]
    },
    {
        title: "Part I: The Switch",
        items: [
            { href: "ch01.html", text: "01. The Switch" },
            { href: "ch02.html", text: "02. The Logic Gate" },
            { href: "ch03.html", text: "03. The Clock" },
            { href: "ch04.html", text: "04. Memory (State)" }
        ]
    },
    {
        title: "Part II: The Wiring",
        items: [
            { href: "ch05.html", text: "05. The Bus" },
            { href: "ch06.html", text: "06. The Adder" },
            { href: "ch07.html", text: "07. The Program Counter" },
            { href: "ch08.html", text: "08. The Instruction" },
            { href: "ch09.html", text: "09. The CPU" }
        ]
    },
    {
        title: "Part III: The Operating System",
        items: [
            { href: "ch10.html", text: "10. The Hierarchy" },
            { href: "ch11.html", text: "11. The Cache Line" },
            { href: "ch12.html", text: "12. The Watcher (Prefetch)" },
            { href: "ch13.html", text: "13. Translation (Virtual Memory)" },
            { href: "ch14.html", text: "14. Coherence (MESI)" }
        ]
    },
    {
        title: "Part IV: Negotiation",
        items: [
            { href: "ch15.html", text: "15. Gravity (Stacks)" },
            { href: "ch16.html", text: "16. Waiting Lines (Queues)" },
            { href: "ch17.html", text: "17. Fragmentation (Lists)" },
            { href: "ch18.html", text: "18. Probability (Hashes)" },
            { href: "ch19.html", text: "19. Hierarchy (Trees)" }
        ]
    },
    {
        title: "Part V: The CPU",
        items: [
            { href: "ch20.html", text: "20. The Factory" },
            { href: "ch20-5.html", text: "20.5. I-Cache" },
            { href: "ch21.html", text: "21. Illusion of Order" },
            { href: "ch22.html", text: "22. The Oracle" },
            { href: "ch23.html", text: "23. When Oracle Fails" },
            { href: "ch24.html", text: "24. The CPU Learns You" }
        ]
    },
    {
        title: "Part VI: Algorithms",
        items: [
            { href: "ch25.html", text: "25. Why Looking Hurts" },
            { href: "ch26.html", text: "26. Why Halving Works" },
            { href: "ch27.html", text: "27. Why Order Fails" },
            { href: "ch28.html", text: "28. Why Distance Lies" },
            { href: "ch29.html", text: "29. When Structure Collapses" }
        ]
    },
    {
        title: "Part VII: Entropy",
        items: [
            { href: "ch30.html", text: "30. Entropy Always Wins" },
            { href: "ch31.html", text: "31. Divide and Suffer" },
            { href: "ch32.html", text: "32. The Page Is the Atom" },
            { href: "ch33.html", text: "33. Thrashing" }
        ]
    },
    {
        title: "Part VIII: The Front-End Lie",
        items: [
            { href: "ch34.html", text: "34. The Other Cache" },
            { href: "ch35.html", text: "35. Decode Is Not Free" },
            { href: "ch36.html", text: "36. The History Tables" },
            { href: "ch37.html", text: "37. When Learning Breaks" }
        ]
    },
    {
        title: "Part IX: Using Memory to Cheat",
        items: [
            { href: "ch38.html", text: "38. Using Memory to Cheat" },
            { href: "ch39.html", text: "39. Arithmetic Intensity" },
            { href: "ch40.html", text: "40. Libraries Are Weapons" },
            { href: "ch41.html", text: "41. Nothing Is Free" }
        ]
    }
];

function injectSidebar() {
    const sidebar = document.querySelector('.toc-sidebar');
    if (!sidebar) {
        console.error("Sidebar container not found!");
        return;
    }

    // Determine path context
    const isChapter = window.location.pathname.includes('/chapters/');
    const rootPath = isChapter ? '../index.html' : 'index.html';
    const linkPrefix = isChapter ? '' : 'chapters/';
    const faviconPath = isChapter ? '../favicon.png' : 'favicon.png';

    // 0. Inject Favicon (if missing)
    if (!document.querySelector('link[rel="icon"]')) {
        const link = document.createElement('link');
        link.rel = 'icon';
        link.type = 'image/png';
        link.href = faviconPath;
        document.head.appendChild(link);
    }

    let html = `<div class="toc-sidebar-inner">
        <div class="logo-area">
            <a href="${rootPath}" class="logo-title">Computational Reality</a>
            <span class="logo-subtitle">A Bottom Up View of the Machine</span>
        </div>
    `;

    NAVIGATION.forEach(group => {
        html += `<div class="nav-group"><div class="nav-header">${group.title}</div>`;
        group.items.forEach((link, index) => {
            const fullLink = linkPrefix + link.href;
            const isActive = window.location.pathname.endsWith(link.href) ? 'active' : '';
            html += `<a href="${fullLink}" class="nav-link ${isActive}">${link.text}</a>`;
        });
        html += `</div>`;
    });

    html += `</div>`;
    sidebar.innerHTML = html;

    // Inject Go Up Button
    const goUp = document.createElement('button');
    goUp.id = 'go-up-btn';
    goUp.innerHTML = '&#8593;'; // Up Arrow
    goUp.onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });
    document.body.appendChild(goUp);

    console.log("Sidebar injected.");
}

// 2. Simulator Bootstrap
class SimController {
    constructor() {
        this.engines = {};
    }

    init() {
        const containers = document.querySelectorAll('.sim-embed');
        containers.forEach(el => {
            const id = el.id;
            const scenarioKey = el.dataset.scenario;
            console.log(`Checking mount for: ${id} [${scenarioKey}]`);

            if (SCENARIOS[scenarioKey]) {
                console.log(`Mounting ${scenarioKey}...`);
                this.mount(id, SCENARIOS[scenarioKey]);
            } else {
                console.error(`Scenario not found: ${scenarioKey}. Available:`, Object.keys(SCENARIOS));
            }
        });
    }

    mount(containerId, config) {
        // Safe check for constructor
        if (!config.model || !config.renderer) {
            console.error(`Invalid config for scenario: ${containerId}`);
            return;
        }

        const engine = new SimulationEngine(
            new config.model(),
            new config.renderer(containerId),
            { invariants: config.invariants }
        );
        this.engines[containerId] = engine;
        engine.step(); // Initial Render
    }

    // Global Helper
    input(id, action) {
        if (this.engines[id]) {
            this.engines[id].handleInput(action);
        }
    }
}

// Init
console.log("Initializing Main Controller...");
injectSidebar();

// Global Error Handler for user feedback
window.onerror = function (msg, url, lineNo, columnNo, error) {
    const div = document.createElement('div');
    div.style.position = 'fixed';
    div.style.bottom = '10px';
    div.style.left = '10px';
    div.style.background = 'red';
    div.style.color = 'white';
    div.style.padding = '10px';
    div.style.zIndex = '9999';
    div.style.fontFamily = 'monospace';
    div.innerText = "Error: " + msg;
    document.body.appendChild(div);
    return false;
};

function initSimulators() {
    try {
        if (document.querySelectorAll('.sim-embed').length > 0) {
            window.sim = new SimController();
            window.sim.init();
            console.log("Simulators initialized successfully.");
        } else {
            console.log("No sim-embed found on this page.");
        }
    } catch (e) {
        console.error("Sim Init Failed:", e);
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSimulators);
} else {
    initSimulators();
}

