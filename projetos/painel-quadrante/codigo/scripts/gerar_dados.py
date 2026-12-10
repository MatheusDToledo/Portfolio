"""Lê os ficheiros da pasta dados/, verifica-os e cria o painel.json que o site usa.

O que faz:
  1. lê equipa.csv, projetos.csv, ausencias.csv, horas.csv, avisos.csv, traducoes.csv e empresa.json;
  2. procura erros (pessoas ou projetos que não existem, datas trocadas, horas a mais...);
  3. calcula os feriados nacionais de cada ano (incluindo os que dependem da Páscoa);
  4. soma as horas por projeto, por semana e por departamento, mês a mês;
  5. escreve Quadrante.Painel/wwwroot/data/painel.json e mostra um pequeno relatório.

Uso:  python scripts/gerar_dados.py
Se houver erros, não escreve nada e termina com código 1.
"""
import csv
import json
import sys
from collections import defaultdict
from datetime import date, datetime, timedelta
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
PASTA_DADOS = RAIZ / "dados"
SAIDA = RAIZ / "Quadrante.Painel" / "wwwroot" / "data" / "painel.json"

# A ordem conta: é a ordem das cores no gráfico.
DEPARTAMENTOS = ["Desenvolvimento", "Design", "Infraestrutura", "Apoio ao cliente", "Gestão"]
ESTADOS = ["Planeado", "Em curso", "Em revisão", "Concluído"]
TIPOS_AUSENCIA = ["Férias", "Formação", "Evento"]
PROJETO_INTERNO = "INT"
MAX_HORAS_SEMANA = 45


class ErroDados(Exception):
    pass


# ---------- Feriados ----------

def pascoa(ano):
    """Domingo de Páscoa (algoritmo de Meeus/Jones/Butcher, calendário gregoriano)."""
    a = ano % 19
    b, c = divmod(ano, 100)
    d, e = divmod(b, 4)
    f = (b + 8) // 25
    g = (b - f + 1) // 3
    h = (19 * a + b - d - g + 15) % 30
    i, k = divmod(c, 4)
    l = (32 + 2 * e + 2 * i - h - k) % 7
    m = (a + 11 * h + 22 * l) // 451
    mes = (h + l - 7 * m + 114) // 31
    dia = (h + l - 7 * m + 114) % 31 + 1
    return date(ano, mes, dia)


def feriados_nacionais(ano):
    p = pascoa(ano)
    lista = [
        (date(ano, 1, 1), "Ano Novo"),
        (p - timedelta(days=2), "Sexta-feira Santa"),
        (p, "Páscoa"),
        (date(ano, 4, 25), "Dia da Liberdade"),
        (date(ano, 5, 1), "Dia do Trabalhador"),
        (p + timedelta(days=60), "Corpo de Deus"),
        (date(ano, 6, 10), "Dia de Portugal"),
        (date(ano, 8, 15), "Assunção de Nossa Senhora"),
        (date(ano, 10, 5), "Implantação da República"),
        (date(ano, 11, 1), "Dia de Todos os Santos"),
        (date(ano, 12, 1), "Restauração da Independência"),
        (date(ano, 12, 8), "Imaculada Conceição"),
        (date(ano, 12, 25), "Natal"),
    ]
    return sorted(lista)


# ---------- Leitura ----------

def ler_traducoes(pasta, erros):
    """traducoes.csv: colunas pt,en. Devolve {texto em português: texto em inglês}."""
    if not (pasta / "traducoes.csv").exists():
        return {}
    traducoes = {}
    for n, linha in enumerate(ler_csv("traducoes.csv", pasta), start=2):
        pt, en = (linha.get("pt") or "").strip(), (linha.get("en") or "").strip()
        if not pt or not en:
            erros.append(f"traducoes.csv, linha {n}: falta o texto em português ou em inglês")
        elif pt in traducoes and traducoes[pt] != en:
            erros.append(f"traducoes.csv, linha {n}: '{pt}' já tem outra tradução")
        else:
            traducoes[pt] = en
    return traducoes


