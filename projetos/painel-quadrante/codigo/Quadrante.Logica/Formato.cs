using System.Globalization;

namespace Quadrante.Logica;

/// <summary>
/// Datas e números à portuguesa. O site usa "globalização invariante" (fica mais leve),
/// por isso os nomes dos meses e dos dias estão escritos aqui.
/// </summary>
public static class Formato
{
    public static readonly string[] Meses =
        ["janeiro", "fevereiro", "março", "abril", "maio", "junho",
         "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];

    public static readonly string[] MesesCurtos =
        ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];

    // Começa no domingo, como o DayOfWeek do .NET.
    public static readonly string[] DiasSemana =
        ["domingo", "segunda-feira", "terça-feira", "quarta-feira", "quinta-feira", "sexta-feira", "sábado"];

    public static readonly string[] DiasCurtos = ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"];

    /// <summary>10 dez 2026</summary>
    public static string Data(DateOnly d) => $"{d.Day} {MesesCurtos[d.Month - 1]} {d.Year}";

    /// <summary>10 dez</summary>
    public static string DataCurta(DateOnly d) => $"{d.Day} {MesesCurtos[d.Month - 1]}";

    /// <summary>quinta-feira, 10 de dezembro de 2026</summary>
    public static string DataLonga(DateOnly d) =>
        $"{DiasSemana[(int)d.DayOfWeek]}, {d.Day} de {Meses[d.Month - 1]} de {d.Year}";

    /// <summary>"2026-07" → "jul"</summary>
    public static string MesCurto(string aaaaMm) =>
        int.TryParse(aaaaMm.AsSpan(5, 2), out var m) ? MesesCurtos[m - 1] : aaaaMm;

    /// <summary>"2026-07" → "julho de 2026"</summary>
    public static string MesLongo(string aaaaMm) =>
        int.TryParse(aaaaMm.AsSpan(5, 2), out var m) ? $"{Meses[m - 1]} de {aaaaMm[..4]}" : aaaaMm;

    /// <summary>1234,5 → "1 234,5" (espaço fino nos milhares, vírgula nas décimas).</summary>
    public static string Numero(double valor, int casas = 0)
    {
        var texto = valor.ToString("N" + casas, CultureInfo.InvariantCulture);
        return texto.Replace(",", " ").Replace(".", ",");
    }

    public static string Horas(double h) => $"{Numero(h, h % 1 == 0 ? 0 : 1)} h";

    public static string Dias(int n) => n == 1 ? "1 dia" : $"{n} dias";

    public static string DiasUteis(int n) => n == 1 ? "1 dia útil" : $"{n} dias úteis";

    /// <summary>Data relativa: "hoje", "amanhã", "daqui a 5 dias", "há 2 dias".</summary>
    public static string Relativa(DateOnly d, DateOnly hoje)
    {
        var dif = d.DayNumber - hoje.DayNumber;
        return dif switch
        {
            0 => "hoje",
            1 => "amanhã",
            -1 => "ontem",
            > 1 => $"daqui a {dif} dias",
            _ => $"há {-dif} dias",
        };
    }
}
