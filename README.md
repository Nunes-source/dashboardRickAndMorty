# Rick and Morty Dashboard

- **Aluno:** Guilherme Fernandes Nunes
- **Matrícula:** 01840418

## Descrição e objetivo

Aplicação frontend (atividade extra – segunda chamada) que consome a **Rick and Morty API** e apresenta, em uma interface responsiva, duas telas:

- **Personagens:** listagem com imagem, nome, status (vivo/morto/desconhecido), espécie, gênero, origem e localização atual; busca por nome e filtros por status, espécie e gênero; paginação.
- **Episódios:** listagem com nome, código (ex.: S01E01), temporada e número do episódio (extraídos do código), data de exibição; busca por nome e por código do episódio; paginação.

Ambas as telas tratam **carregamento**, **ausência de resultados** e **falhas de comunicação** (com botão "Tentar novamente"). A navegação entre as telas fica no cabeçalho. Todos os dados vêm da API em tempo de execução (nenhum dado fixo ou simulado).

## Tecnologias e versões

| Item | Versão |
| --- | --- |
| Linguagem | JavaScript (ES2022, módulos) |
| React / React DOM | 19.1.0 |
| Vite (build/dev server) | 7.1.12 |
| @vitejs/plugin-react | 4.7.0 |
| Node.js (requerido) | 18 ou superior (testado com 22) |
| npm (gerenciador de pacotes) | 9 ou superior (testado com 10) |

Sem backend próprio: o navegador consulta diretamente os endpoints públicos da API.

## Sistemas operacionais compatíveis

Windows 10/11, macOS e Linux (qualquer um que rode Node.js 18+).

## Requisitos de ferramentas e ambiente

- **Git**
- **Node.js 18+** (inclui o **npm**) – https://nodejs.org/
- Navegador moderno (Chrome, Edge, Firefox, Safari)
- **Conexão com a internet** e acesso a `https://rickandmortyapi.com` — obrigatórios, pois a aplicação consulta a API em tempo real. Sem internet, as telas exibirão mensagem de erro.

Confira as versões instaladas:

```bash
git --version
node -v
npm -v
```

## Passo a passo para executar (em qualquer computador)

1. **Obter o código:**

   ```bash
   git clone https://github.com/Nunes-source/dashboardRickAndMorty.git
   cd dashboardRickAndMorty
   ```

2. **Instalar as dependências:**

   ```bash
   npm install
   ```

3. **Iniciar a aplicação:**

   ```bash
   npm run dev
   ```

4. **Acessar** no navegador: **http://localhost:5173**

   (A porta 5173 é fixa; se estiver ocupada, encerre o programa que a usa e rode o comando novamente.)

Para parar a aplicação, pressione `Ctrl + C` no terminal.

### Opcional: versão de produção

```bash
npm run build     # gera a pasta dist/
npm run preview   # serve em http://localhost:4173
```

## Rick and Morty API

- Site e documentação: https://rickandmortyapi.com/ e https://rickandmortyapi.com/documentation
- Endpoint de personagens: https://rickandmortyapi.com/api/character (parâmetros usados: `page`, `name`, `status`, `species`, `gender`)
- Endpoint de episódios: https://rickandmortyapi.com/api/episode (parâmetros usados: `page`, `name`, `episode`)

## Estrutura

```
src/
  components/   CharacterCard, EpisodeCard, Pagination, StatusMessages
  hooks/        usePaginatedResource (loading, erro e cancelamento de requisições)
  pages/        CharactersPage, EpisodesPage
  services/     api.js (chamadas HTTP à API)
  App.jsx       navegação entre as telas
```

## Licença

Distribuído sob a licença MIT – veja o arquivo [LICENSE](LICENSE).
