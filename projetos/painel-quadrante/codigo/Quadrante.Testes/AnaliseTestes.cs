using Quadrante.Logica;

namespace Quadrante.Testes;

public class AnaliseTestes
{
    private static DateOnly D(int a, int m, int d) => new(a, m, d);

    /// <summary>Dados pequenos, feitos à mão, para cada teste saber o resultado certo.</summary>
    private static PainelDados Dados() => new()
    {
        Departamentos = ["Desenvolvimento", "Design"],
        Pessoas =
        [
            new() { Id = "rui", Nome = "Rui Fonseca", Departamento = "Desenvolvimento", DiasFerias = 22 },
            new() { Id = "bia", Nome = "Beatriz Lopes", Departamento = "Desenvolvimento", DiasFerias = 22 },
            new() { Id = "tiago", Nome = "Tiago Carvalho", Departamento = "Desenvolvimento", DiasFerias = 22 },
            new() { Id = "ines", Nome = "Inês Sousa", Departamento = "Design", DiasFerias = 23 },
        ],
        Feriados =
        [
            new() { Data = D(2026, 12, 8), Nome = "Imaculada Conceição" },
            new() { Data = D(2026, 12, 25), Nome = "Natal" },
        ],
        Ausencias =
        [
            new() { Pessoa = "rui", Tipo = "Férias", Inicio = D(2026, 8, 3), Fim = D(2026, 8, 14) },
            new() { Pessoa = "bia", Tipo = "Férias", Inicio = D(2026, 12, 21), Fim = D(2026, 12, 31) },
            new() { Pessoa = "ines", Tipo = "Formação", Inicio = D(2026, 12, 10), Fim = D(2026, 12, 11) },
        ],
    };

    [Fact]
    public void DiasUteis_SemFimDeSemanaNemFeriados()
    {
        var cal = new Calendario(Dados().Feriados);
        // 7 a 11 dez 2026: seg a sex, mas dia 8 é feriado
        Assert.Equal(4, cal.DiasUteis(D(2026, 12, 7), D(2026, 12, 11)));
        // sábado e domingo
        Assert.Equal(0, cal.DiasUteis(D(2026, 12, 12), D(2026, 12, 13)));
        Assert.Equal(0, cal.DiasUteis(D(2026, 12, 11), D(2026, 12, 7)));
    }

    [Fact]
    public void InicioDaSemana_EASegunda()
    {
        Assert.Equal(D(2026, 12, 7), Calendario.InicioDaSemana(D(2026, 12, 10)));
        Assert.Equal(D(2026, 12, 7), Calendario.InicioDaSemana(D(2026, 12, 13)));
    }

    [Fact]
    public void ForaNoDia_MostraQuemEstaAusente()
    {
        var a = new Analise(Dados());
        var fora = a.ForaNoDia(D(2026, 12, 10));
        Assert.Single(fora);
        Assert.Equal("ines", fora[0].Pessoa.Id);
    }

    [Fact]
    public void Saldo_ContaSoDiasUteisDeFerias()
    {
        var a = new Analise(Dados());
        // 21 a 31 dez: 9 dias úteis menos o Natal (25) = 8
        Assert.Equal(new Saldo(22, 8, 14), a.SaldoFerias("bia", 2026));
        // A formação não conta como férias
        Assert.Equal(new Saldo(23, 0, 23), a.SaldoFerias("ines", 2026));
    }

    [Fact]
    public void Pedido_ComColegaDoMesmoDepartamento_DaConflito()
    {
        var a = new Analise(Dados());
        var r = a.SimularFerias("rui", D(2026, 12, 28), D(2026, 12, 30), hoje: D(2026, 12, 1));
        Assert.True(r.Possivel);
        Assert.Equal(3, r.DiasUteis);
        Assert.Single(r.Conflitos);
        Assert.Equal("bia", r.Conflitos[0].Colega.Id);
        Assert.Equal(22 - 10 - 3, r.RestantesDepois);
    }

    [Fact]
    public void Pedido_NoPassadoOuSobreposto_ERecusado()
    {
        var a = new Analise(Dados());
        Assert.False(a.SimularFerias("rui", D(2026, 11, 2), D(2026, 11, 3), hoje: D(2026, 12, 1)).Possivel);
        Assert.False(a.SimularFerias("rui", D(2026, 8, 10), D(2026, 8, 20), hoje: D(2026, 7, 1)).Possivel);
        Assert.False(a.SimularFerias("rui", D(2026, 12, 30), D(2026, 12, 28), hoje: D(2026, 12, 1)).Possivel);
    }

