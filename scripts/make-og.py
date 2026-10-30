# Genera la imagen que se ve al compartir kuovahealth.com (WhatsApp, LinkedIn, X, Slack...):
#   python scripts/make-og.py            -> public/images/kuova-og.jpg (1200x630)
#   python scripts/make-og.py --t 52     -> otro fotograma de la seda
#   python scripts/make-og.py --lema "Conoce tus raíces" --sub "Cuestionario de antecedentes familiares" --out raices/conoce-tus-raices-og.jpg
#                                        -> la imagen de una página, con su título (en public/images/<out>)
# Hace una captura de scripts/og/og.html con Edge o Chrome sin ventana y la guarda en JPG ligero
# (WhatsApp ignora imágenes pesadas: mejor por debajo de ~300 KB).
# Si cambias la imagen, cambia también el nombre del archivo (y en lib/seo.ts): las apps guardan
# la vista previa por dirección y con el mismo nombre seguirían enseñando la vieja.
import argparse
import pathlib
import subprocess
import sys
import tempfile
import time
import urllib.parse

from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parent.parent
TEMPLATE = ROOT / "scripts" / "og" / "og.html"
OUT = ROOT / "public" / "images" / "kuova-og.jpg"
BROWSERS = [
    r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
    r"C:\Program Files\Google\Chrome\Application\chrome.exe",
]


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--t", type=float, default=46)
    parser.add_argument("--lema", default="")
    parser.add_argument("--sub", default="")
    parser.add_argument("--out", default="")
    args = parser.parse_args()
    out = ROOT / "public" / "images" / args.out if args.out else OUT
    out.parent.mkdir(parents=True, exist_ok=True)
    query = urllib.parse.urlencode({k: v for k, v in {"t": args.t, "lema": args.lema, "sub": args.sub}.items() if v})
    browser = next((b for b in BROWSERS if pathlib.Path(b).exists()), None)
    if not browser:
        print("No encuentro Edge ni Chrome", file=sys.stderr)
        return 1
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as tmp:
        png = pathlib.Path(tmp) / "og.png"
        subprocess.run(
            [
                browser,
                "--headless=new",
                "--hide-scrollbars",
                "--force-device-scale-factor=1",
                "--enable-unsafe-swiftshader",
                "--use-angle=swiftshader",
                "--virtual-time-budget=6000",
                f"--user-data-dir={tmp}",
                "--window-size=1200,630",
                f"--screenshot={png}",
                f"{TEMPLATE.as_uri()}?{query}",
            ],
            check=True,
            capture_output=True,
        )
        # Edge puede devolver el control antes de escribir la captura: se espera a que aparezca
        for _ in range(150):
            if png.exists() and png.stat().st_size > 0:
                time.sleep(0.5)
                break
            time.sleep(0.2)
        Image.open(png).convert("RGB").save(out, "JPEG", quality=86, optimize=True, progressive=True)
    print(f"{out.relative_to(ROOT)}: {out.stat().st_size // 1024} KB")
    return 0


if __name__ == "__main__":
    sys.exit(main())
