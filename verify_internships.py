import os
import re
import zlib

base_path = "/Users/divitha/.gemini/antigravity/brain/5aae539b-ea85-442d-bf83-38157067f377"
files = [
    "media__1784307285801.pdf",
    "media__1784307287829.pdf"
]

for f in files:
    path = os.path.join(base_path, f)
    if os.path.exists(path):
        with open(path, "rb") as pdf:
            data = pdf.read()
            streams = re.findall(b"stream\r?\n(.*?)\r?\nendstream", data, re.DOTALL)
            text = ""
            for s in streams:
                try:
                    decompressed = zlib.decompress(s)
                    text += decompressed.decode("utf-8", errors="ignore")
                except:
                    try:
                        decompressed = zlib.decompress(s, -15)
                        text += decompressed.decode("utf-8", errors="ignore")
                    except:
                        pass
            print(f"File: {f}")
            for kw in ["PSR IT", "Persevex", "Data Science", "Cloud", "RAG"]:
                if kw.lower() in text.lower():
                    print(f"  Found keyword: {kw}")
            clean_text = "".join(c for c in text if c.isprintable())
            print(f"  Snippet: {clean_text[:300]}")
