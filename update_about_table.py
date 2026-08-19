import os

ROOT = '/Users/jeevan/Desktop/personal-site'
about_path = os.path.join(ROOT, 'about.html')

with open(about_path, 'r', encoding='utf-8') as f:
    content = f.read()

# Replace header
content = content.replace(
    '''<span class="lang-en">Professional Ledger</span>
          <span class="lang-sa">वृत्तिविवरणम्</span>''',
    '''<span class="lang-en">Experience & Projects</span>
          <span class="lang-sa">अनुभवः प्रकल्पाश्च</span>'''
)

# Update Konvo role
content = content.replace(
    '<span class="lang-en">Co-Founder & CTO. Building the technical foundations of a conversational AI platform, including backend architecture, communication infrastructure, service boundaries, and real-time system components.</span>',
    '<span class="lang-en">Co-Founder &middot; Technical Lead. Building the technical foundations of a conversational AI platform, including backend architecture, communication infrastructure, service boundaries, and real-time system components.</span>'
)

# Split table logic
# We need to find where Nirukti starts
nirukti_block = '''            <tr class="ledger-tr">
              <td class="ledger-col-1">
                <span class="lang-en">May 2024 – Present</span>
                <span class="lang-sa">मई २०२४ – वर्तमानः</span>
              </td>
              <td class="ledger-col-2">
                <strong><a href="project.html?id=nirukti" class="text-link">Nirukti</a></strong>
              </td>
              <td>
                <span class="lang-en">Founder. Independent project exploring structured digital preservation of classical Sanskrit texts, including text organization, linguistic metadata, and interfaces for studying source material.</span>
                <span class="lang-sa">संस्थापकः। प्राचीनसंस्कृतग्रन्थानां संरचनात्मकसङ्गणकीयसंरक्षणाय स्वतन्त्रगवेषणाप्रकल्पः।</span>
              </td>
            </tr>'''

new_nirukti_block = '''          </tbody>
        </table>
        
        <h3 style="margin-block-start: var(--spacing-lg); margin-block-end: var(--spacing-sm); font-family: var(--font-display); font-size: 1.35rem; color: var(--color-ink);">
          <span class="lang-en">Independent Projects</span>
          <span class="lang-sa">स्वतन्त्रप्रकल्पाः</span>
        </h3>
        
        <table class="ledger-table">
          <thead>
            <tr class="ledger-tr-head">
              <th class="ledger-col-1">
                <span class="lang-en">Period</span>
                <span class="lang-sa">कालः</span>
              </th>
              <th class="ledger-col-2">
                <span class="lang-en">Project</span>
                <span class="lang-sa">प्रकल्पः</span>
              </th>
              <th>
                <span class="lang-en">Context</span>
                <span class="lang-sa">सन्दर्भः</span>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr class="ledger-tr">
              <td class="ledger-col-1">
                <span class="lang-en">May 2024 – Present</span>
                <span class="lang-sa">मई २०२४ – वर्तमानः</span>
              </td>
              <td class="ledger-col-2">
                <strong><a href="project.html?id=nirukti" class="text-link">Nirukti</a></strong>
              </td>
              <td>
                <span class="lang-en">An independent project exploring structured digital preservation of classical Sanskrit texts, including text organization, linguistic metadata, and interfaces for studying source material.</span>
                <span class="lang-sa">प्राचीनसंस्कृतग्रन्थानां संरचनात्मकसङ्गणकीयसंरक्षणाय अन्वेषणात्मक-स्वतन्त्रप्रकल्पः।</span>
              </td>
            </tr>'''

content = content.replace(nirukti_block, new_nirukti_block)

with open(about_path, 'w', encoding='utf-8') as f:
    f.write(content)

print("Updated about.html ledger structure.")
