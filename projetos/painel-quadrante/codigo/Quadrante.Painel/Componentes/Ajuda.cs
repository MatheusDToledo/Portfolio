using Quadrante.Logica;

namespace Quadrante.Painel.Componentes;

/// <summary>Pequenas ajudas partilhadas pelos componentes.</summary>
public static class Ajuda
{
    /// <summary>Classe CSS da cor do departamento: d1 a d5, pela ordem do painel.json.</summary>
    public static string ClasseDepto(PainelDados dados, string departamento)
    {
        var i = dados.Departamentos.IndexOf(departamento);
        return i < 0 ? "d0" : $"d{i + 1}";
    }

    public static string ClasseNivel(Nivel n) => n switch
    {
        Nivel.Ok => "ok",
        Nivel.Atencao => "atencao",
        Nivel.Risco => "risco",
        Nivel.Concluido => "concluido",
        _ => "planeado",
    };

    public static string NomeNivel(Nivel n) => n switch
    {
        Nivel.Ok => Lingua.T("No bom caminho", "On track"),
        Nivel.Atencao => Lingua.T("Atenção", "Watch"),
        Nivel.Risco => Lingua.T("Em risco", "At risk"),
        Nivel.Concluido => Lingua.T("Concluído", "Done"),
        _ => Lingua.T("Planeado", "Planned"),
    };

    public static string IconeNivel(Nivel n) => n switch
    {
        Nivel.Ok => "✓",
        Nivel.Atencao => "!",
        Nivel.Risco => "▲",
        Nivel.Concluido => "✓",
        _ => "○",
    };

    public static string Pct(double v) => $"{Math.Clamp(v, 0, 100).ToString("0.#", System.Globalization.CultureInfo.InvariantCulture)}%";
}
