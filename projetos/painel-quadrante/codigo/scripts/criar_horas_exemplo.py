"""Cria dados/horas.csv com registos de horas FICTÍCIOS, semana a semana.

Só serve para ter dados de exemplo. Numa empresa real, este ficheiro viria
do programa onde cada pessoa regista as horas.

Uso:  python scripts/criar_horas_exemplo.py
"""
import csv
import random
from datetime import date, timedelta
from pathlib import Path

PASTA_DADOS = Path(__file__).resolve().parent.parent / "dados"

PRIMEIRA_SEMANA = date(2026, 6, 1)   # segunda-feira
ULTIMA_SEMANA = date(2026, 12, 7)    # segunda-feira
HORAS_POR_DIA = 7.5

# Horas por semana de cada pessoa em cada projeto (o resto vai para "INT", trabalho interno).
PLANO = {
    "P01": {"rui": 7, "tiago": 9, "ines": 3},
    "P02": {"beatriz": 10, "andre": 4, "diogo": 3},
    "P03": {"marta": 6, "joao": 3, "rui": 2},
    "P04": {"nuno": 8, "ines": 2},
    "P05": {"ines": 4, "diogo": 3},
    "P07": {"joao": 12, "marta": 4},
}


def ler_csv(nome):
    with open(PASTA_DADOS / nome, encoding="utf-8", newline="") as f:
        return list(csv.DictReader(f))


def dias_fora_na_semana(pessoa, segunda, ausencias):
    """Quantos dias úteis (seg-sex) a pessoa está ausente nesta semana."""
    total = 0
    for i in range(5):
        dia = segunda + timedelta(days=i)
        for a in ausencias:
            if a["pessoa"] == pessoa and date.fromisoformat(a["inicio"]) <= dia <= date.fromisoformat(a["fim"]):
                total += 1
                break
    return total


def main():
    aleatorio = random.Random(2026)  # sempre os mesmos números
    equipa = ler_csv("equipa.csv")
    projetos = {p["id"]: p for p in ler_csv("projetos.csv")}
    ausencias = ler_csv("ausencias.csv")

    linhas = []
    segunda = PRIMEIRA_SEMANA
    while segunda <= ULTIMA_SEMANA:
        for pessoa in equipa:
            pid = pessoa["id"]
            if date.fromisoformat(pessoa["entrada"]) > segunda:
                continue
            dias = 5 - dias_fora_na_semana(pid, segunda, ausencias)
            disponivel = dias * HORAS_POR_DIA
            if disponivel <= 0:
                continue
            usadas = 0.0
            for proj_id, horas in PLANO.items():
                p = projetos[proj_id]
                if pid not in horas:
                    continue
                if not (date.fromisoformat(p["inicio"]) <= segunda <= date.fromisoformat(p["entrega"])):
                    continue
                h = horas[pid] * dias / 5 + aleatorio.choice([-1, -0.5, 0, 0, 0.5, 1])
                h = max(0.5, round(h * 2) / 2)
                h = min(h, disponivel - usadas)
                if h > 0:
                    linhas.append([segunda.isoformat(), pid, proj_id, h])
                    usadas += h
            resto = round((disponivel - usadas) * 2) / 2
            if resto > 0:
                linhas.append([segunda.isoformat(), pid, "INT", resto])
        segunda += timedelta(days=7)

    with open(PASTA_DADOS / "horas.csv", "w", encoding="utf-8", newline="") as f:
        escritor = csv.writer(f)
        escritor.writerow(["semana", "pessoa", "projeto", "horas"])
        escritor.writerows(linhas)
    print(f"Criadas {len(linhas)} linhas em dados/horas.csv")


if __name__ == "__main__":
    main()
