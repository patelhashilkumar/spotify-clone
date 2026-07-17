import re

file_path = r'c:\Users\hashi\Downloads\symphony\src\App.tsx'
with open(file_path, 'r', encoding='utf-8', errors='ignore') as f:
    content = f.read()

# Replace corrupted characters in Friend Activity
content = re.sub(r'>.*o </span>', '><X size={16} /></span>', content)
content = re.sub(r'\{friend\.songTitle\}.*?\{friend\.artistName\}', '{friend.songTitle} • {friend.artistName}', content)
content = re.sub(r'<span>.*?</span>\s*<span>\{friend\.timeString\}</span>', '<span>•</span>\n                          <span>{friend.timeString}</span>', content)

with open(file_path, 'w', encoding='utf-8') as f:
    f.write(content)

print("Fixed friend activity encoding bugs.")
