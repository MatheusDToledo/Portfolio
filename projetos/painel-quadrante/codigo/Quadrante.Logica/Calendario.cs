namespace Quadrante.Logica;

/// <summary>Contas com dias úteis: sem sábados, domingos nem feriados.</summary>
public sealed class Calendario
{
    private readonly Dictionary<DateOnly, Feriado> _feriados;

    public Calendario(IEnumerable<Feriado> feriados)
    {
        _feriados = feriados.GroupBy(f => f.Data).ToDictionary(g => g.Key, g => g.First());
    }

    public Feriado? FeriadoEm(DateOnly dia) => _feriados.GetValueOrDefault(dia);

    public static bool FimDeSemana(DateOnly dia) =>
        dia.DayOfWeek is DayOfWeek.Saturday or DayOfWeek.Sunday;

    public bool DiaUtil(DateOnly dia) => !FimDeSemana(dia) && !_feriados.ContainsKey(dia);

    /// <summary>Dias úteis entre duas datas, contando as duas.</summary>
    public int DiasUteis(DateOnly inicio, DateOnly fim)
    {
        if (fim < inicio) return 0;
        var total = 0;
        for (var d = inicio; d <= fim; d = d.AddDays(1))
            if (DiaUtil(d)) total++;
        return total;
    }

    /// <summary>Dias úteis que faltam depois de <paramref name="hoje"/> até <paramref name="prazo"/> (inclui o prazo).</summary>
    public int DiasUteisAte(DateOnly hoje, DateOnly prazo) =>
        prazo <= hoje ? 0 : DiasUteis(hoje.AddDays(1), prazo);

    /// <summary>Segunda-feira da semana de <paramref name="dia"/>.</summary>
    public static DateOnly InicioDaSemana(DateOnly dia) =>
        dia.AddDays(-(((int)dia.DayOfWeek + 6) % 7));
}
