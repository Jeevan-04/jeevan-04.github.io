import os

ROOT = '/Users/jeevan/Desktop/personal-site'

def update_file(filename, replacements):
    path = os.path.join(ROOT, filename)
    if not os.path.exists(path):
        return
    with open(path, 'r', encoding='utf-8') as f:
        content = f.read()
    
    new_content = content
    for old, new in replacements:
        new_content = new_content.replace(old, new)
        
    if new_content != content:
        with open(path, 'w', encoding='utf-8') as f:
            f.write(new_content)
        print(f"Updated {filename}")

# Fix lab.html text
update_file('lab.html', [
    (
        '<span class="lang-en">A bottom-up visual laboratory tracing the physics of information from hardware logic gates up to virtual memory and OS operating layers. Includes 40+ interactive live simulators proving mechanical latency costs.</span>',
        '<span class="lang-en">A bottom-up exploration of computation, from logic gates and digital circuits through processors, memory, and operating-system abstractions. Includes interactive experiments for examining how computation changes across these layers.</span>'
    )
])

# Update computational_reality/index.html text
update_file('computational_reality/index.html', [
    (
        '''        <p>
            This is not a book about code. This is a book about the physics of information.
            We will trace the journey of a single bit from a miserable existence as a trapped electron in a
            capacitor, through the violence of the Arithmetic Logic Unit, across the frozen wastelands of
            Main Memory, and finally to the glowing output of your screen.
        </p>''',
        '''        <p>
            This is not primarily a book about code. It is an attempt to understand what computation looks like underneath the abstractions we normally program with.
            We will trace a single bit through logic, memory, processors, operating systems, and eventually the software that presents its result to us.
        </p>'''
    ),
    (
        '''        <div class="box box-measure">
            <span class="box-label">The Pedagogy of Pain</span>
            <p>
                We do not learn by reading definitions. We learn by seeing things break.
                Every chapter in this book includes a <strong>Live Simulator</strong> that proves
                the physics. You will not just read about a Cache Miss; you will watch the CPU stall
                and feel the cost of distance.
            </p>
        </div>''',
        '''        <div class="box box-measure">
            <span class="box-label">Interactive Pedagogy</span>
            <p>
                We do not learn by reading definitions. We learn by seeing things break.
                Every chapter in this book includes interactive experiments for examining how computation changes across these layers.
            </p>
        </div>'''
    )
])

