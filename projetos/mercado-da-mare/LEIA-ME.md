# Mercado da Maré

Site de um mercado local **fictício**, feito para o meu portfólio, com apoio de IA.

- **Só a parte da frente (HTML, CSS, JavaScript):** abre `index.html` ou vê online no GitHub Pages. As encomendas funcionam em modo de demonstração e não são gravadas.
- **Com a parte de trás (PHP + MySQL):** as encomendas ficam gravadas numa base de dados e há uma área do vendedor.

## Ficheiros

| Ficheiro | O que faz |
|---|---|
| `index.html`, `styles.css`, `app.js` | O site: bancas, planta, calendário da época, cesto |
| `api/schema.sql` | Cria a base de dados `mercado_mare` (produtos, encomendas, itens) |
| `api/db.php` | Liga ao MySQL com PDO |
| `api/encomenda.php` | Recebe a encomenda em JSON, valida-a, calcula o total com os preços da base de dados e grava-a |
| `api/vendedor.php` | Área do vendedor: entrar com palavra-passe, ver as encomendas, marcá-las como prontas ou levantadas |
| `api/config.example.php` | Definições (base de dados e palavra-passe do vendedor) |

## Como pôr a funcionar no XAMPP

1. Instala o [XAMPP](https://www.apachefriends.org/) e liga o **Apache** e o **MySQL** no painel.
2. Copia a pasta `mercado-da-mare` para `C:\xampp\htdocs\`.
3. Abre http://localhost/phpmyadmin, separador **Importar**, e escolhe `api/schema.sql`.
4. Copia `api/config.example.php` para `api/config.php` e muda a `senha_vendedor`.
5. Abre http://localhost/mercado-da-mare/ e faz uma encomenda.
6. Abre http://localhost/mercado-da-mare/api/vendedor.php e entra com a palavra-passe.

## Boas práticas usadas

- **Prepared statements (PDO):** protegem contra SQL injection.
- **`htmlspecialchars`:** protege contra XSS na área do vendedor.
- **Validação também no servidor:** nome, telemóvel e quantidades. O preço vem sempre da base de dados, nunca do navegador.
- **Transação:** a encomenda e os itens são gravados juntos, ou não é gravado nada.
- **Token CSRF e `session_regenerate_id`:** protegem a área do vendedor.
- **Palavras-passe fora do Git:** o `config.php` está no `.gitignore`.
