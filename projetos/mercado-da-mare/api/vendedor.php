<?php
// Área do vendedor: entrar com palavra-passe, ver as encomendas e mudar o estado.

require __DIR__ . '/db.php';
session_start();

// Token contra pedidos falsificados de outros sites (CSRF)
if (empty($_SESSION['csrf'])) {
    $_SESSION['csrf'] = bin2hex(random_bytes(16));
}
$csrf = $_SESSION['csrf'];
$erro = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (!hash_equals($csrf, (string)($_POST['csrf'] ?? ''))) {
        http_response_code(400);
        exit('Pedido inválido.');
    }
    $acao = $_POST['acao'] ?? '';

    if ($acao === 'entrar') {
        if (hash_equals(config()['senha_vendedor'], (string)($_POST['senha'] ?? ''))) {
            session_regenerate_id(true);
            $_SESSION['vendedor'] = true;
        } else {
            $erro = 'Palavra-passe errada.';
        }
    } elseif ($acao === 'sair') {
        $_SESSION = [];
        session_destroy();
        header('Location: vendedor.php');
        exit;
    } elseif ($acao === 'estado' && !empty($_SESSION['vendedor'])) {
        $estado = $_POST['estado'] ?? '';
        if (in_array($estado, ['nova', 'pronta', 'levantada'], true)) {
            $st = db()->prepare('UPDATE encomendas SET estado = ? WHERE id = ?');
            $st->execute([$estado, (int)($_POST['id'] ?? 0)]);
        }
        header('Location: vendedor.php'); // evita reenviar o formulário ao recarregar
        exit;
    }
}

$entrou = !empty($_SESSION['vendedor']);
$encomendas = [];
if ($entrou) {
    $encomendas = db()->query(
        "SELECT * FROM encomendas
         ORDER BY FIELD(estado, 'nova', 'pronta', 'levantada'), criada_em DESC
         LIMIT 100"
    )->fetchAll();

    // Itens de todas as encomendas de uma vez
    $itens = [];
    $st = db()->query(
        'SELECT i.encomenda_id, i.quantidade, p.nome, p.unidade
         FROM encomenda_itens i JOIN produtos p ON p.id = i.produto_id'
    );
    foreach ($st as $i) {
        $itens[$i['encomenda_id']][] = $i;
    }
}

$euro = fn($v) => number_format((float)$v, 2, ',', ' ') . ' €';
$qtd  = fn($i) => rtrim(rtrim(number_format((float)$i['quantidade'], 1, ',', ''), '0'), ',') . ' ' . $i['unidade'];
?>
<!doctype html>
<html lang="pt-PT">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex">
  <title>Área do vendedor · Mercado da Maré</title>
  <link rel="stylesheet" href="vendedor.css">
</head>
<body>
<header class="top">
  <strong>Mercado da Maré</strong> · Área do vendedor
  <?php if ($entrou): ?>
    <form method="post" class="sair">
      <input type="hidden" name="csrf" value="<?= e($csrf) ?>">
      <button name="acao" value="sair">Sair</button>
    </form>
  <?php endif; ?>
</header>

<main>
<?php if (!$entrou): ?>
  <form method="post" class="login">
    <h1>Entrar</h1>
    <input type="hidden" name="csrf" value="<?= e($csrf) ?>">
    <label>Palavra-passe <input type="password" name="senha" required autofocus></label>
    <?php if ($erro): ?><p class="erro" role="alert"><?= e($erro) ?></p><?php endif; ?>
    <button name="acao" value="entrar">Entrar</button>
  </form>

<?php else: ?>
  <h1>Encomendas</h1>
  <?php if (!$encomendas): ?>
    <p>Ainda não há encomendas. Faz uma no site para testar.</p>
  <?php endif; ?>

  <div class="lista">
  <?php foreach ($encomendas as $enc): ?>
    <article class="enc estado-<?= e($enc['estado']) ?>">
      <header>
        <h2>#<?= (int)$enc['id'] ?> · <?= e($enc['nome']) ?></h2>
        <span class="selo"><?= e($enc['estado']) ?></span>
      </header>
      <p class="meta"><?= e($enc['horario']) ?> · <?= e($enc['telemovel']) ?></p>
      <ul>
        <?php foreach ($itens[$enc['id']] ?? [] as $i): ?>
          <li><?= e($i['nome']) ?> <b><?= e($qtd($i)) ?></b></li>
        <?php endforeach; ?>
      </ul>
      <p class="total">Total: <b><?= $euro($enc['total']) ?></b></p>
      <form method="post" class="acoes">
        <input type="hidden" name="csrf" value="<?= e($csrf) ?>">
        <input type="hidden" name="acao" value="estado">
        <input type="hidden" name="id" value="<?= (int)$enc['id'] ?>">
        <?php if ($enc['estado'] === 'nova'): ?>
          <button name="estado" value="pronta">Marcar como pronta</button>
        <?php elseif ($enc['estado'] === 'pronta'): ?>
          <button name="estado" value="levantada">Marcar como levantada</button>
        <?php else: ?>
          <button name="estado" value="nova" class="sec">Reabrir</button>
        <?php endif; ?>
      </form>
    </article>
  <?php endforeach; ?>
  </div>
<?php endif; ?>
</main>
</body>
</html>
