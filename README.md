# Maré Boa — Viagem para Praia

Protótipo responsivo de um site de viagem, desenvolvido com HTML, CSS e JavaScript puro.

## Como abrir

1. Extraia o arquivo ZIP (se estiver usando o pacote compactado).
2. Abra `index.html` no navegador. Para uma execução local mais próxima de produção, use um servidor estático, por exemplo `python -m http.server 8000`, dentro desta pasta.
3. Acesse `http://localhost:8000`.

## Telas e recursos

- Cadastro e login demonstrativos, com alternância entre os formulários.
- Página inicial com boas-vindas, destino, datas, preço e chamadas para inscrição.
- Seções de experiência, roteiro, pacote e formulário.
- Cálculo de estimativa conforme número de viajantes e opcionais.
- Máscara simples para telefone, validação de campos e confirmação de inscrição.
- Menu adaptado para telas menores e layout responsivo para celular, tablet e desktop.
- Inscrições e perfis de demonstração armazenados localmente no navegador (`localStorage`).

## Importante

Este é um protótipo front-end. O cadastro/login não possui autenticação de servidor; no login de demonstração, a senha é verificada apenas quanto ao preenchimento e tamanho. Não use dados reais. Para publicar o projeto, conecte autenticação segura, banco de dados, proteção de dados, disponibilidade real e gateway de pagamento.

As datas, valores, número de vagas, hospedagem e serviços apresentados são ilustrativos. A inscrição não representa reserva ou compra.
