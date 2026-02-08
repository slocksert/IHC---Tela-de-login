# NeoBank - Sistema de login

## Descricao do projeto
Sistema de login para um banco digital ficticio, desenvolvido como atividade de Interacao Humano-Computador (IHC). A aplicacao e executada localmente no navegador e simula a autenticacao sem servidor ou banco de dados.

## Requisitos e funcionamento
- Interface de login com validacao local.
- Feedback ao usuario por mensagens de erro, indicador de forca de senha e modais de sucesso/erro.
- Funcionamento offline, com toda a logica no navegador.
- Sem redirecionamento para outra pagina.

## Analise das metas de usabilidade
- Facil de lembrar como usar: fluxo curto, campos padrao e opcao "Lembrar-me" para reduzir etapas em acessos futuros.
- Facil de entender: rotulos claros, placeholders explicitos e mensagens de erro objetivas.
- Util: validacao imediata evita envios desnecessarios e orienta a correcao.
- Seguro (percepcao do usuario): bloqueio apos tentativas falhas, regra de senha explicita e sinal visual de seguranca.
- Eficiente: atalhos de teclado e feedback em tempo real diminuem tempo de tarefa.

## Analise das metas de experiencia (selecionadas)
- Esteticamente apreciavel: uso de gradientes, contrastes e hierarquia visual consistente.
- Motivador: mensagens de sucesso e progresso de senha reforcam a acao correta.
- Satisfatorio: retorno imediato ao concluir o login e transicoes suaves entre estados.
- Interessante: metodos alternativos de login simulados (biometria e QR Code).
- Agradavel: micro-interacoes discretas e mensagens de erro respeitosas.

## Tecnologias utilizadas
- HTML5
- CSS3 (flexbox, grid, animacoes, media queries)
- JavaScript (ES6+, DOM, localStorage)

## Instrucoes de execucao
1. Abra o arquivo index.html em um navegador.
2. Opcional: utilize um servidor local para evitar restricoes do navegador.

Exemplo de servidor local:
```bash
python -m http.server 8000
```
Acesse http://localhost:8000

## Credenciais de teste
| Usuario | Senha      |
|--------|------------|
| demo   | Demo@123   |
| admin  | Admin@2026 |
| user   | User@123   |

## Acessibilidade
O prototipo utiliza HTML semantico, estados de foco visiveis e navegacao por teclado, buscando conformidade com WCAG 2.1 AA dentro do escopo da atividade.