# Update projects-data.js Episteme description and logs
update_file('js/projects-data.js', [
    (
        'A modular proof-carrying architecture for defeasible reasoning.',
        'Research prototype for inspectable defeasible reasoning.'
    ),
    (
        '''        philosophy: {
            en: "True reasoning requires transparency of lineage. Episteme enforces symbolic proof structures that evaluate argument attack graphs to resolve contradictions instead of guessing.",
            sa: "सत्यतर्काय पारदर्शकता आवश्यकी। एपिस्टीमी प्रतीकप्रमाणसंरचनाः उपयुज्य विवादमूलं शोधयति।"
        },''',
        '''        philosophy: {
            en: "Episteme is built around the idea that reasoning systems should preserve enough structured information about their inferences to make those inferences inspectable. The system represents arguments and their relationships explicitly, allowing conflicts between conclusions to be resolved through defined rules rather than hidden model behavior.",
            sa: "एपिस्टीमी-प्रणाली पारदर्शी-तर्कणस्य सिद्धान्ते आधारिता अस्ति, यत्र तर्काणां तेषां सम्बन्धानां च स्पष्टप्रदर्शनेन गूढमाडल्-व्यवहारस्य स्थाने निश्चितनियमैः विरोधानां समाधानं भवति।"
        },'''
    ),
    (
        '''        content: `
            <p>The Episteme architecture is an ongoing effort to decouple the stages of reasoning into explicit verifiable steps.</p>
            <ul style="margin-block-start: var(--spacing-sm); padding-left: 1.5rem; font-size: 1rem;">
                <li style="margin-bottom: 8px;"><b>Belief Base:</b> Unstructured language is parsed into structured symbolic beliefs with provenance tags.</li>
                <li style="margin-bottom: 8px;"><b>Argument Construction:</b> Beliefs are chained into arguments using strict or defeasible inference rules.</li>
                <li style="margin-bottom: 8px;"><b>Conflict Graph:</b> Opposing arguments are mapped into an attack graph (rebuttal, undercutting, undermining).</li>
                <li style="margin-bottom: 8px;"><b>Resolution:</b> Semantic evaluators resolve the graph (e.g., grounded semantics) to determine the justified conclusions.</li>
            </ul>
        `,''',
        '''        content: `
            <h3 style="margin-block-start: var(--spacing-sm); margin-block-end: var(--spacing-xs); font-size: 1.1rem; color: var(--color-ink);">Research Question</h3>
            <p style="margin-bottom: var(--spacing-md);">Can a reasoning system preserve an inspectable chain of inference while handling conflicting and defeasible information?</p>
            
            <h3 style="margin-block-end: var(--spacing-xs); font-size: 1.1rem; color: var(--color-ink);">Current Approach</h3>
            <p style="margin-bottom: var(--spacing-md);">Episteme separates knowledge representation, argument construction, conflict handling, and proof generation so that each stage can be examined independently.</p>
            <ul style="margin-block-start: var(--spacing-xs); margin-block-end: var(--spacing-md); padding-left: 1.5rem; font-size: 1rem;">
                <li style="margin-bottom: 8px;"><b>Belief Base:</b> Parsing into structured symbolic beliefs with provenance tags.</li>
                <li style="margin-bottom: 8px;"><b>Argument Construction:</b> Chaining beliefs using strict or defeasible inference rules.</li>
                <li style="margin-bottom: 8px;"><b>Conflict Graph:</b> Mapping opposing arguments into an attack graph.</li>
                <li style="margin-bottom: 8px;"><b>Resolution:</b> Evaluating the graph to determine justified conclusions.</li>
            </ul>
            
            <h3 style="margin-block-end: var(--spacing-xs); font-size: 1.1rem; color: var(--color-ink);">Current Status</h3>
            <p style="margin-bottom: var(--spacing-md);">Research prototype</p>
            
            <h3 style="margin-block-end: var(--spacing-xs); font-size: 1.1rem; color: var(--color-ink);">Limitations</h3>
            <p>The current system operates on controlled reasoning problems and is not intended to demonstrate general-purpose machine reasoning.</p>
        `,'''
    ),
    (
        '"V1.0 Launch: Grand System Showcase"',
        '"Initial benchmark implementation"'
    ),
    (
        '"The Quantitative Layer: Decay & Reinforcement"',
        '"Adding weighted evidence to the reasoning model"'
    ),
    (
        '"Solving the Nixon Diamond: The Lattice of Truth"',
        '"Testing contradiction handling"'
    ),
    (
        '''        abstract: {
            en: "Founder. Independent project exploring structured digital preservation of classical Sanskrit texts, including text organization, linguistic metadata, and interfaces for studying source material.",
            sa: "संस्थापकः। प्राचीनसंस्कृतग्रन्थानां संरचनात्मकसङ्गणकीयसंरक्षणाय स्वतन्त्रगवेषणाप्रकल्पः।"
        },''',
        '''        abstract: {
            en: "Independent Project. An independent project exploring structured digital preservation of classical Sanskrit texts, including text organization, linguistic metadata, and interfaces for studying source material.",
            sa: "स्वतन्त्रप्रकल्पः। प्राचीनसंस्कृतग्रन्थानां संरचनात्मकसङ्गणकीयसंरक्षणाय स्वतन्त्रगवेषणाप्रकल्पः।"
        },'''
    )
])

