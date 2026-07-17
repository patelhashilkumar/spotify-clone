import os

app_path = r'c:\Users\hashi\Downloads\symphony\src\App.tsx'
with open(app_path, 'r', encoding='utf-8') as f:
    content = f.read()

target = """{/* Dynamic Scrollable Panel Content */}
              <div id="main-content-scroll" className="flex-1 overflow-y-auto px-4 md:px-8 py-6">"""

replacement = """{/* Dynamic Scrollable Panel Content */}
              <AnimatePresence mode="wait">
              <motion.div 
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                id="main-content-scroll" 
                className="flex-1 overflow-y-auto px-4 md:px-8 py-6"
              >"""

content = content.replace(target, replacement)

with open(app_path, 'w', encoding='utf-8') as f:
    f.write(content)
