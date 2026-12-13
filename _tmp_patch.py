from pathlib import Path
js = Path('frontendd/dist/assets/RoleScreens.js').read_text(encoding='utf-8')
needle = 'selectedFeature.id === "personal" && renderStaffDirectory()'
i = js.find(needle)
print('idx', i)
print(js[i:i+900])
