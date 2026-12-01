"""把手機照片整理成網站用的照片。

用法：
  python tools/add_photos.py shop   <照片資料夾>
  python tools/add_photos.py garage <照片資料夾>

會做的事：依拍攝時間排序 → 轉正方向 → 長邊縮到 1600px → 去掉 EXIF（含 GPS）
→ 存成 photos/<id>/01.jpg、02.jpg… → 重寫 photos.js。
該物件原本的照片會整批換掉。想改順序或加說明，直接編輯 photos.js。
"""
import json
import sys
from pathlib import Path

from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
EXTS = {".jpg", ".jpeg", ".png", ".heic", ".webp"}
LONG_EDGE = 1600


def taken_at(p: Path):
    try:
        exif = Image.open(p).getexif()
        dt = exif.get_ifd(0x8769).get(36867) or exif.get(306)
        if dt:
            return str(dt)
    except Exception:
        pass
    return "9999" + p.name


def load_js(path: Path):
    if not path.exists():
        return {}
    text = path.read_text(encoding="utf-8")
    return json.loads(text[text.index("=") + 1:].strip().rstrip(";"))


def main():
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    lid, src = sys.argv[1], Path(sys.argv[2])
    files = sorted((f for f in src.iterdir() if f.suffix.lower() in EXTS), key=taken_at)
    if not files:
        sys.exit(f"{src} 裡找不到照片")
    if any(f.suffix.lower() == ".heic" for f in files):
        from pillow_heif import register_heif_opener  # pip install pillow-heif
        register_heif_opener()

    out = ROOT / "photos" / lid
    out.mkdir(parents=True, exist_ok=True)
    for old in out.glob("*.jpg"):
        old.unlink()

    items = []
    for n, f in enumerate(files, 1):
        im = ImageOps.exif_transpose(Image.open(f)).convert("RGB")
        im.thumbnail((LONG_EDGE, LONG_EDGE), Image.LANCZOS)
        name = f"{n:02d}.jpg"
        im.save(out / name, "JPEG", quality=82, optimize=True, progressive=True)  # 不帶 exif
        items.append({"src": f"photos/{lid}/{name}", "w": im.width, "h": im.height, "caption": ""})
        print(f"{f.name} -> {name} {im.width}x{im.height} {(out / name).stat().st_size // 1024} KB")

    js = ROOT / "photos.js"
    data = load_js(js)
    data[lid] = items
    js.write_text("window.PHOTOS = " + json.dumps(data, ensure_ascii=False, indent=2) + ";\n",
                  encoding="utf-8", newline="\n")
    print(f"完成：{lid} 共 {len(items)} 張")


if __name__ == "__main__":
    main()
