<?php
// Recebe uma encomenda do site (JSON) e grava-a na base de dados.
//
// Pedido (POST, JSON):
//   { "nome": "Ana", "tel": "912345678", "hora": "Quinta (amanhã), 7h – 9h",
//     "itens": { "sardinha": 1.5, "pao": 2 } }
// Resposta (JSON):
//   { "ok": true, "numero": 12, "total": 15.75 }   ou   { "ok": false, "erro": "..." }

require __DIR__ . '/db.php';
header('Content-Type: application/json; charset=utf-8');

function responder(int $codigo, array $dados): void
{
    http_response_code($codigo);
    echo json_encode($dados, JSON_UNESCAPED_UNICODE);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    responder(405, ['ok' => false, 'erro' => 'Use POST.']);
}

$pedido = json_decode(file_get_contents('php://input'), true);
if (!is_array($pedido)) {
    responder(400, ['ok' => false, 'erro' => 'Pedido inválido.']);
}

// ---- 1. Validar os dados (nunca confiar só na validação do navegador) ----
$nome  = trim((string)($pedido['nome'] ?? ''));
$tel   = preg_replace('/\s+/', '', (string)($pedido['tel'] ?? ''));
$hora  = trim((string)($pedido['hora'] ?? ''));
$itens = $pedido['itens'] ?? null;

if ($nome === '' || mb_strlen($nome) > 80) {
    responder(422, ['ok' => false, 'erro' => 'Indique o nome.']);
}
if (!preg_match('/^9[1236][0-9]{7}$/', $tel)) {
    responder(422, ['ok' => false, 'erro' => 'Telemóvel inválido.']);
}
if ($hora === '' || mb_strlen($hora) > 60) {
    responder(422, ['ok' => false, 'erro' => 'Escolha o horário.']);
}
if (!is_array($itens) || count($itens) === 0 || count($itens) > 20) {
    responder(422, ['ok' => false, 'erro' => 'O cesto está vazio.']);
}

try {
    $db = db();

    // ---- 2. Ir buscar os preços verdadeiros à base de dados ----
    $produtos = [];
    foreach ($db->query('SELECT id, preco, passo FROM produtos') as $p) {
        $produtos[$p['id']] = $p;
    }

    $linhas = [];
    $total = 0.0;
    foreach ($itens as $id => $qtd) {
        if (!isset($produtos[$id])) {
            responder(422, ['ok' => false, 'erro' => 'Produto desconhecido.']);
        }
        $qtd = (float)$qtd;
        $passo = (float)$produtos[$id]['passo'];
        // a quantidade tem de ser positiva, razoável e múltipla do passo (ex.: 0,5 kg)
        if ($qtd <= 0 || $qtd > 50 || fmod($qtd * 10, $passo * 10) != 0) {
            responder(422, ['ok' => false, 'erro' => 'Quantidade inválida.']);
        }
        $preco = (float)$produtos[$id]['preco'];
        $linhas[] = [$id, $qtd, $preco];
        $total += $preco * $qtd;
    }
    $total = round($total, 2);

    // ---- 3. Gravar tudo numa transação: ou fica tudo gravado, ou nada ----
    $db->beginTransaction();

    $st = $db->prepare('INSERT INTO encomendas (nome, telemovel, horario, total) VALUES (?, ?, ?, ?)');
    $st->execute([$nome, $tel, $hora, $total]);
    $numero = (int)$db->lastInsertId();

    $st = $db->prepare('INSERT INTO encomenda_itens (encomenda_id, produto_id, quantidade, preco_unit) VALUES (?, ?, ?, ?)');
    foreach ($linhas as [$id, $qtd, $preco]) {
        $st->execute([$numero, $id, $qtd, $preco]);
    }

    $db->commit();
    responder(201, ['ok' => true, 'numero' => $numero, 'total' => $total]);
} catch (Throwable $erro) {
    if (isset($db) && $db->inTransaction()) {
        $db->rollBack();
    }
    error_log('Mercado da Maré: ' . $erro->getMessage()); // o detalhe fica no registo do servidor, não no ecrã
    responder(500, ['ok' => false, 'erro' => 'Não foi possível gravar a encomenda. Tente outra vez.']);
}
