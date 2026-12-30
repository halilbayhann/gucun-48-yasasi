"""Bir yasanın düz metnini basar: python oku.py 26"""
import html, re, sys
from pathlib import Path
s = (Path(__file__).parents[1] / f"kaynak/maddeler/{int(sys.argv[1]):02d}.html").read_text("utf-8")
s = re.sub(r"(?s)<svg.*?</svg>", "", s)
s = re.sub(r'<a href="(http[^"]+)">(.*?)</a>', r"\2 <\1>", s) if "--bag" in sys.argv else s
s = re.sub(r"\n\s*", " ", s)
s = re.sub(r"<h2[^>]*>", "\n\n## ", s); s = re.sub(r"<h3[^>]*>", "\n# ", s); s = re.sub(r"<(p|li|dt|tr|blockquote|footer|h1)\b[^>]*>", "\n", s)
print(re.sub(r"\n\s*\n+", "\n", re.sub(r"[ \t]+", " ", html.unescape(re.sub(r"<(?!http)[^>]+>", " ", s)))).replace("\n##", "\n\n##"))
