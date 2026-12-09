import os, re, sys, posixpath, urllib.request, urllib.parse, html, time

BASE = "https://www.javali.pt"
OUT = sys.argv[1]
START = "/en"
UA = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36"}

assets = {}      # url path(with query) -> local relative path
pages = {}       # url path -> local relative path
failed = []

def fetch(url):
    for i in range(3):
        try:
            req = urllib.request.Request(url, headers=UA)
            with urllib.request.urlopen(req, timeout=30) as r:
                return r.read(), r.headers.get("Content-Type", "")
        except Exception as e:
            err = e
            time.sleep(1)
    failed.append(f"{url} ({err})")
    return None, ""

def page_local(path):
    path = path.rstrip("/") or "/"
    if path in ("/en", "/"):
        return "index.html"
    return path.lstrip("/") + ".html"

def asset_local(full):
    p = urllib.parse.urlparse(full)
    host = p.netloc
    path = urllib.parse.unquote(p.path)
    if host and host != "www.javali.pt":
        path = "/_ext/" + host + path
    if path.endswith("/"):
        path += "index"
    root, ext = posixpath.splitext(path)
    if p.query:
        # keep distinct files distinct
        h = format(abs(hash(p.query)) % (16**8), "08x")
        if host == "fonts.googleapis.com":
            ext = ".css"
        path = f"{root}_{h}{ext}"
    elif host == "fonts.googleapis.com":
        path += ".css"
    path = re.sub(r'[<>:"|?*()]', "_", path)
    return path.lstrip("/")

def rel(from_local, to_local):
    return posixpath.relpath(to_local, posixpath.dirname(from_local) or ".")

def absolutize(u, base_url):
    return urllib.parse.urljoin(base_url, html.unescape(u))

def get_asset(full):
    if full in assets:
        return assets[full]
    local = asset_local(full)
    assets[full] = local
    data, ctype = fetch(full)
    if data is None:
        return local
    dest = os.path.join(OUT, *local.split("/"))
    os.makedirs(os.path.dirname(dest), exist_ok=True)
    if local.endswith(".css") or "text/css" in ctype:
        text = data.decode("utf-8", "replace")
        text = rewrite_css(text, full, local)
        data = text.encode("utf-8")
    with open(dest, "wb") as f:
        f.write(data)
    return local

def rewrite_css(text, base_url, from_local):
    def repl(m):
        u = m.group(2).strip()
        if u.startswith(("data:", "#")) or not u:
            return m.group(0)
        frag = ""
        full = absolutize(u, base_url)
        if "#" in full:
            full, frag = full.split("#", 1); frag = "#" + frag
        local = get_asset(full)
        return f"url({m.group(1)}{rel(from_local, local)}{frag}{m.group(1)})"
    text = re.sub(r"url\(\s*(['\"]?)([^'\")]+)\1\s*\)", repl, text)
    def imp(m):
        full = absolutize(m.group(2), base_url)
        return f"@import {m.group(1)}{rel(from_local, get_asset(full))}{m.group(1)}"
    text = re.sub(r"@import\s+(['\"])([^'\"]+)\1", imp, text)
    return text

ASSET_EXT = re.compile(r"\.(css|js|png|jpe?g|gif|svg|webp|ico|woff2?|ttf|otf|eot|mp4|webm|json|pdf)(\?|$)", re.I)

def process_page(path, crawl):
    url = BASE + path
    data, _ = fetch(url)
    if data is None:
        return []
    local = pages[path]
    text = data.decode("utf-8", "replace")
    found = []

    def link_target(u):
        full = absolutize(u, url)
        p = urllib.parse.urlparse(full)
        return full, p

    def attr(m):
        name, q, val = m.group(1), m.group(2), m.group(3)
        if val.startswith(("#", "mailto:", "tel:", "javascript:", "data:")):
            return m.group(0)
        if name.lower() in ("srcset", "data-srcset"):
            parts = []
            for item in val.split(","):
                item = item.strip()
                if not item:
                    continue
                bits = item.split()
                full, _ = link_target(bits[0])
                bits[0] = rel(local, get_asset(full))
                parts.append(" ".join(bits))
            return f'{name}={q}{", ".join(parts)}{q}'
        full, p = link_target(val)
        is_asset = name.lower() != "href" or ASSET_EXT.search(p.path) or m.group(0).lower().find("stylesheet") >= 0
        if p.netloc == "fonts.googleapis.com" and "css" in p.path:
            is_asset = True
        if p.netloc in ("fonts.googleapis.com", "fonts.gstatic.com") and not p.path.strip("/"):
            return m.group(0)
        if is_asset and (p.netloc in ("www.javali.pt", "fonts.googleapis.com", "fonts.gstatic.com")):
            return f"{name}={q}{rel(local, get_asset(full))}{q}"
        if p.netloc == "www.javali.pt" and not is_asset:
            pp = (p.path.rstrip("/") or "/")
            if pp.startswith("/en") and crawl and pp not in pages:
                found.append(pp)
                pages[pp] = page_local(pp)
            if pp in pages:
                frag = ("#" + p.fragment) if p.fragment else ""
                return f"{name}={q}{rel(local, pages[pp])}{frag}{q}"
            return f"{name}={q}{full}{q}"
        return m.group(0)

    # link rel=stylesheet need to be detected; handle whole <link> tags first
    def link_tag(m):
        tag = m.group(0)
        if re.search(r'rel=["\'](stylesheet|icon|shortcut icon|apple-touch-icon)', tag, re.I):
            return re.sub(r'(href)=(["\'])([^"\']+)\2',
                          lambda a: f'href={a.group(2)}{rel(local, get_asset(absolutize(a.group(3), url)))}{a.group(2)}'
                          if not a.group(3).startswith("data:") else a.group(0), tag)
        if re.search(r'rel=["\'](canonical|shortlink|alternate|preconnect|dns-prefetch)', tag, re.I):
            return tag
        return tag
    text = re.sub(r"<link\b[^>]*>", link_tag, text, flags=re.I)

    def tag_attrs(m):
        tag = m.group(0)
        if tag.lower().startswith("<link"):
            return tag
        return re.sub(r'\b(href|src|srcset|data-src|data-srcset|poster)=(["\'])([^"\']*)\2', attr, tag)
    text = re.sub(r"<(a|img|script|source|video|audio|iframe|input)\b[^>]*>", tag_attrs, text, flags=re.I)

    # inline styles / <style> blocks
    text = re.sub(r"(<style[^>]*>)(.*?)(</style>)",
                  lambda m: m.group(1) + rewrite_css(m.group(2), url, local) + m.group(3), text, flags=re.S | re.I)
    text = re.sub(r'style="([^"]*url\([^"]*)"',
                  lambda m: 'style="' + rewrite_css(html.unescape(m.group(1)), url, local).replace('"', "&quot;") + '"', text)

    dest = os.path.join(OUT, *local.split("/"))
    os.makedirs(os.path.dirname(dest) or OUT, exist_ok=True)
    with open(dest, "w", encoding="utf-8") as f:
        f.write(text)
    print("page", path, "->", local, flush=True)
    return found

pages[START] = page_local(START)
pages["/"] = "index.html"
queue = process_page(START, crawl=True)
for p in queue:
    process_page(p, crawl=False)

print(f"\npages: {len(set(pages.values()))}  assets: {len(assets)}  failed: {len(failed)}")
for f in failed:
    print("FAILED", f)