def ler_csv(nome, pasta=PASTA_DADOS):
    caminho = pasta / nome
    if not caminho.exists():
        raise ErroDados(f"Falta o ficheiro {caminho.name}")
    with open(caminho, encoding="utf-8-sig", newline="") as f:
        return list(csv.DictReader(f))


def ler_data(texto, onde):
    try:
        return date.fromisoformat(texto.strip())
    except ValueError:
        raise ErroDados(f"{onde}: data inválida '{texto}' (usa AAAA-MM-DD)")


def ler_numero(texto, onde):
    try:
        return float(texto.replace(",", "."))
    except ValueError:
        raise ErroDados(f"{onde}: número inválido '{texto}'")


# ---------- Processamento ----------

def processar(pasta=PASTA_DADOS):
    """Devolve (painel, avisos_de_qualidade). Lança ErroDados com a lista de erros."""
    erros = []
    alertas = []

    empresa = json.loads((pasta / "empresa.json").read_text(encoding="utf-8"))

    # Equipa
    pessoas = []
    ids = set()
    for n, linha in enumerate(ler_csv("equipa.csv", pasta), start=2):
        onde = f"equipa.csv, linha {n}"
        pid = linha["id"].strip()
        if pid in ids:
            erros.append(f"{onde}: o id '{pid}' está repetido")
        ids.add(pid)
        if linha["departamento"] not in DEPARTAMENTOS:
            erros.append(f"{onde}: departamento desconhecido '{linha['departamento']}'")
        try:
            pessoas.append({
                "id": pid,
                "nome": linha["nome"].strip(),
                "cargo": linha["cargo"].strip(),
                "departamento": linha["departamento"],
                "local": linha["local"].strip(),
                "extensao": linha["extensao"].strip(),
                "entrada": ler_data(linha["entrada"], onde).isoformat(),
                "dias_ferias": int(linha["dias_ferias"]),
                "competencias": [c.strip() for c in linha["competencias"].split(";") if c.strip()],
            })
        except (ErroDados, ValueError) as e:
            erros.append(str(e) if isinstance(e, ErroDados) else f"{onde}: {e}")

    # Projetos
    projetos = []
    proj_ids = {PROJETO_INTERNO}
    for n, linha in enumerate(ler_csv("projetos.csv", pasta), start=2):
        onde = f"projetos.csv, linha {n}"
        try:
            inicio = ler_data(linha["inicio"], onde)
            entrega = ler_data(linha["entrega"], onde)
            progresso = int(linha["progresso"])
            horas_orcadas = ler_numero(linha["horas_orcadas"], onde)
        except (ErroDados, ValueError) as e:
            erros.append(str(e))
            continue
        equipa = [p.strip() for p in linha["equipa"].split(";") if p.strip()]
        if entrega < inicio:
            erros.append(f"{onde}: a entrega ({entrega}) é antes do início ({inicio})")
        if linha["estado"] not in ESTADOS:
            erros.append(f"{onde}: estado desconhecido '{linha['estado']}'")
        if not 0 <= progresso <= 100:
            erros.append(f"{onde}: o progresso tem de estar entre 0 e 100")
        if linha["estado"] == "Concluído" and progresso != 100:
            erros.append(f"{onde}: um projeto concluído tem de ter progresso 100")
        for pid in [linha["responsavel"], *equipa]:
            if pid not in ids:
                erros.append(f"{onde}: a pessoa '{pid}' não existe na equipa")
        proj_ids.add(linha["id"])
        projetos.append({
            "id": linha["id"],
            "nome": linha["nome"].strip(),
            "cliente": linha["cliente"].strip(),
            "estado": linha["estado"],
            "responsavel": linha["responsavel"],
            "equipa": equipa,
            "inicio": inicio.isoformat(),
            "entrega": entrega.isoformat(),
            "horas_orcadas": horas_orcadas,
            "progresso": progresso,
            "horas_semanais": [],
        })

    # Ausências
    ausencias = []
    for n, linha in enumerate(ler_csv("ausencias.csv", pasta), start=2):
        onde = f"ausencias.csv, linha {n}"
        try:
            inicio = ler_data(linha["inicio"], onde)
            fim = ler_data(linha["fim"], onde)
        except ErroDados as e:
            erros.append(str(e))
            continue
        if linha["pessoa"] not in ids:
            erros.append(f"{onde}: a pessoa '{linha['pessoa']}' não existe na equipa")
        if linha["tipo"] not in TIPOS_AUSENCIA:
            erros.append(f"{onde}: tipo desconhecido '{linha['tipo']}'")
        if fim < inicio:
            erros.append(f"{onde}: o fim é antes do início")
        for outra in ausencias:
            if outra["pessoa"] == linha["pessoa"] and inicio <= date.fromisoformat(outra["fim"]) and date.fromisoformat(outra["inicio"]) <= fim:
                erros.append(f"{onde}: sobrepõe-se a outra ausência de '{linha['pessoa']}'")
        ausencias.append({
            "pessoa": linha["pessoa"], "tipo": linha["tipo"],
            "inicio": inicio.isoformat(), "fim": fim.isoformat(),
            "nota": (linha.get("nota") or "").strip(),
        })

    # Horas
    depto = {p["id"]: p["departamento"] for p in pessoas}
    por_projeto_semana = defaultdict(float)
    por_pessoa_semana = defaultdict(float)
    por_mes_depto = defaultdict(float)
    horas_pessoa = defaultdict(float)
    ultima_semana = None
    for n, linha in enumerate(ler_csv("horas.csv", pasta), start=2):
        onde = f"horas.csv, linha {n}"
        try:
            semana = ler_data(linha["semana"], onde)
            horas = ler_numero(linha["horas"], onde)
        except ErroDados as e:
            erros.append(str(e))
            continue
        if semana.weekday() != 0:
            erros.append(f"{onde}: a semana tem de começar a uma segunda-feira ({semana})")
        if linha["pessoa"] not in ids:
            erros.append(f"{onde}: a pessoa '{linha['pessoa']}' não existe")
            continue
        if linha["projeto"] not in proj_ids:
            erros.append(f"{onde}: o projeto '{linha['projeto']}' não existe")
            continue
        if horas <= 0:
            erros.append(f"{onde}: as horas têm de ser mais do que 0")
        por_projeto_semana[(linha["projeto"], semana)] += horas
        por_pessoa_semana[(linha["pessoa"], semana)] += horas
        horas_pessoa[linha["pessoa"]] += horas
        # Uma semana pode passar de um mês para o outro: divide-se pelos dias úteis.
        for i in range(5):
            dia = semana + timedelta(days=i)
            por_mes_depto[(dia.strftime("%Y-%m"), depto[linha["pessoa"]])] += horas / 5
        if ultima_semana is None or semana > ultima_semana:
            ultima_semana = semana

    if erros:
        raise ErroDados("\n".join(erros))

    for (pessoa, semana), total in sorted(por_pessoa_semana.items()):
        if total > MAX_HORAS_SEMANA:
            alertas.append(f"{pessoa} registou {total:g} h na semana de {semana} (mais de {MAX_HORAS_SEMANA} h)")

    for p in projetos:
        semanas = sorted((s, h) for (pid, s), h in por_projeto_semana.items() if pid == p["id"])
        p["horas_semanais"] = [{"semana": s.isoformat(), "horas": round(h, 1)} for s, h in semanas]
        gastas = sum(h for _, h in semanas)
        if p["estado"] == "Planeado" and gastas > 0:
            alertas.append(f"{p['id']} está 'Planeado' mas já tem {gastas:g} h registadas")

    for p in pessoas:
        p["horas_total"] = round(horas_pessoa[p["id"]], 1)

    meses = sorted({m for m, _ in por_mes_depto})
    horas_por_mes = [
        {"mes": m, "valores": [round(por_mes_depto[(m, d)], 1) for d in DEPARTAMENTOS]}
        for m in meses
    ]

    feriados = []
    for ano in empresa["anos"]:
        feriados += [{"data": d.isoformat(), "nome": nome, "tipo": "Nacional"} for d, nome in feriados_nacionais(ano)]
    feriados += [{"data": t["data"], "nome": t["nome"], "tipo": "Empresa"} for t in empresa.get("tolerancias", [])]
    feriados.sort(key=lambda f: f["data"])

    avisos = sorted(
        ({"data": ler_data(a["data"], "avisos.csv").isoformat(), "titulo": a["titulo"], "texto": a["texto"]}
         for a in ler_csv("avisos.csv", pasta)),
        key=lambda a: a["data"], reverse=True)

    traducoes = ler_traducoes(pasta, erros)
    if erros:
        raise ErroDados("\n".join(erros))
    # Textos que aparecem no painel e precisam de inglês. As competências ficam de fora:
    # muitas são nomes de tecnologias (C#, Python...) que são iguais nas duas línguas.
    textos = {empresa["descricao"], *DEPARTAMENTOS, *ESTADOS, *TIPOS_AUSENCIA}
    textos |= {x for p in pessoas for x in (p["cargo"], p["local"])}
    textos |= {x for p in projetos for x in (p["nome"],)}
    textos |= {a["nota"] for a in ausencias if a["nota"]}
    textos |= {f["nome"] for f in feriados} | {x for a in avisos for x in (a["titulo"], a["texto"])}
    sem = sorted(t for t in textos if t not in traducoes)
    if sem:
        alertas.append(f"{len(sem)} texto(s) sem tradução em traducoes.csv (aparecem em português no modo EN): " + "; ".join(sem))

    painel = {
        "empresa": {k: empresa[k] for k in ("nome", "descricao", "local")},
        "gerado_em": datetime.now().replace(microsecond=0).isoformat(),
        "horas_ate": (ultima_semana + timedelta(days=4)).isoformat() if ultima_semana else None,
        "departamentos": DEPARTAMENTOS,
        "pessoas": pessoas,
        "projetos": projetos,
        "ausencias": ausencias,
        "feriados": feriados,
        "avisos": avisos,
        "horas_por_mes": horas_por_mes,
        "traducoes": traducoes,
    }
    return painel, alertas


