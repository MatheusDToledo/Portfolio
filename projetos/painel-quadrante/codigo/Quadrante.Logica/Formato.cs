using System.Globalization;

namespace Quadrante.Logica;

/// <summary>
/// Datas e números em português ou inglês (ver <see cref="Lingua"/>). O site usa
/// "globalização invariante" (fica mais leve), por isso os nomes dos meses e dos dias estão escritos aqui.
/// </summary>
public static class Formato
{
    private static readonly string[] MesesPt =
        ["janeiro", "fevereiro", "março", "abril", "maio", "junho",
         "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
    private static readonly string[] MesesEn =
        ["January", "February", "March", "April", "May", "June",
         "July", "August", "September", "October", "November", "December"];

    private static readonly string[] MesesCurtosPt =
        ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
    private static readonly string[] MesesCurtosEn =
        ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    // Começam no domingo, como o DayOfWeek do .NET.
    private static readonly string[] DiasSemanaPt =
        ["domingo", "segunda-feira", "terça-feira", "quarta-feira", "quinta-feira", "sexta-feira", "sábado"];
    private static readonly string[] DiasSemanaEn =
        ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

    private static readonly string[] DiasCurtosPt = ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"];
    private static readonly string[] DiasCurtosEn = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

    private static bool En => Lingua.Ingles;

    public static string[] Meses => En ? MesesEn : MesesPt;
    public static string[] MesesCurtos => En ? MesesCurtosEn : MesesCurtosPt;
    public static string[] DiasSemana => En ? DiasSemanaEn : DiasSemanaPt;
    public static string[] DiasCurtos => En ? DiasCurtosEn : DiasCurtosPt;

    /// <summary>10 dez 2026 · 10 Dec 2026</summary>
    public static string Data(DateOnly d) => $"{d.Day} {MesesCurtos[d.Month - 1]} {d.Year}";

    /// <summary>10 dez · 10 Dec</summary>
    public static string DataCurta(DateOnly d) => $"{d.Day} {MesesCurtos[d.Month - 1]}";

    /// <summary>quinta-feira, 10 de dezembro de 2026 · Thursday, 10 December 2026</summary>
    public static string DataLonga(DateOnly d) => En
        ? $"{DiasSemana[(int)d.DayOfWeek]}, {d.Day} {Meses[d.Month - 1]} {d.Year}"
        : $"{DiasSemana[(int)d.DayOfWeek]}, {d.Day} de {Meses[d.Month - 1]} de {d.Year}";

    /// <summary>10 de dezembro · 10 December</summary>
    public static string DiaEMes(DateOnly d) => En ? $"{d.Day} {Meses[d.Month - 1]}" : $"{d.Day} de {Meses[d.Month - 1]}";

    /// <summary>"2026-07" → "jul"</summary>
    public static string MesCurto(string aaaaMm) =>
        int.TryParse(aaaaMm.AsSpan(5, 2), out var m) ? MesesCurtos[m - 1] : aaaaMm;

    /// <summary>"2026-07" → "julho de 2026" · "July 2026"</summary>
    public static string MesLongo(string aaaaMm) =>
        int.TryParse(aaaaMm.AsSpan(5, 2), out var m)
            ? (En ? $"{Meses[m - 1]} {aaaaMm[..4]}" : $"{Meses[m - 1]} de {aaaaMm[..4]}")
            : aaaaMm;

    /// <summary>1234,5 → "1 234,5" em português (espaço fino nos milhares, vírgula nas décimas) e "1,234.5" em inglês.</summary>
    public static string Numero(double valor, int casas = 0)
    {
        var texto = valor.ToString("N" + casas, CultureInfo.InvariantCulture);
        return En ? texto : texto.Replace(",", "\u202F").Replace(".", ",");
    }

    public static string Horas(double h) => $"{Numero(h, h % 1 == 0 ? 0 : 1)} h";

    public static string Dias(int n) => En
        ? (n == 1 ? "1 day" : $"{n} days")
        : (n == 1 ? "1 dia" : $"{n} dias");

    public static string DiasUteis(int n) => En
        ? (n == 1 ? "1 working day" : $"{n} working days")
        : (n == 1 ? "1 dia útil" : $"{n} dias úteis");

    /// <summary>Data relativa: "hoje", "amanhã", "daqui a 5 dias", "há 2 dias" (ou em inglês).</summary>
    public static string Relativa(DateOnly d, DateOnly hoje)
    {
        var dif = d.DayNumber - hoje.DayNumber;
        return dif switch
        {
            0 => Lingua.T("hoje", "today"),
            1 => Lingua.T("amanhã", "tomorrow"),
            -1 => Lingua.T("ontem", "yesterday"),
            > 1 => Lingua.T($"daqui a {dif} dias", $"in {dif} days"),
            _ => Lingua.T($"há {-dif} dias", $"{-dif} days ago"),
        };
    }
}
