import urllib.request
import urllib.parse
import json
import sys
import time
import socket

socket.setdefaulttimeout(120)  # 2 minute timeout

tex_file = '/Users/jeevan/Desktop/personal-site/Jeevan_Naidu_Resume.tex'
pdf_file = '/Users/jeevan/Desktop/personal-site/Jeevan_Naidu_Resume.pdf'

with open(tex_file, 'r') as f:
    tex_content = f.read()

url = 'https://rtex.probablyaweb.site/api/v2'
data = urllib.parse.urlencode({'code': tex_content}).encode('utf-8')

try:
    print("Submitting to rtex API with 120s timeout...")
    req = urllib.request.Request(url, data=data, headers={'User-Agent': 'Mozilla/5.0'})
    with urllib.request.urlopen(req) as response:
        res = json.loads(response.read())
    
    if res['status'] != 'success':
        print(f"Compilation failed: {res}")
        sys.exit(1)
        
    pdf_id = res['id']
    pdf_url = f"https://rtex.probablyaweb.site/api/v2/{pdf_id}/pdf"
    print(f"Downloading PDF from {pdf_url}...")
    
    # Wait a bit before downloading as rtex queues it
    time.sleep(5)
    
    req2 = urllib.request.Request(pdf_url, headers={'User-Agent': 'Mozilla/5.0'})
    with urllib.request.urlopen(req2) as response2:
        with open(pdf_file, 'wb') as out:
            out.write(response2.read())
            
    print("Successfully compiled and saved PDF.")
except Exception as e:
    print(f"Failed to compile PDF: {e}")
    sys.exit(1)
