import re

canonical_map = {
    'src/app/locations/uk/london/ai-voice-agents/layout.tsx': 'https://ayush.company/london',
    'src/app/locations/mumbai/ai-voice-agents/layout.tsx': 'https://ayush.company/mumbai',
    'src/app/locations/mumbai/ai-voice-receptionist/layout.tsx': 'https://ayush.company/mumbai',
    'src/app/locations/bengaluru/ai-voice-agents/layout.tsx': 'https://ayush.company/bengaluru',
    'src/app/locations/hyderabad/ai-voice-agents/layout.tsx': 'https://ayush.company/hyderabad',
    'src/app/locations/pune/ai-voice-agents/layout.tsx': 'https://ayush.company/pune',
    'src/app/locations/chennai/ai-voice-agents/layout.tsx': 'https://ayush.company/chennai',
    'src/app/locations/dubai/real-estate-ai-voice-agents/layout.tsx': 'https://ayush.company/dubai',
    'src/app/locations/europe/ai-voice-agents/layout.tsx': 'https://ayush.company/paris',
    'src/app/locations/usa/miami/ai-voice-agents/layout.tsx': 'https://ayush.company/miami',
    'src/app/locations/usa/new-york/ai-voice-agents/layout.tsx': 'https://ayush.company/new-york',
    'src/app/locations/usa/los-angeles/ai-voice-agents/layout.tsx': 'https://ayush.company/los-angeles',
    'src/app/locations/usa/ai-voice-agents/layout.tsx': 'https://ayush.company/us',
    'src/app/locations/uk/ai-voice-agents/layout.tsx': 'https://ayush.company/uk',
    'src/app/locations/delhi-ncr/ai-voice-agents/layout.tsx': 'https://ayush.company/delhi',
    'src/app/locations/delhi-ncr/ai-voice-agents-for-real-estate/layout.tsx': 'https://ayush.company/delhi',
    'src/app/locations/delhi-ncr/ai-voice-agents-for-clinics/layout.tsx': 'https://ayush.company/delhi',
    'src/app/locations/delhi-ncr/hindi-ai-voice-agent/layout.tsx': 'https://ayush.company/delhi',
    'src/app/locations/gurugram/ai-voice-agents/layout.tsx': 'https://ayush.company/gurugram',
    'src/app/locations/noida/ai-voice-agents/layout.tsx': 'https://ayush.company/noida',
    'src/app/locations/india/ai-voice-agents/layout.tsx': 'https://ayush.company/india',
}

for path, canon in canonical_map.items():
    try:
        with open(path, 'r', encoding='utf-8') as f:
            content = f.read()
        new_content = re.sub(r'canonical:\s*\"https://ayush\.company/locations[^\"]*\"', f'canonical: \"{canon}\"', content)
        if new_content != content:
            with open(path, 'w', encoding='utf-8') as f:
                f.write(new_content)
            print(f'Updated {path} -> {canon}')
        else:
            print(f'No match in {path}')
    except Exception as e:
        print(f'Error {path}: {e}')
