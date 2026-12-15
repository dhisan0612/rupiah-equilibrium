"""Apply the three requested text changes to the dashboard's index.html.
Usage: python revisi_teks_rupiah_equilibrium.py /path/to/index.html
"""
from pathlib import Path
import sys

path = Path(sys.argv[1]) if len(sys.argv) > 1 else Path('index.html')
replacements = [
    ('<h3>Apakah pergerakan Rupiah sejalan dengan fundamental ekonominya?</h3>', '<h3>Nilai Tukar Keseimbangan Rupiah dan <em>Misalignment</em> Terhadap USD: Pendekatan <em>Behavioural Equilibrium Exchange Rate</em> (BEER) dengan Model ARDL</h3>'),
    ('<h2>Fokus analisis</h2>', '<h2>Apakah Nilai Tukar Rupiah Terhadap USD: Undervalue atau Overvalue?</h2>'),
    (' Detail bibliografi, tautan penerbit, dan kecocokan angka hasil perlu diverifikasi terhadap naskah asli sebelum laporan dipublikasikan.', ''),
]
original = path.read_bytes().decode('utf-8')
updated = original
for old, new in replacements:
    if updated.count(old) != 1:
        raise SystemExit(f'Perubahan dibatalkan: teks tidak ditemukan tepat satu kali: {old}')
    updated = updated.replace(old, new, 1)
backup = path.with_name(path.name + '.bak')
if backup.exists():
    raise SystemExit(f'Perubahan dibatalkan: cadangan sudah ada: {backup}')
backup.write_bytes(original.encode('utf-8'))
path.write_bytes(updated.encode('utf-8'))
print(f'Tiga revisi berhasil diterapkan pada {path}. Cadangan: {backup}')
