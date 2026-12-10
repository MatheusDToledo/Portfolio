namespace Quadrante.Logica;

/// <summary>
/// Português ou inglês. O botão PT/EN do painel muda <see cref="Ingles"/>.
/// <list type="bullet">
/// <item><c>T("Equipa", "Team")</c>: textos do próprio painel, escritos no código.</item>
/// <item><c>D("Gestão")</c>: textos que vêm dos dados (cargos, departamentos, projetos, avisos...).
/// O inglês está no ficheiro dados/traducoes.csv; se faltar, fica o português.</item>
/// </list>
/// </summary>
public static class Lingua
{
    public static bool Ingles { get; set; }

    public static IReadOnlyDictionary<string, string> Traducoes { get; set; } = new Dictionary<string, string>();

    public static string T(string pt, string en) => Ingles ? en : pt;

    public static string D(string texto) =>
        Ingles && Traducoes.TryGetValue(texto, out var en) && en.Length > 0 ? en : texto;
}
