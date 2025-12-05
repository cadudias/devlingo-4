# DevLingo

DevLingo é uma plataforma de aprendizado de idiomas gamificada, projetada para ajudar desenvolvedores a aprender novas linguagens de programação de uma forma divertida e interativa.

## Funcionalidades

*   **Trilhas de Aprendizado:** Aprenda diferentes linguagens de programação através de trilhas de aprendizado estruturadas.
*   **Lições Interativas:** Lições gamificadas com desafios de múltipla escolha.
*   **Acompanhamento de Progresso:** Acompanhe seu progresso e veja as lições que você já completou.
*   **Autenticação de Usuário:** Crie uma conta e salve seu progresso.

## Tecnologias Utilizadas

*   **React:** Biblioteca para construir a interface de usuário.
*   **Vite:** Ferramenta de build para o desenvolvimento front-end.
*   **TypeScript:** Superset do JavaScript que adiciona tipagem estática.
*   **Tailwind CSS:** Framework de CSS para estilização.
*   **Supabase:** Backend como serviço para autenticação e banco de dados.
*   **React Router:** Para gerenciamento de rotas na aplicação.

## Como Começar

Siga as instruções abaixo para rodar o projeto em sua máquina local.

### Pré-requisitos

*   [Node.js](https://nodejs.org/en/) (versão 20.x ou superior)
*   [npm](https://www.npmjs.com/)

### Instalação

1.  Clone o repositório:
    ```bash
    git clone https://github.com/seu-usuario/devlingo-front-04.git
    ```
2.  Navegue até o diretório do projeto:
    ```bash
    cd devlingo-front-04
    ```
3.  Instale as dependências:
    ```bash
    npm install
    ```
4.  Crie um arquivo `.env` na raiz do projeto e adicione as seguintes variáveis de ambiente (substitua pelos seus próprios valores do Supabase):
    ```
    VITE_SUPABASE_URL=URL_DO_SEU_PROJETO_SUPABASE
    VITE_SUPABASE_ANON_KEY=SUA_CHAVE_ANON_SUPABASE
    ```

### Rodando o Projeto

Para iniciar o servidor de desenvolvimento, rode o seguinte comando:

```bash
npm run dev
```

Abra [http://localhost:5173](http://localhost:5173) (ou a porta que o Vite indicar) no seu navegador para ver a aplicação.

## Scripts Disponíveis

*   `npm run dev`: Inicia o servidor de desenvolvimento.
*   `npm run build`: Compila o projeto para produção.
*   `npm run lint`: Executa o linter para verificar a qualidade do código.
*   `npm run preview`: Inicia um servidor para visualizar o build de produção.

## Estrutura do Projeto

```
/
├── public/
│   └── vite.svg
├── src/
│   ├── assets/
│   ├── components/
│   ├── contexts/
│   ├── hooks/
│   ├── mocks/
│   ├── pages/
│   ├── services/
│   ├── App.tsx
│   └── main.tsx
├── .env
├── .gitignore
├── index.html
├── package.json
├── README.md
└── vite.config.ts
```