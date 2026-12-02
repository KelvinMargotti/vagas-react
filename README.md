# OpenBoard

Grupo: Guilherme e Kelvin

## Melhorias de design
- Mudamos a tela de login: o formulário agora fica num card no meio da tela, com o nome do site em cima.
- A página 404 ficou com o mesmo estilo do login.
- A página de detalhes da vaga mostra os dados (salário, modelo, tipo, área e localização) em blocos dentro de um card, com o ícone da empresa maior.
- Os cards de vaga ganharam etiquetas de tipo, área e localização, o salário fica em verde e o card sobe um pouco quando passa o mouse.
- Colocamos uma cor roxa nos botões, no logo, nos ícones das vagas e nos checkboxes dos filtros. Os botões têm uma sombra leve e escurecem quando passa o mouse.
- O topo das seções da Home ganhou um fundo com um degradê roxo bem claro.
- Os links não são mais azuis: ficam cinza e ficam roxos e sublinhados quando passa o mouse. O "candidatar-se" virou um botão com borda.
- O painel de filtros ficou dentro de um card, com uma linha separando cada grupo.
- Os depoimentos ficaram em cards, um do lado do outro.
- Quando nenhuma vaga é encontrada, aparece uma caixa com a mensagem e um botão para limpar os filtros.
- No formulário de publicar vaga, o campo com erro fica com a borda vermelha e a mensagem aparece embaixo dele.
- Em telas menores (celular), os filtros aparecem em cima da lista em vez de sumir, e os cards e depoimentos ficam um embaixo do outro.
- Ajustamos os espaçamentos da Home.

## Melhorias de funcionalidade
- Campo de busca em cima da lista de vagas: dá para procurar pelo cargo ou pelo nome da empresa, e funciona junto com os filtros. O botão limpar também apaga a busca.
- No login, se o e-mail ou a senha estiverem vazios, aparece uma mensagem e não entra na Home.
- As mensagens da newsletter (erro e sucesso) agora usam classes do CSS em vez de estilo direto no código, e o campo e o botão ficaram alinhados.
- Botões "Vaga anterior" e "Próxima vaga" na página de detalhes.
- O filtro de localização passou a funcionar (algumas vagas estavam com o campo escrito errado).
- Quando clica em limpar, aparece o aviso "Filtros limpos!" por 3 segundos.
- O contador mostra "1 vaga" ou "X vagas".
- No formulário de publicar vaga, a mensagem de erro de um campo some quando você começa a preencher ele.
- Depois de publicar uma vaga dá para voltar para a lista ou publicar outra.
- Os links do header e do footer (Entrar, Publicar Vaga e o logo) levam para as páginas certas.
- Os depoimentos agora vêm do arquivo `src/data/depoimentos.js` e são mostrados com `.map()`.
- Adicionamos os campos `tipo` e `localizacao` nas vagas e cadastramos 10 vagas com tipos, áreas e lugares diferentes para testar os filtros.

## Como rodar
```
npm install
npm run dev
```
