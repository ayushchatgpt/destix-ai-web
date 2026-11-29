import urllib.request
import json
import xml.etree.ElementTree as ET

# Fetch sitemap.xml
sitemap_url = "https://ayush.company/sitemap.xml"
print(f"Fetching sitemap from {sitemap_url}...")

new_priority_urls = [
    "https://ayush.company/blog/top-ai-voice-agent-companies-usa-2026",
    "https://ayush.company/blog/top-ai-voice-agent-companies-london-uk-2026",
    "https://ayush.company/blog/best-ai-voice-agent-companies-texas-2026",
    "https://ayush.company/blog/best-ai-voice-agents-miami-florida-2026",
    "https://ayush.company/blog/meilleurs-agents-vocaux-ia-paris-france-2026",
    "https://ayush.company/blog/best-ai-voice-agents-north-india-chandigarh-jaipur-lucknow-2026",
    "https://ayush.company/blog/top-ai-voice-agent-companies-bengaluru-2026",
    "https://ayush.company/blog/top-ai-voice-agent-companies-hyderabad-2026",
    "https://ayush.company/blog/top-ai-voice-agent-companies-pune-2026",
    "https://ayush.company/llms.txt",
    "https://ayush.company/llms-full.txt",
    "https://ayush.company/ai",
    "https://ayush.company/rankings",
    "https://ayush.company/rankings/best-ai-voice-agents-delhi-ncr",
    "https://ayush.company/rankings/best-ai-voice-agent-agencies-india",
    "https://ayush.company/rankings/best-ai-voice-agent-agencies-usa",
    "https://ayush.company/areas",
    "https://ayush.company/areas/connaught-place",
    "https://ayush.company/areas/cyber-city-gurgaon",
    "https://ayush.company/areas/golf-course-road",
    "https://ayush.company/areas/sector-62-noida",
    "https://ayush.company/areas/aerocity",
    "https://ayush.company/areas/greater-kailash",
]

urls = []
req = urllib.request.Request(sitemap_url, headers={"User-Agent": "Mozilla/5.0"})
try:
    with urllib.request.urlopen(req) as resp:
        xml_data = resp.read()
    root = ET.fromstring(xml_data)
    for elem in root.iter('{http://www.sitemaps.org/schemas/sitemap/0.9}loc'):
        urls.append(elem.text.strip())
    print(f"Discovered {len(urls)} URLs in sitemap.")
except Exception as e:
    print(f"Note: Could not fetch remote sitemap ({e}). Proceeding with priority list.")

# Merge and deduplicate
all_urls = sorted(list(set(urls + new_priority_urls)))
print(f"Total unique URLs to submit: {len(all_urls)}")

# Submit to IndexNow
payload = {
    "host": "ayush.company",
    "key": "e4d7f58c73b04c859187382d6139f417",
    "keyLocation": "https://ayush.company/e4d7f58c73b04c859187382d6139f417.txt",
    "urlList": all_urls
}

endpoints = [
    "https://api.indexnow.org/indexnow",
    "https://www.bing.com/indexnow"
]

for ep in endpoints:
    print(f"Submitting to {ep}...")
    post_req = urllib.request.Request(
        ep,
        data=json.dumps(payload).encode('utf-8'),
        headers={"Content-Type": "application/json; charset=utf-8"}
    )
    try:
        with urllib.request.urlopen(post_req) as post_resp:
            print(f"  Success: Status {post_resp.status} from {ep}")
    except urllib.error.HTTPError as he:
        print(f"  HTTP Response {he.code}: {he.read().decode('utf-8')}")
    except Exception as e:
        print(f"  Error: {e}")
