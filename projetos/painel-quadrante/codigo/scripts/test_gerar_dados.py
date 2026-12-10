"""Testes do gerar_dados.py.  Uso:  python -m unittest discover scripts"""
import shutil
import tempfile
import unittest
from datetime import date
from pathlib import Path

import gerar_dados as g

DADOS = Path(__file__).resolve().parent.parent / "dados"


class TestFeriados(unittest.TestCase):
    def test_pascoa(self):
        self.assertEqual(g.pascoa(2026), date(2026, 4, 5))
        self.assertEqual(g.pascoa(2027), date(2027, 3, 28))
        self.assertEqual(g.pascoa(2024), date(2024, 3, 31))

    def test_feriados_moveis_2026(self):
        f = dict((d, nome) for d, nome in g.feriados_nacionais(2026))
        self.assertEqual(f[date(2026, 4, 3)], "Sexta-feira Santa")
        self.assertEqual(f[date(2026, 6, 4)], "Corpo de Deus")

    def test_treze_feriados(self):
        self.assertEqual(len(g.feriados_nacionais(2027)), 13)


class TestDados(unittest.TestCase):
    """Copia a pasta dados/ para uma pasta temporária e estraga-a de propósito."""

    def setUp(self):
        self.pasta = Path(tempfile.mkdtemp())
        for f in DADOS.iterdir():
            shutil.copy(f, self.pasta)

    def tearDown(self):
        shutil.rmtree(self.pasta)

    def acrescentar(self, ficheiro, linha):
        with open(self.pasta / ficheiro, "a", encoding="utf-8") as f:
            f.write(linha + "\n")

    def test_dados_reais_sem_erros(self):
        painel, _ = g.processar(self.pasta)
        self.assertEqual(len(painel["pessoas"]), 14)
        self.assertEqual(len(painel["departamentos"]), 5)

    def test_horas_somam_certo(self):
        painel, _ = g.processar(self.pasta)
        total_projetos_e_int = sum(p["horas_total"] for p in painel["pessoas"])
        total_meses = sum(sum(m["valores"]) for m in painel["horas_por_mes"])
        self.assertAlmostEqual(total_projetos_e_int, total_meses, delta=1)

    def test_pessoa_desconhecida(self):
        self.acrescentar("ausencias.csv", "zeca,Férias,2027-07-01,2027-07-02,")
        with self.assertRaises(g.ErroDados) as e:
            g.processar(self.pasta)
        self.assertIn("'zeca' não existe", str(e.exception))

    def test_datas_trocadas(self):
        self.acrescentar("ausencias.csv", "rui,Férias,2027-07-10,2027-07-01,")
        with self.assertRaisesRegex(g.ErroDados, "o fim é antes do início"):
            g.processar(self.pasta)

    def test_ausencias_sobrepostas(self):
        self.acrescentar("ausencias.csv", "rui,Formação,2026-12-09,2026-12-09,")
        with self.assertRaisesRegex(g.ErroDados, "sobrepõe-se"):
            g.processar(self.pasta)

    def test_semana_que_nao_comeca_a_segunda(self):
        self.acrescentar("horas.csv", "2026-12-09,rui,P01,4")
        with self.assertRaisesRegex(g.ErroDados, "segunda-feira"):
            g.processar(self.pasta)

    def test_alerta_horas_a_mais(self):
        self.acrescentar("horas.csv", "2026-12-07,tiago,INT,20")
        _, alertas = g.processar(self.pasta)
        self.assertTrue(any("tiago registou" in a for a in alertas))

    def test_traducoes_no_json(self):
        painel, alertas = g.processar(self.pasta)
        self.assertEqual(painel["traducoes"]["Gestão"], "Management")
        self.assertFalse(any("sem tradução" in a for a in alertas))

    def test_aviso_sem_traducao(self):
        self.acrescentar("avisos.csv", "2026-12-02,Aviso novo,Texto sem inglês")
        _, alertas = g.processar(self.pasta)
        self.assertTrue(any("sem tradução" in a and "Aviso novo" in a for a in alertas))

    def test_traducao_vazia(self):
        self.acrescentar("traducoes.csv", "Só português,")
        with self.assertRaisesRegex(g.ErroDados, "traducoes.csv, linha"):
            g.processar(self.pasta)


if __name__ == "__main__":
    unittest.main()
