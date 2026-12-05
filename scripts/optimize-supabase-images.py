#!/usr/bin/env python3
"""Safe Dyasse product-image inventory and WebP sidecar generator.

Default mode performs a dry run. --apply writes NEW sidecar files, never
overwrites or deletes an original object and NEVER changes product URLs.
Review the generated manifest and verify actual image appearance before
performing any URL migration.

Requires: pip install Pillow
Environment: SUPABASE_URL/NEXT_PUBLIC_SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY/SUPABASE_SECRET_KEY (server-side only)
"""
import argparse
import io
import json
import os
import sys
import urllib.error
import urllib.parse
import urllib.request

from PIL import Image, ImageOps

BUCKET = "dyasse-product-images"
PROJECT_HOST = "ouvdzdhpinteofjyccfe.supabase.co"
MIN_SIZE = 200 * 1024
MAX_WIDTH = 1200


def http(url, method="GET", data=None, content_type=None, key=None):
    # Legacy JWT service_role keys support Bearer; new sb_secret_ keys use apikey.
    headers = {"apikey": key}
    if key.startswith("eyJ"):
        headers["Authorization"] = "Bearer " + key
    if content_type:
        headers["Content-Type"] = content_type
    req = urllib.request.Request(url, data=data, headers=headers, method=method)
    with urllib.request.urlopen(req, timeout=30) as response:
        return response.status, response.read()


def quote_path(path):
    return urllib.parse.quote(path, safe="/")


def list_objects(base, key):
    """Traverse nested Supabase Storage prefixes, not just the bucket root.

    The list API returns virtual folder rows with null metadata. Their children
    must be listed separately; otherwise product-catalog images are missed.
    """
    pending = [""]
    visited = set()
    while pending:
        prefix = pending.pop()
        if prefix in visited:
            continue
        visited.add(prefix)
        offset = 0
        while True:
            payload = json.dumps({"prefix": prefix, "limit": 1000, "offset": offset,
                                  "sortBy": {"column": "name", "order": "asc"}}).encode()
            _, raw = http(base + "/storage/v1/object/list/" + BUCKET,
                          "POST", payload, "application/json", key)
            rows = json.loads(raw)
            if not isinstance(rows, list):
                raise ValueError("Unexpected Storage list response")
            for row in rows:
                if not isinstance(row, dict) or not row.get("name"):
                    continue
                name = prefix + row["name"]
                if row.get("metadata"):
                    yield {**row, "name": name}
                else:
                    pending.append(name.rstrip("/") + "/")
            if len(rows) < 1000:
                break
            offset += len(rows)


def url_for(base, key):
    return base + "/storage/v1/object/public/" + BUCKET + "/" + quote_path(key)


def sidecar_name(name):
    return name.rsplit(".", 1)[0] + ".seo.webp"


def make_webp(raw):
    with Image.open(io.BytesIO(raw)) as source:
        source = ImageOps.exif_transpose(source)
        width, height = source.size
        if width > MAX_WIDTH:
            source.thumbnail((MAX_WIDTH, 20000), Image.Resampling.LANCZOS)
        if source.mode not in ("RGB", "RGBA"):
            source = source.convert("RGBA" if "A" in source.getbands() else "RGB")
        best = None
        for quality in (82, 76, 70):
            output = io.BytesIO()
            source.save(output, format="WEBP", quality=quality, method=6)
            best = output.getvalue()
            if len(best) <= 150 * 1024:
                break
        return best, width, height, source.size


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--apply", action="store_true", help="Upload NEW verified WebP sidecars")
    parser.add_argument("--limit", type=int, default=0, help="Cap the number of original images checked; 0 means all")
    parser.add_argument("--manifest", default="dyasse-image-manifest.json")
    args = parser.parse_args()
    base = (os.environ.get("SUPABASE_URL") or os.environ.get("NEXT_PUBLIC_SUPABASE_URL") or "").rstrip("/")
    secret = os.environ.get("SUPABASE_SERVICE_ROLE_KEY") or os.environ.get("SUPABASE_SECRET_KEY") or ""
    if urllib.parse.urlparse(base).hostname != PROJECT_HOST:
        sys.exit("SUPABASE_URL must target the verified Dyasse Supabase project")
    if not secret:
        sys.exit("Missing SUPABASE_SERVICE_ROLE_KEY or SUPABASE_SECRET_KEY (never put secrets in source control)")
    rows = []
    checked = 0
    for obj in list_objects(base, secret):
        name = str(obj.get("name", ""))
        if not name.lower().endswith((".jpg", ".jpeg", ".png")):
            continue
        checked += 1
        if args.limit and checked > args.limit:
            break
        size = int((obj.get("metadata") or {}).get("size") or 0)
        source_url = url_for(base, name)
        # Need dimensions even for images below 200KB: some are oversized.
        _, raw = http(source_url, key=secret)
        try:
            optimized, width, height, dimensions = make_webp(raw)
        except Exception as exc:
            rows.append({"source": name, "status": "image_read_error", "error": str(exc)})
            continue
        if size <= MIN_SIZE and width <= 1400:
            continue
        if len(optimized) >= len(raw):
            rows.append({"source": name, "status": "not_smaller", "bytes": size})
            continue
        target = sidecar_name(name)
        target_url = url_for(base, target)
        status = "dry_run"
        if args.apply:
            upload = base + "/storage/v1/object/" + BUCKET + "/" + quote_path(target)
            try:
                http(upload, "POST", optimized, "image/webp", secret)
                status = "uploaded"
            except urllib.error.HTTPError as exc:
                if exc.code == 409:
                    status = "already_exists"
                else:
                    raise
            # Confirm the public URL before listing it as a viable replacement.
            req = urllib.request.Request(target_url, method="HEAD")
            with urllib.request.urlopen(req, timeout=30) as response:
                if response.status != 200 or not response.headers.get("Content-Type", "").startswith("image/"):
                    raise RuntimeError("Sidecar URL failed HTTP image verification: " + target)
        rows.append({"source": name, "target": target, "source_url": source_url,
                     "candidate_url": target_url, "status": status, "source_bytes": len(raw),
                     "webp_bytes": len(optimized), "source_dimensions": [width, height],
                     "webp_dimensions": list(dimensions)})
        print(f"{status}: {name} ({len(raw)//1024} KB -> {len(optimized)//1024} KB)")
    with open(args.manifest, "w", encoding="utf-8") as f:
        json.dump({"mode": "upload_only" if args.apply else "dry_run",
                   "warning": "Product URLs are NOT changed; inspect backups and images first.",
                   "checked": checked, "candidates": rows}, f, indent=2)
    print(f"Checked {checked} originals; recorded {len(rows)} candidates in {args.manifest}.")


if __name__ == "__main__":
    main()
