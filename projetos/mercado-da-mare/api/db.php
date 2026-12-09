<?php
// Liga à base de dados MySQL com PDO. Usado por encomenda.php e vendedor.php.

function config(): array
{
    // Usa o config.php se existir; senão, os valores de exemplo.
    $ficheiro = file_exists(__DIR__ . '/config.php') ? __DIR__ . '/config.php' : __DIR__ . '/config.example.php';
    return require $ficheiro;
}

function db(): PDO
{
    static $pdo = null;                 // liga só uma vez por pedido
    if ($pdo === null) {
        $c = config();
        $pdo = new PDO(
            "mysql:host={$c['db_host']};dbname={$c['db_nome']};charset=utf8mb4",
            $c['db_user'],
            $c['db_pass'],
            [
                PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION, // erros viram exceções
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                PDO::ATTR_EMULATE_PREPARES   => false,                  // prepared statements reais
            ]
        );
    }
    return $pdo;
}

// Escreve texto em HTML sem deixar injetar código (proteção contra XSS).
function e(string $texto): string
{
    return htmlspecialchars($texto, ENT_QUOTES, 'UTF-8');
}
