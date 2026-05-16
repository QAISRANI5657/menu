path = r"d:\Cursor Websites\menu\src\components\sections\About.tsx"
with open(path, encoding="utf-8") as f:
    c = f.read()

d = "div"
fixes = [
    ('            <motion.' + d + ' className="rounded-2xl', "            <" + d + ' className="rounded-2xl'),
    ("            </motion." + d + ">\n          </ScrollReveal>", "            </" + d + ">\n          </ScrollReveal>"),
    ("        </motion." + d + ">\n\n        <div className=\"mt-16", "        </" + d + ">\n\n        <" + d + ' className="mt-16'),
    ("        </motion." + d + ">\n      </motion." + d + ">", "        </" + d + ">\n      </" + d + ">"),
]
for old, new in fixes:
    c = c.replace(old, new, 1)

with open(path, "w", encoding="utf-8") as f:
    f.write(c)
print("done")
