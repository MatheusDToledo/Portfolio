using System.Text.Json.Serialization;

namespace Quadrante.Logica;

// Estas classes têm a mesma forma do painel.json criado pelo gerar_dados.py.

public sealed class PainelDados
{
    public Empresa Empresa { get; set; } = new();
    public DateTime GeradoEm { get; set; }
    public DateOnly? HorasAte { get; set; }
    public List<string> Departamentos { get; set; } = [];
    public List<Pessoa> Pessoas { get; set; } = [];
    public List<Projeto> Projetos { get; set; } = [];
    public List<Ausencia> Ausencias { get; set; } = [];
    public List<Feriado> Feriados { get; set; } = [];
    public List<Aviso> Avisos { get; set; } = [];
    public List<HorasMes> HorasPorMes { get; set; } = [];

    /// <summary>Textos dos dados em inglês: português → inglês (de dados/traducoes.csv).</summary>
    public Dictionary<string, string> Traducoes { get; set; } = [];
}

public sealed class Empresa
{
    public string Nome { get; set; } = "";
    public string Descricao { get; set; } = "";
    public string Local { get; set; } = "";
}

public sealed class Pessoa
{
    public string Id { get; set; } = "";
    public string Nome { get; set; } = "";
    public string Cargo { get; set; } = "";
    public string Departamento { get; set; } = "";
    public string Local { get; set; } = "";
    public string Extensao { get; set; } = "";
    public DateOnly Entrada { get; set; }
    public int DiasFerias { get; set; }
    public List<string> Competencias { get; set; } = [];
    public double HorasTotal { get; set; }

    [JsonIgnore]
    public string Iniciais
    {
        get
        {
            var partes = Nome.Split(' ', StringSplitOptions.RemoveEmptyEntries);
            return partes.Length switch
            {
                0 => "?",
                1 => partes[0][..1].ToUpperInvariant(),
                _ => $"{partes[0][0]}{partes[^1][0]}".ToUpperInvariant(),
            };
        }
    }

    [JsonIgnore]
    public string PrimeiroNome => Nome.Split(' ')[0];
}

public sealed class Projeto
{
    public string Id { get; set; } = "";
    public string Nome { get; set; } = "";
    public string Cliente { get; set; } = "";
    public string Estado { get; set; } = "";
    public string Responsavel { get; set; } = "";
    public List<string> Equipa { get; set; } = [];
    public DateOnly Inicio { get; set; }
    public DateOnly Entrega { get; set; }
    public double HorasOrcadas { get; set; }
    public int Progresso { get; set; }
    public List<HorasSemana> HorasSemanais { get; set; } = [];

    /// <summary>Horas gastas até ao fim da semana que contém <paramref name="dia"/>.</summary>
    public double HorasGastasAte(DateOnly dia) =>
        HorasSemanais.Where(s => s.Semana <= dia).Sum(s => s.Horas);
}

public sealed class HorasSemana
{
    public DateOnly Semana { get; set; }
    public double Horas { get; set; }
}

public sealed class Ausencia
{
    public string Pessoa { get; set; } = "";
    public string Tipo { get; set; } = "";
    public DateOnly Inicio { get; set; }
    public DateOnly Fim { get; set; }
    public string Nota { get; set; } = "";

    public bool Inclui(DateOnly dia) => dia >= Inicio && dia <= Fim;
    public bool SobrepoeSe(DateOnly inicio, DateOnly fim) => inicio <= Fim && Inicio <= fim;
}

public sealed class Feriado
{
    public DateOnly Data { get; set; }
    public string Nome { get; set; } = "";
    public string Tipo { get; set; } = "";
}

public sealed class Aviso
{
    public DateOnly Data { get; set; }
    public string Titulo { get; set; } = "";
    public string Texto { get; set; } = "";
}

public sealed class HorasMes
{
    public string Mes { get; set; } = "";
    public List<double> Valores { get; set; } = [];
}

[JsonSourceGenerationOptions(PropertyNamingPolicy = JsonKnownNamingPolicy.SnakeCaseLower)]
[JsonSerializable(typeof(PainelDados))]
public partial class PainelJson : JsonSerializerContext;
