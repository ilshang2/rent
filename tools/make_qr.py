"""產生可列印的 QR Code。

用法：python tools/make_qr.py https://ilshang2.github.io/rent/
輸出到 print/：
  qr.png          單獨 QR Code（約 10 cm @300dpi），貼到既有看板用
  poster-A4.png   A4 直式海報（QR＋說明文字）
  poster-A4.pdf   同上，直接列印用
"""
import sys
from pathlib import Path

import qrcode
from PIL import Image, ImageDraw, ImageFont
from qrcode.constants import ERROR_CORRECT_H

ROOT = Path(__file__).resolve().parent.parent
FONT = "C:/Windows/Fonts/msjhbd.ttc"


def make_qr(url, px):
    qr = qrcode.QRCode(error_correction=ERROR_CORRECT_H, border=4, box_size=10)
    qr.add_data(url)
    qr.make(fit=True)
    return qr.make_image(fill_color="black", back_color="white").convert("RGB").resize((px, px), Image.NEAREST)


def center(draw, y, text, size, fill="black"):
    font = ImageFont.truetype(FONT, size)
    w = draw.textlength(text, font=font)
    draw.text(((2480 - w) / 2, y), text, font=font, fill=fill)


def main():
    url = sys.argv[1]
    out = ROOT / "print"
    out.mkdir(exist_ok=True)
    make_qr(url, 1181).save(out / "qr.png", dpi=(300, 300))

    a4 = Image.new("RGB", (2480, 3508), "white")
    d = ImageDraw.Draw(a4)
    d.rectangle([0, 0, 2480, 560], fill="#b4441c")
    center(d, 110, "店面・車庫 出租", 260, "white")
    center(d, 700, "手機掃描 看照片＋線上預約看房", 120)
    a4.paste(make_qr(url, 1700), (390, 960))
    center(d, 2760, "恕不接電話詢問，請線上預約", 110, "#b4441c")
    center(d, 2960, "相機打開對準 QR Code 即可", 80, "#555555")
    center(d, 3200, url, 70, "#555555")
    a4.save(out / "poster-A4.png", dpi=(300, 300))
    a4.save(out / "poster-A4.pdf", resolution=300)
    print("輸出：", *sorted(p.name for p in out.iterdir()))


if __name__ == "__main__":
    main()
