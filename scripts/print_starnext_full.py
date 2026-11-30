import urllib.request

url = "https://starnexxt.com/_next/static/chunks/02fp3yt288m8l.js"
req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
with urllib.request.urlopen(req, timeout=10) as resp:
    code = resp.read().decode('utf-8', errors='ignore')
    target = 'StarNext*".split("")'
    idx = code.find(target)
    if idx != -1:
        start = max(0, idx - 500)
        end = min(len(code), idx + 1200)
        print(code[start:end])
