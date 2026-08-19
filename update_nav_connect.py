import os

root_dir = '/Users/jeevan/Desktop/personal-site'

for root, _, files in os.walk(root_dir):
    if '.git' in root:
        continue
    for file in files:
        if file.endswith('.html'):
            filepath = os.path.join(root, file)
            with open(filepath, 'r', encoding='utf-8') as f:
                content = f.read()
            
            new_content = content.replace('contact.html', 'connect.html')
            new_content = new_content.replace('<span class="lang-en">Contact</span>', '<span class="lang-en">Connect</span>')
            
            if new_content != content:
                with open(filepath, 'w', encoding='utf-8') as f:
                    f.write(new_content)
                print(f'Updated {filepath}')
