"""
SuprGTM Website v2 — CI Validation & Integrity Check
Verifies:
  1. Required core files exist and contain no merge-conflict markers.
  2. Every ES module import in scripts/*.js and sections/*.js resolves on disk.
  3. Every local asset path referenced in index.html, styles/main.css, and sections/*.js exists and is non-empty.
"""
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CONFLICT_RE = re.compile(r"^(<{7}|={7}|>{7})(\s|$)", re.M)


def fail(msg: str) -> None:
    print(f"[CI FAIL] {msg}", file=sys.stderr)
    sys.exit(1)


def check_text_file(rel_path: str) -> str:
    full = os.path.join(ROOT, rel_path)
    if not os.path.isfile(full):
        fail(f"Missing required file: {rel_path}")
    try:
        with open(full, "r", encoding="utf-8") as f:
            content = f.read()
    except UnicodeDecodeError as exc:
        fail(f"Invalid UTF-8 in {rel_path}: {exc}")
    if CONFLICT_RE.search(content):
        fail(f"Git merge-conflict marker detected in {rel_path}")
    return content


def main() -> None:
    html_pages = [
        "index.html",
        "what-and-how.html",
        "services-and-industries.html",
        "case-studies.html",
        "why-suprgtm.html",
        "about-us.html",
    ]
    html_contents = {p: check_text_file(p) for p in html_pages}
    main_css = check_text_file(os.path.join("styles", "main.css"))

    # 1. Check all JS files across scripts/ and sections/
    js_files = []
    for folder in ("scripts", "sections"):
        folder_path = os.path.join(ROOT, folder)
        if not os.path.isdir(folder_path):
            fail(f"Missing directory: {folder}")
        for name in sorted(os.listdir(folder_path)):
            if name.endswith(".js"):
                js_files.append(os.path.join(folder, name))

    if not js_files:
        fail("No JavaScript module files found.")

    import_re = re.compile(r"""^\s*import\s+.*?from\s+['"]([^'"]+)['"]""", re.M)
    asset_src_re = re.compile(r"""(?:src|href)=['"](assets/[^'"]+|styles/[^'"]+|scripts/[^'"]+)['"]""")

    checked_assets = set()

    def verify_asset(rel_asset: str, source_file: str) -> None:
        clean = rel_asset.split("?")[0].split("#")[0].replace("/", os.sep)
        full_asset = os.path.normpath(os.path.join(ROOT, clean))
        if not os.path.isfile(full_asset):
            fail(f"Broken asset reference '{rel_asset}' in {source_file}")
        if os.path.getsize(full_asset) == 0:
            fail(f"Empty asset file '{rel_asset}' referenced in {source_file}")
        checked_assets.add(clean)

    # Check all HTML page local asset references
    for html_name, html_body in html_contents.items():
        for m in asset_src_re.finditer(html_body):
            verify_asset(m.group(1), html_name)

    # Check styles/main.css url(...) references
    css_url_re = re.compile(r"""url\(\s*['"]?([^'")]+)['"]?\s*\)""")
    for m in css_url_re.finditer(main_css):
        u = m.group(1).strip()
        if u.startswith(("data:", "http://", "https://", "#")):
            continue
        resolved = os.path.normpath(os.path.join(ROOT, "styles", u))
        rel = os.path.relpath(resolved, ROOT)
        verify_asset(rel, "styles/main.css")

    # Check JS module imports and asset references
    for rel_js in js_files:
        code = check_text_file(rel_js)
        base_dir = os.path.dirname(os.path.join(ROOT, rel_js))
        for m in import_re.finditer(code):
            imp = m.group(1)
            if imp.startswith("."):
                target = os.path.normpath(os.path.join(base_dir, imp))
                if not os.path.isfile(target):
                    fail(f"Broken ES module import '{imp}' in {rel_js}")
        for m in asset_src_re.finditer(code):
            verify_asset(m.group(1), rel_js)

    print(
        f"[CI OK] Validated {len(html_pages)} HTML pages, styles/main.css, "
        f"{len(js_files)} ES modules, and {len(checked_assets)} local assets."
    )


if __name__ == "__main__":
    main()
