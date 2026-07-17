import re

file_path = r'c:\Users\hashi\Downloads\symphony\src\App.tsx'
with open(file_path, 'r', encoding='utf-8') as f:
    content = f.read()

# Remove AI Playlist Prompt Banner
banner_pattern = r'\{\/\* AI Playlist Prompt Banner \*\/\}.*?<\/button>\s*<\/div>\s*<\/div>'
content = re.sub(banner_pattern, '', content, flags=re.DOTALL)

# Remove Prompt Symphony AI Playlist Generator
generator_pattern = r'<div className="bg-zinc-900 border border-white\/5 rounded-xl p-6 mb-8">\s*<div className="flex items-center gap-2 mb-4">\s*<Sparkles size=\{16\} className="text-\[#1DB954\]" \/>\s*<h3 className="font-extrabold text-sm uppercase tracking-wider text-zinc-300">Prompt Symphony AI Playlist Generator<\/h3>.*?<\/form>\s*<\/div>'
content = re.sub(generator_pattern, '', content, flags=re.DOTALL)

# Remove AI Coach Insights Sidebar snippet
insights_pattern = r'\{\/\* AI Coach Insights Sidebar snippet \*\/\}.*?\{\/\* Generic Browse Grid \*\/\}'
content = re.sub(insights_pattern, '{/* Generic Browse Grid */}', content, flags=re.DOTALL)

with open(file_path, 'w', encoding='utf-8') as f:
    f.write(content)

print("AI features removed from frontend.")
