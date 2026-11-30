import os, re

fonts = set()
root_dir = r"C:\Users\ayush\.gemini\antigravity\scratch\destix-ai-web\src"
for root, dirs, files in os.walk(root_dir):
    for f in files:
        if f.endswith((".tsx", ".ts", ".css")):
            p = os.path.join(root, f)
            with open(p, "r", encoding="utf-8", errors="ignore") as file:
                content = file.read()
                matches = re.findall(r"font-\['([^'\]]+)'\]", content)
                fonts.update(matches)
                matches2 = re.findall(r'font-\["([^"\]]+)"\]', content)
                fonts.update(matches2)

print("Fonts found:", sorted(list(fonts)))