def relatorio(painel, alertas):
    print(f"{painel['empresa']['nome']}: {len(painel['pessoas'])} pessoas, "
          f"{len(painel['projetos'])} projetos, {len(painel['ausencias'])} ausências, "
          f"{len(painel['feriados'])} feriados")
    print(f"Horas registadas até {painel['horas_ate']}\n")
    print(f"{'Projeto':<6} {'Gastas':>8} {'Orçadas':>8} {'Uso':>6} {'Progresso':>10}")
    for p in painel["projetos"]:
        gastas = sum(s["horas"] for s in p["horas_semanais"])
        uso = gastas / p["horas_orcadas"] * 100 if p["horas_orcadas"] else 0
        marca = "  <- acima do progresso" if uso - p["progresso"] > 15 else ""
        print(f"{p['id']:<6} {gastas:>8.1f} {p['horas_orcadas']:>8.0f} {uso:>5.0f}% {p['progresso']:>9}%{marca}")
    if alertas:
        print("\nAvisos:")
        for a in alertas:
            print("  -", a)


def main():
    try:
        painel, alertas = processar()
    except ErroDados as e:
        print("Encontrei erros nos dados. Corrige-os e corre outra vez:\n", file=sys.stderr)
        for linha in str(e).splitlines():
            print("  -", linha, file=sys.stderr)
        sys.exit(1)
    SAIDA.parent.mkdir(parents=True, exist_ok=True)
    SAIDA.write_text(json.dumps(painel, ensure_ascii=False, indent=1), encoding="utf-8")
    relatorio(painel, alertas)
    print(f"\nEscrito: {SAIDA.relative_to(RAIZ)}")


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    sys.stderr.reconfigure(encoding="utf-8")
    main()
