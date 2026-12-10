"""Prepara o site para o GitHub Pages.

  1. corre o gerar_dados.py (se houver erros nos dados, pára aqui);
  2. compila o Blazor em modo Release (dotnet publish);
  3. copia a pasta wwwroot publicada para projetos/painel-quadrante/;
  4. troca o <base href="/"> pelo endereço do GitHub Pages.

Uso:  python scripts/publicar.py
"""
import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

CODIGO = Path(__file__).resolve().parent.parent
SITE = CODIGO.parent                       # projetos/painel-quadrante/
BASE_HREF = "/Portfolio/projetos/painel-quadrante/"
PROJETO = CODIGO / "Quadrante.Painel" / "Quadrante.Painel.csproj"

# Só estes ficheiros e pastas do SITE são substituídos. O resto (codigo/, LEIA-ME.md) fica.
GERADOS = ["_framework", "css", "data", "index.html"]


def correr(*comando):
    print(">", " ".join(str(c) for c in comando))
    resultado = subprocess.run(comando, cwd=CODIGO)
    if resultado.returncode != 0:
        sys.exit(resultado.returncode)


def main():
    correr(sys.executable, CODIGO / "scripts" / "gerar_dados.py")

    with tempfile.TemporaryDirectory() as tmp:
        correr("dotnet", "publish", PROJETO, "-c", "Release", "-o", tmp, "--nologo")
        wwwroot = Path(tmp) / "wwwroot"

        for nome in GERADOS:
            alvo = SITE / nome
            if alvo.is_dir():
                shutil.rmtree(alvo)
            elif alvo.exists():
                alvo.unlink()
        for item in wwwroot.iterdir():
            destino = SITE / item.name
            if item.is_dir():
                shutil.copytree(item, destino)
            else:
                shutil.copy2(item, destino)

    index = SITE / "index.html"
    html = index.read_text(encoding="utf-8")
    html, trocas = re.subn(r'<base href="[^"]*"\s*/>', f'<base href="{BASE_HREF}" />', html)
    if trocas != 1:
        sys.exit("Não encontrei o <base href> no index.html")
    index.write_text(html, encoding="utf-8")

    tamanho = sum(f.stat().st_size for f in (SITE / "_framework").rglob("*") if f.is_file())
    print(f"\nPronto: site copiado para {SITE.name}/ ({tamanho / 1024 / 1024:.1f} MB em _framework).")
    print(f"Endereço base: {BASE_HREF}")


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    main()
