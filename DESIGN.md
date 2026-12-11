# DESIGN.md — PetBem

## Marca
- Nome: **PetBem**. Logo mark enviada pelo grupo (cão sentado com coração), extraída da imagem com fundo transparente, sem redesenho.
- Arquivos: `public/logomark-marrom.png` (favicon, fundos claros), `public/logomark-creme.png` (fundos escuros), `src/assets/logomark.png` (usada no cabeçalho).
- Referência visual principal: prancha de mockups aprovada (4 páginas desktop + 4 mobile).

## Tokens (`src/styles/tokens.css`)
| Cor | Código | Uso |
|---|---|---|
| Creme | `#FAF0E6` | Fundo |
| Bege | `#F4DFCB` | Superfícies |
| Caramelo | `#C87940` | Detalhes, indicador de página ativa |
| Marrom | `#56392C` | Texto e contornos |
| Verde-sálvia | `#A9B989` | Apoio e natureza |
| Amarelo pastel | `#F1CC7D` | Destaques secundários |

Derivados para contraste: `--cor-perigo #9B2F2F` (exclusão e erros), `--cor-perigo-fundo`, `--cor-ok-fundo`, `--caramelo-escuro #8F4F1F` (botões e texto de ação), `--marrom-suave`, `--verde-escuro`, `--branco-quente`.
O caramelo puro tem contraste baixo com texto, então não é usado como cor de texto ou fundo de botão.

## Tipografia
Títulos: Fredoka. Texto: Nunito (Google Fonts, com fontes de reserva do sistema). Fonte manuscrita: ainda não usada.

## Componentes compartilhados
`SiteHeader` (logo, navegação, animal ativo), cartão de ferramenta (`.card-ferramenta`, só na Início), `MainNav` (desktop), `BottomNav` (celular, até 47,99em), `PageLayout`, `Logo`, `ActivePetChip`, `ConfirmDialog` (`<dialog>` nativo), `PetAvatar`, `Calendario`, `RegistroCard`, `BackupPanel` (cartão `.backup`), `ErrorBoundary` (`.erro-global`), `Etiquetas` (chips `.chips`, removíveis no formulário). Tradutor: seletor de espécie em botões de rádio estilizados (`.especie`), filtros (`.filtro`), cartão de postura (`.postura`, 2 colunas no celular e 3 no desktop largo) e painel `.detalhe` (fixo ao lado no desktop, abaixo no celular). Estados vazios compartilhados em `forms.css` (`.vazio`).
Botões: `.botao`, `--secundario`, `--pequeno`, `--perigo`, `--perigo-contorno`. Formulários (`styles/forms.css`): `.campo`, `.campo__rotulo/__dica/__erro/__controle`, `.campo-grupo` (fieldset), `.aviso`, `.nota`. Abas acessíveis em `PetFicha` (celular: grade 2×2).

## Acessibilidade
Link "Pular para o conteúdo", foco visível (3px), alvos de toque ≥ 44px, `prefers-reduced-motion` respeitado.

## Ilustrações
SVG inline em `src/components/illustrations/`: `HeroPets` (cão, gato, passarinho e folhagem) e `ToolIcons` (Meu Pet, Diário, Tradutor) `TradutorVazio` (lupa sobre pata), `DiarioVazio` (caderno aberto com lápis) e `MeuPetVazio` (moldura de foto com pata e folhas). A pata é o marcador de animal sem foto; não substitui a logo mark. Traço marrom arredondado, preenchimentos da paleta, sem emojis. Estilo a manter nas próximas páginas.

## Pendente
Ilustrações das posturas de cada espécie (só depois da lista validada; hoje aparece o quadro tracejado "em preparação"). O mockup do Diário mostra um gato com caderno no topo da página; não foi reproduzido (só o estado vazio ilustrado).
