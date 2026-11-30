#!/usr/bin/env python3
"""Title-case page headings. Dry-run by default; pass --apply to write.

Rules: AP-style small words stay lower (a, an, and, as, at, but, by, for, in, nor, of,
on, or, the, to, up, via, vs, per, off, so, yet) except first/last/after a colon.
Tokens that already contain an uppercase letter or a digit (BDN, BQS, iOS, 54B, Space) are untouched.
Only the first letter of each token / hyphen part is changed, so entities (&apos;) and
contractions survive.
"""
import re, sys, glob, os

SMALL = {"a","an","and","as","at","but","by","for","in","nor","of","on","or","the","to","via","vs","vs.","per"}

def cap_part(part, force):
    m = re.search(r"[A-Za-z]", part)
    if not m: return part
    if any(c.isupper() for c in part) or any(c.isdigit() for c in part): return part
    word = re.sub(r"[^A-Za-z.]", "", part).lower()
    if not force and word in SMALL: return part
    i = m.start()
    return part[:i] + part[i].upper() + part[i+1:]

def title_case(text):
    # keep JSX/HTML entities intact while splitting on whitespace
    tokens = re.split(r"(\s+)", text)
    words = [t for t in tokens if t and not t.isspace()]
    out, wi, after_colon = [], 0, False
    for t in tokens:
        if not t or t.isspace():
            out.append(t); continue
        first, last = wi == 0, wi == len(words) - 1
        force = first or last or after_colon
        parts = t.split("-")
        new = []
        for pi, p in enumerate(parts):
            new.append(cap_part(p, force and pi == 0))
        # first part of a hyphenated word follows normal rules; later parts keep small words lower
        t2 = "-".join(new)
        out.append(t2)
        after_colon = t.rstrip(".,;!?\"')").endswith(":")
        wi += 1
    return "".join(out)

def tc_template(s):
    """Title-case literal parts of a template literal, leaving ${...} intact."""
    parts = re.split(r"(\$\{[^}]*\})", s)
    out = []
    for idx, p in enumerate(parts):
        if p.startswith("${"):
            out.append(p)
        else:
            out.append(title_case(p) if p.strip() else p)
    return "".join(out)

PATTERNS = [
    (re.compile(r'(\btitle=")([^"]+)(")'), title_case),
    (re.compile(r'(\btitle: ")([^"]+)(")'), title_case),
    (re.compile(r'(\btopic: ")([^"]+)(")'), title_case),
    (re.compile(r"(\btitle=\{`)([^`]+)(`\})"), tc_template),
]

SKIP_DIRS = ("./page.tsx", "./solutions/")
def run(apply):
    changed = 0
    for f in sorted(glob.glob("./**/*.tsx", recursive=True) + glob.glob("./lib/*.ts", recursive=True) + glob.glob("./markets/*.ts", recursive=True)):
        if f.startswith(SKIP_DIRS) or "/components/" in f:
            continue
        if f.endswith(("page-identity.ts", "market-data.ts")): continue
        src = open(f, encoding="utf-8").read()
        new = src
        for rx, fn in PATTERNS:
            def sub(m, fn=fn):
                before, body, after = m.group(1), m.group(2), m.group(3)
                nb = fn(body)
                if nb != body:
                    print(f"{f}\n   - {body}\n   + {nb}")
                return before + nb + after
            new = rx.sub(sub, new)
        if new != src:
            changed += 1
            if apply: open(f, "w", encoding="utf-8").write(new)
    print(f"\n{'APPLIED' if apply else 'DRY RUN'}: {changed} files")

if __name__ == "__main__":
    os.chdir(os.path.dirname(os.path.abspath(__file__)) + "/../app")
    run("--apply" in sys.argv)
