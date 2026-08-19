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

# index.html
update_file('index.html', [
    (
        '<span class="lang-en">My work is exploratory: some projects are research prototypes, some are software systems, and some are questions I am still trying to answer.</span>',
        '<span class="lang-en">My work is exploratory. Some projects are research prototypes, some are software systems, and some are questions I am still working through.</span>'
    ),
    (
        '<span class="lang-en">Selected active projects and experiments.</span>',
        '<span class="lang-en">Selected projects and ongoing experiments.</span>'
    ),
    (
        '<span class="lang-en">Proof-carrying architecture for defeasible reasoning.</span>',
        '<span class="lang-en">Research prototype for inspectable defeasible reasoning.</span>'
    ),
    (
        '<span class="lang-en">C++ computational notebook for systems programming and ML.</span>',
        '<span class="lang-en">C++ computational workspace for systems programming, numerical computing, and ML experiments.</span>'
    )
])

# about.html (Part 1 - text changes)
update_file('about.html', [
    ('perform reasoning', 'carry out reasoning'),
    (
        '<span class="lang-en">I learn by building: implementing small systems, testing ideas, studying their limitations, and documenting what I find.</span>',
        '<span class="lang-en">I learn by building: implementing systems, testing ideas, examining their limitations, and documenting what I find.</span>'
    ),
    (
        '<span class="lang-en">These interests often return to my technical work through questions about language, knowledge, preservation, and representation.</span>',
        '<span class="lang-en">Some of these interests also influence the questions I ask about language, knowledge, preservation, and representation.</span>'
    ),
    (
        '''      <h2 style="margin-block-start: var(--spacing-lg);">
        <span class="lang-en">Research Directions</span>
        <span class="lang-sa">गवेषणा-दिशः</span>
      </h2>''',
        '''      <h2 style="margin-block-start: var(--spacing-lg);">
        <span class="lang-en">Research Directions</span>
        <span class="lang-sa">गवेषणा-दिशः</span>
      </h2>
      <p style="margin-block-start: var(--spacing-sm); margin-block-end: var(--spacing-md); font-size: 1.05rem;">
        <span class="lang-en">My main interest is computational reasoning, approached through several complementary areas of computer science.</span>
      </p>'''
    ),
    (
        '<span class="lang-en">These are tools I currently use in projects and experiments, not a claim of equal expertise across all of them.</span>',
        '<span class="lang-en">Tools change with the question. These are the ones currently appearing in my work.</span>'
    )
])

# project.html
update_file('project.html', [
    (
        '<span class="lang-en">Technical Philosophy</span>',
        '<span class="lang-en">Design Principles</span>'
    ),
    (
        '<span class="lang-sa">तन्त्रसिद्धान्तः</span>',
        '<span class="lang-sa">रचना-सिद्धान्ताः</span>'
    )
])

# projects.html
update_file('projects.html', [
    (
        '<span class="lang-en">TYPE: ARCHIVAL / RESEARCH</span>',
        '<span class="lang-en">TYPE: DIGITAL ARCHIVE / RESEARCH PROJECT</span>'
    ),
    (
        '<span class="lang-en">TYPE: BOOK / LEARNING PROJECT</span>',
        '<span class="lang-en">TYPE: EDUCATIONAL / WRITING PROJECT</span>'
    )
])

# lab.html
update_file('lab.html', [
    (
        '<span class="lang-en">Decoupled research portals for systems verification, hardware logic simulations, and defeasible argument resolution.</span>',
        '<span class="lang-en">A working space for research prototypes, computational experiments, and technical investigations.</span>'
    )
])

# computational_reality/index.html
update_file('computational_reality/index.html', [
    (
        '<span class="lang-en">A bottom-up visual laboratory tracing the physics of information from hardware logic gates up to virtual memory and OS operating layers. Includes 40+ interactive live simulators proving mechanical latency costs.</span>',
        '<span class="lang-en">A bottom-up exploration of computation, from logic gates and digital circuits through processors, memory, and operating-system abstractions. Includes interactive experiments for examining how computation changes across these layers.</span>'
    ),
    (
        '<span class="lang-en">This is not a book about code. This is a book about the physics of information.</span>',
        '<span class="lang-en">This is not primarily a book about code. It is an attempt to understand what computation looks like underneath the abstractions we normally program with. We will trace a single bit through logic, memory, processors, operating systems, and eventually the software that presents its result to us.</span>'
    )
])

# connect.html
update_file('connect.html', [
    (
        '<span class="lang-en">I am interested in research collaborations, technical discussions, open-source work, and opportunities to work with research groups.</span>',
        '<span class="lang-en">I am interested in research discussions, student research opportunities, open-source work, and collaborations around computational reasoning, systems, and machine learning.</span>'
    ),
    (
        'href="Jeevan_Naidu_Resume.tex"',
        'href="Jeevan_Naidu_Resume.pdf"'
    ),
    (
        '<span class="lang-en">View Resume / CV (.tex) &nearr;</span>',
        '<span class="lang-en">View Resume / CV (.pdf) &nearr;</span>'
    ),
    (
        '<span class="lang-sa">स्ववृत्तं पश्यन्तु (.tex) &nearr;</span>',
        '<span class="lang-sa">स्ववृत्तं पश्यन्तु (.pdf) &nearr;</span>'
    )
])
