from pathlib import Path

p = Path("js/data/reading.js")
s = p.read_text(encoding="utf-8")
s = s.replace(
    "On weekdays I get up at seven. I have breakfast",
    "On weekdays I get up early at seven in the morning. I have breakfast",
)
s = s.replace(
    "We were waiting for the bus when we saw a small café.",
    "While we were waiting for the bus, we saw a small café.",
)
s = s.replace(
    'glossary: ["study", "speak", "build", "use", "experience"]',
    'glossary: ["study", "speak", "build"]',
)
s = s.replace(
    'glossary: ["city", "build", "interesting", "between", "work"]',
    'glossary: ["city", "build", "interesting"]',
)
s = s.replace(
    'glossary: ["kitchen", "table", "window", "under", "between"]',
    'glossary: ["kitchen", "table", "window", "under"]',
)
s = s.replace(
    'glossary: ["work", "experience", "decide", "plan", "promise"]',
    'glossary: ["work", "experience", "decide", "plan"]',
)
p.write_text(s, encoding="utf-8")
print("reading updated")
