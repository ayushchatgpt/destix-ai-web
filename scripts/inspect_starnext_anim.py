import urllib.request
import re

# Let's inspect the Next.js chunks of starnexxt.com to see how the footer is animated
# Specifically looking for Framer Motion, GSAP, or scroll triggers like letter-by-letter reveal, translateY, stagger, etc.

req = urllib.request.Request('https://starnexxt.com/', headers={'User-Agent': 'Mozilla/5.0'})
try:
    with urllib.request.urlopen(req, timeout=10) as resp:
        html = resp.read().decode('utf-8', errors='ignore')
        # Find script tags
        scripts = re.findall(r'src="(/_next/static/chunks/[^"]+)"', html)
        print("Found scripts:", len(scripts))
        
        for s in scripts:
            url = f"https://starnexxt.com{s}"
            try:
                sreq = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
                with urllib.request.urlopen(sreq, timeout=10) as sresp:
                    code = sresp.read().decode('utf-8', errors='ignore')
                    if "StarNext" in code or "starnexxt" in code:
                        print(f"--- Matches in {s} ---")
                        # Look for motion, stagger, translate, y:, opacity:
                        idx = code.find("StarNext")
                        while idx != -1:
                            start = max(0, idx - 150)
                            end = min(len(code), idx + 250)
                            print(code[start:end])
                            print("="*40)
                            idx = code.find("StarNext", idx + 1)
            except Exception as e:
                pass
except Exception as e:
    print("Error:", e)
