namespace Quadrante.Logica;

public enum Nivel { Ok, Atencao, Risco, Planeado, Concluido }

public sealed record EstadoProjeto(Nivel Nivel, string Motivo, double HorasGastas, double PercentagemHoras, int DiasUteisAteEntrega);

public sealed record Saldo(int Direito, int Marcados, int Restantes);

public sealed record Conflito(Pessoa Colega, Ausencia Ausencia);

public sealed record ResultadoPedido(
    int DiasUteis,
    Saldo SaldoAntes,
    int RestantesDepois,
    List<string> Erros,
    List<string> Alertas,
    List<Conflito> Conflitos)
{
    public bool Possivel => Erros.Count == 0;
}

/// <summary>
/// As contas do painel. Recebe os dados e a data "de hoje", que no site
/// pode ser mudada para ver o painel noutro dia.
/// </summary>
public sealed class Analise
{
    public const int AntecedenciaMinima = 10;   // dias úteis
    public const double MargemRisco = 15;       // pontos percentuais
    public const double MargemAtencao = 8;

    private readonly PainelDados _dados;
    private readonly Dictionary<string, Pessoa> _pessoas;

    public Calendario Calendario { get; }

    public Analise(PainelDados dados)
    {
        _dados = dados;
        _pessoas = dados.Pessoas.ToDictionary(p => p.Id);
        Calendario = new Calendario(dados.Feriados);
    }

    public Pessoa? PessoaPorId(string id) => _pessoas.GetValueOrDefault(id);

    // ---------- Ausências ----------

    public Ausencia? AusenciaEm(string pessoaId, DateOnly dia) =>
        _dados.Ausencias.FirstOrDefault(a => a.Pessoa == pessoaId && a.Inclui(dia));

    public List<(Pessoa Pessoa, Ausencia Ausencia)> ForaNoDia(DateOnly dia) =>
        _dados.Ausencias
            .Where(a => a.Inclui(dia) && _pessoas.ContainsKey(a.Pessoa))
            .Select(a => (_pessoas[a.Pessoa], a))
            .OrderBy(x => x.Item1.Nome)
            .ToList();

    public Ausencia? ProximaAusencia(string pessoaId, DateOnly dia) =>
        _dados.Ausencias
            .Where(a => a.Pessoa == pessoaId && a.Inicio > dia)
            .MinBy(a => a.Inicio);

    /// <summary>Dias de férias com direito, já marcados e que restam num ano.</summary>
    public Saldo SaldoFerias(string pessoaId, int ano)
    {
        var direito = PessoaPorId(pessoaId)?.DiasFerias ?? 0;
        var marcados = _dados.Ausencias
            .Where(a => a.Pessoa == pessoaId && a.Tipo == "Férias")
            .Sum(a => DiasUteisNoAno(a.Inicio, a.Fim, ano));
        return new Saldo(direito, marcados, direito - marcados);
    }

    private int DiasUteisNoAno(DateOnly inicio, DateOnly fim, int ano)
    {
        var de = inicio.Year < ano ? new DateOnly(ano, 1, 1) : inicio;
        var ate = fim.Year > ano ? new DateOnly(ano, 12, 31) : fim;
        return Calendario.DiasUteis(de, ate);
    }