    [Fact]
    public void Pedido_ComDiasAMais_ERecusado()
    {
        var a = new Analise(Dados());
        var r = a.SimularFerias("tiago", D(2026, 9, 1), D(2026, 10, 30), hoje: D(2026, 7, 1));
        Assert.False(r.Possivel);
        Assert.Contains(r.Erros, e => e.Contains("só restam"));
    }

    [Fact]
    public void Pedido_EmCimaDaHora_DaAlerta()
    {
        var a = new Analise(Dados());
        var r = a.SimularFerias("tiago", D(2026, 12, 14), D(2026, 12, 15), hoje: D(2026, 12, 10));
        Assert.True(r.Possivel);
        Assert.Contains(r.Alertas, x => x.Contains("antecedência"));
    }

    [Theory]
    [InlineData(100, 50, Nivel.Ok)]       // 30 h de 100 = 30%, progresso 50%
    [InlineData(100, 20, Nivel.Atencao)]  // 30% gasto, 20% feito: 10 pontos
    [InlineData(100, 10, Nivel.Risco)]    // 30% gasto, 10% feito: 20 pontos
    public void EstadoDoProjeto_ComparaHorasComProgresso(double orcadas, int progresso, Nivel esperado)
    {
        var dados = Dados();
        var p = new Projeto
        {
            Estado = "Em curso", Inicio = D(2026, 10, 5), Entrega = D(2027, 3, 31),
            HorasOrcadas = orcadas, Progresso = progresso,
            HorasSemanais = [new() { Semana = D(2026, 10, 5), Horas = 20 }, new() { Semana = D(2026, 10, 12), Horas = 10 }],
        };
        Assert.Equal(esperado, new Analise(dados).EstadoDe(p, D(2026, 12, 10)).Nivel);
    }

    [Fact]
    public void EstadoDoProjeto_SoContaHorasAteAoDia()
    {
        var p = new Projeto
        {
            Estado = "Em curso", Inicio = D(2026, 10, 5), Entrega = D(2027, 3, 31), HorasOrcadas = 100, Progresso = 10,
            HorasSemanais = [new() { Semana = D(2026, 10, 5), Horas = 10 }, new() { Semana = D(2026, 12, 7), Horas = 40 }],
        };
        var a = new Analise(Dados());
        Assert.Equal(10, a.EstadoDe(p, D(2026, 11, 1)).HorasGastas);
        Assert.Equal(Nivel.Risco, a.EstadoDe(p, D(2026, 12, 10)).Nivel);
    }

    [Fact]
    public void EstadoDoProjeto_PrazoCurtoComPoucoFeito_ERisco()
    {
        var p = new Projeto { Estado = "Em curso", Inicio = D(2026, 10, 5), Entrega = D(2026, 12, 18), HorasOrcadas = 100, Progresso = 60 };
        var e = new Analise(Dados()).EstadoDe(p, D(2026, 12, 10));
        Assert.Equal(Nivel.Risco, e.Nivel);
        Assert.Equal(6, e.DiasUteisAteEntrega);
        Assert.Equal("Faltam 6 dias úteis e tem 60% feito", e.Motivo);
    }

    [Fact]
    public void Formato_NumerosEDatasEmPortugues()
    {
        Assert.Equal("1 234,5", Formato.Numero(1234.5, 1));
        Assert.Equal("10 dez 2026", Formato.Data(D(2026, 12, 10)));
        Assert.Equal("quinta-feira, 10 de dezembro de 2026", Formato.DataLonga(D(2026, 12, 10)));
        Assert.Equal("RF", Dados().Pessoas[0].Iniciais);
    }

    [Fact]
    public void Em_ingles_as_datas_os_numeros_e_os_dados_mudam()
    {
        Lingua.Traducoes = new Dictionary<string, string> { ["Gestão"] = "Management" };
        Lingua.Ingles = true;
        try
        {
            Assert.Equal("10 Dec 2026", Formato.Data(D(2026, 12, 10)));
            Assert.Equal("Thursday, 10 December 2026", Formato.DataLonga(D(2026, 12, 10)));
            Assert.Equal("1,234.5", Formato.Numero(1234.5, 1));
            Assert.Equal("1 working day", Formato.DiasUteis(1));
            Assert.Equal("Management", Lingua.D("Gestão"));
            Assert.Equal("Design", Lingua.D("Design"));   // sem tradução: fica igual
        }
        finally
        {
            Lingua.Ingles = false;
        }
        Assert.Equal("Gestão", Lingua.D("Gestão"));
        Assert.Equal("1\u202F234,5", Formato.Numero(1234.5, 1));
    }
}
