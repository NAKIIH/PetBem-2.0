# PROJECT.md — PetBem

## Arquitetura
React 18 + Vite 5, JavaScript, sem backend. Rotas com `react-router-dom` (HashRouter, funciona em hospedagem estática). Dados: LocalStorage (animais e Diário, versionados e validados) e IndexedDB (fotos). Backup JSON em `storage/backup.js`.

## Rotas
`/` Início · `/meu-pet` Meu Pet · `/diario` Diário · `/tradutor` Tradutor

## Estrutura
```
public/            logomark-marrom.png, logomark-creme.png
src/
  main.jsx         entrada + HashRouter
  App.jsx          layout e rotas
  styles/          tokens.css, global.css
  styles/          tokens.css, global.css, forms.css (campos, avisos, diálogo, variações de botão)
  components/      SiteHeader, MainNav, BottomNav, Logo, ActivePetChip, PageLayout, ConfirmDialog, navItems.jsx, navigation.css
  components/pets/ PetSelector, PetForm, PetFicha, Vacinas, TextoEditavel, PetAvatar
  components/diario/ Calendario, DiarioForm, Etiquetas, RegistroCard
  components/backup/ BackupPanel.jsx (exportar/importar, no Meu Pet)
  components/ErrorBoundary.jsx (tela de erro global)
  components/tradutor/ Ilustracao.jsx (ilustração registrada ou quadro "em preparação")
  components/illustrations/  HeroPets.jsx, ToolIcons.jsx, MeuPetVazio.jsx, DiarioVazio.jsx, TradutorVazio.jsx
  components/illustrations/tradutor/ index.js (registro das ilustrações por postura; vazio)
  content/tradutor/ categorias.js, validar.js, index.js, <espécie>.js (7 arquivos), LEIA-ME.md
  context/         PetsContext.jsx (animais + animal ativo), DiarioContext.jsx (registros), usePetFoto.js
  storage/         petStore.js, diarioStore.js (LocalStorage), fotoStore.js (IndexedDB), backup.js (JSON), ids.js
  data/            especies.js (configuração estrutural), idade.js (idade/peso/data), datas.js (calendário e datas ISO)
  pages/           Inicio, MeuPet, Diario e Tradutor (com .css)
  assets/          logomark.png
```

## Dados (Etapa 3)
- LocalStorage `petbem:dados`: `{ schemaVersion: 1, pets: [...], activePetId }`.
- Animal: `id` (UUID), `nome`, `especie`, `raca`, `nascimento` ou `idadeAnos/idadeMeses` + `idadeInformadaEm`, `peso {valor, unidade}`, `sexo`, `fotoAtualizadaEm`, `vacinas [{id, nome, data, observacao}]`, `caracteristicas`, `sensibilidades`, `observacoes`, `criadoEm`.
- Foto: IndexedDB `petbem-fotos`, Blob JPEG (lado máx. 480px) com chave = ID do animal.
- Ao carregar, cada animal é validado/normalizado. Dado ilegível ou de versão futura vira cópia em `petbem:dados-corrompidos` e o usuário é avisado.

## Dados do Diário (Etapa 4)
- LocalStorage `petbem:diario`: `{ schemaVersion: 1, registros: [...] }`.
- Registro: `id`, `petId`, `data` (AAAA-MM-DD), `comportamentos` (etiquetas livres, até 12 de 30 caracteres), `alimentacao`, `sono`, `atividades`, `estresse`, `observacoes`, `criadoEm`, `atualizadoEm`.
- Um registro por animal por dia; precisa ter ao menos uma categoria preenchida. Datas futuras não são permitidas.
- Ao carregar: registros inválidos, vazios ou repetidos (mesmo animal e dia; fica o mais recente) são descartados. Dado ilegível vira cópia em `petbem:diario-corrompido`.
- Excluir um animal chama `removerRegistrosDoPet`, que apaga os registros e avisa o `DiarioProvider` por evento (`petbem:diario-mudou`).
- Nenhum texto é interpretado: o Diário só guarda e exibe o que o tutor escreveu.

- Idade aproximada avança sozinha com o tempo a partir de `idadeInformadaEm`.

## Escopo
MVP sem login, mapas, IA, notificações ou busca de veterinários. O conteúdo comportamental por espécie é preparado e validado pelo grupo fora do código.

## Executar
`npm install` e `npm run dev`. Build: `npm run build`.

## Tradutor (Etapa 5)
- Conteúdo separado do código em `src/content/tradutor/<espécie>.js`: `{ validado, validadoPor, validadoEm, itens[] }`.
- Item: `id`, `titulo`, `categoria` (relaxamento, medo, estresse, desconforto, interacao-social), `descricao`, `significados[]`, `contexto`, `fonte`, `ilustracao` (opcional).
- `obterConteudo(espécie)` só devolve itens se `validado === true`, com revisor, data e todos os campos obrigatórios. Caso contrário a tela mostra "conteúdo em preparação" e, em `npm run dev`, o console lista o que falta.
- Ilustrações: componentes SVG registrados em `components/illustrations/tradutor/index.js` com o mesmo `id` do item. Sem ilustração, aparece um quadro tracejado.
- Funciona sem cadastro. O animal ativo só sugere a espécie inicial; escolher outra espécie nunca altera o animal ativo. Nada é salvo.
- Guia de preenchimento para o grupo: `src/content/tradutor/LEIA-ME.md`.

## Backup (Etapa 6)
- Arquivo `petbem-backup-AAAA-MM-DD.json`: `{ app: 'petbem', tipo: 'backup', schemaVersion: 1, exportadoEm, pets, activePetId, registros, fotos: { [petId]: 'data:image/jpeg;base64,...' } }`.
- Exportar usa o estado atual da aplicação e inclui as fotos (IndexedDB) em texto. O botão fica desabilitado sem dados. A data do último backup fica em `petbem:ultimo-backup`.
- Importar sempre **substitui tudo**, depois de uma prévia com o resumo (animais, registros, fotos, itens ignorados) e confirmação. A prévia oferece baixar um backup dos dados atuais antes.
- `validarBackup(texto)` nunca lança: reconhece JSON inválido, arquivo que não é do PetBem, versão mais nova, lista de animais ausente e backup vazio, com mensagem clara para cada caso. Animais e registros inválidos, repetidos ou órfãos são ignorados e contados; fotos só são aceitas se forem JPEG/PNG/WebP reais (até ~3 MB). Arquivos acima de 30 MB são recusados.
- `restaurarBackup` grava primeiro animais e Diário (se uma das duas gravações falhar, as duas chaves voltam ao valor anterior e nada muda), depois as fotos (falha numa foto só deixa aquele animal sem foto) e por último apaga fotos de animais que saíram.
- Robustez geral: `ErrorBoundary` (mensagem acolhedora em vez de tela em branco), título da aba por página, `<noscript>` e `navigator.storage.persist()` pedido na inicialização.