    /// <summary>Verifica um pedido de férias sem o gravar.</summary>
    public ResultadoPedido SimularFerias(string pessoaId, DateOnly inicio, DateOnly fim, DateOnly hoje)
    {
        var erros = new List<string>();
        var alertas = new List<string>();
        var conflitos = new List<Conflito>();
        var pessoa = PessoaPorId(pessoaId);
        var saldo = SaldoFerias(pessoaId, inicio.Year);

        if (pessoa is null)
        {
            erros.Add("Escolhe uma pessoa.");
            return new ResultadoPedido(0, saldo, saldo.Restantes, erros, alertas, conflitos);
        }
        if (fim < inicio)
        {
            erros.Add("O último dia é antes do primeiro.");
            return new ResultadoPedido(0, saldo, saldo.Restantes, erros, alertas, conflitos);
        }

        var dias = Calendario.DiasUteis(inicio, fim);
        if (dias == 0)
            erros.Add("Esse período não tem dias úteis (só fins de semana ou feriados).");
        if (inicio <= hoje)
            erros.Add("As férias têm de começar depois de hoje.");

        var propria = _dados.Ausencias.FirstOrDefault(a => a.Pessoa == pessoaId && a.SobrepoeSe(inicio, fim));
        if (propria is not null)
            erros.Add($"Já tem {propria.Tipo.ToLowerInvariant()} marcadas de {Formato.Data(propria.Inicio)} a {Formato.Data(propria.Fim)}.");

        // Cada ano tem o seu saldo.
        var restantesDepois = saldo.Restantes;
        for (var ano = inicio.Year; ano <= fim.Year; ano++)
        {
            var diasNoAno = DiasUteisNoAno(inicio, fim, ano);
            var s = SaldoFerias(pessoaId, ano);
            if (ano == inicio.Year) restantesDepois = s.Restantes - diasNoAno;
            if (diasNoAno > s.Restantes)
                erros.Add($"Em {ano} só restam {Formato.Dias(s.Restantes)} de férias, e o pedido usa {diasNoAno}.");
        }

        if (inicio > hoje && Calendario.DiasUteisAte(hoje, inicio) < AntecedenciaMinima)
            alertas.Add($"Pede-se com {AntecedenciaMinima} dias úteis de antecedência. Fala com a tua chefia.");

        foreach (var a in _dados.Ausencias.Where(a => a.Pessoa != pessoaId && a.SobrepoeSe(inicio, fim)))
        {
            if (_pessoas.TryGetValue(a.Pessoa, out var colega) && colega.Departamento == pessoa.Departamento)
                conflitos.Add(new Conflito(colega, a));
        }

        var tamanho = _dados.Pessoas.Count(p => p.Departamento == pessoa.Departamento);
        for (var d = inicio; d <= fim; d = d.AddDays(1))
        {
            if (!Calendario.DiaUtil(d)) continue;
            var fora = 1 + conflitos.Count(c => c.Ausencia.Inclui(d));
            if (fora * 2 > tamanho)
            {
                alertas.Add($"A {Formato.Data(d)} ficaria fora mais de metade do departamento ({fora} de {tamanho}).");
                break;
            }
        }

        return new ResultadoPedido(dias, saldo, restantesDepois, erros, alertas, conflitos);
    }

    // ---------- Projetos ----------

    public EstadoProjeto EstadoDe(Projeto p, DateOnly hoje)
    {
        var gastas = p.HorasGastasAte(hoje);
        var pct = p.HorasOrcadas > 0 ? gastas / p.HorasOrcadas * 100 : 0;
        var faltam = Calendario.DiasUteisAte(hoje, p.Entrega);

        if (p.Estado == "Concluído")
            return new(Nivel.Concluido, "Entregue", gastas, pct, 0);
        if (p.Estado == "Planeado" && p.Inicio > hoje)
            return new(Nivel.Planeado, $"Começa a {Formato.Data(p.Inicio)}", gastas, pct, faltam);
        if (p.Entrega < hoje)
            return new(Nivel.Risco, "O prazo já passou", gastas, pct, 0);

        var diferenca = pct - p.Progresso;
        if (diferenca > MargemRisco)
            return new(Nivel.Risco, $"Já gastou {pct:0}% das horas, mas só tem {p.Progresso}% feito", gastas, pct, faltam);
        if (faltam <= 10 && p.Progresso < 80)
            return new(Nivel.Risco, $"Faltam {Formato.DiasUteis(faltam)} e tem {p.Progresso}% feito", gastas, pct, faltam);
        if (diferenca > MargemAtencao)
            return new(Nivel.Atencao, $"As horas gastas ({pct:0}%) vão à frente do progresso", gastas, pct, faltam);
        if (faltam <= 10)
            return new(Nivel.Atencao, $"Entrega daqui a {Formato.DiasUteis(faltam)}", gastas, pct, faltam);
        return new(Nivel.Ok, "Dentro do previsto", gastas, pct, faltam);
    }

    public List<Projeto> ProximasEntregas(DateOnly hoje, int quantas) =>
        _dados.Projetos
            .Where(p => p.Estado != "Concluído" && p.Entrega >= hoje)
            .OrderBy(p => p.Entrega)
            .Take(quantas)
            .ToList();

    // ---------- Horas ----------

    /// <summary>Os últimos <paramref name="quantos"/> meses com horas, até ao mês de <paramref name="hoje"/>.</summary>
    public List<HorasMes> UltimosMeses(DateOnly hoje, int quantos)
    {
        var limite = $"{hoje.Year:0000}-{hoje.Month:00}";
        return _dados.HorasPorMes
            .Where(m => string.CompareOrdinal(m.Mes, limite) <= 0)
            .OrderBy(m => m.Mes)
            .TakeLast(quantos)
            .ToList();
    }
}
