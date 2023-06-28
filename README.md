# API Wrapper de Clima com Node.js

![Node.js](https://img.shields.io/badge/Node.js-18.x-green?logo=nodedotjs)
![Express.js](https://img.shields.io/badge/Express.js-4.18-lightgrey?logo=express)
![License](https://img.shields.io/badge/license-MIT-blue.svg)

Um microserviço do tipo "API Wrapper" construído com Node.js e Express. Esta API atua como uma intermediária para a [OpenWeatherMap API](https://openweathermap.org/api), recebendo o nome de uma cidade, buscando os dados meteorológicos completos e retornando uma versão simplificada e em português para o cliente.

Este padrão é útil para proteger chaves de API e para formatar respostas de serviços de terceiros.

## ✨ Features

-   **Proteção da Chave de API:** A chave da OpenWeatherMap fica segura no backend e nunca é exposta ao cliente.
-   **Simplificação de Dados:** Transforma a resposta complexa da OpenWeatherMap em um objeto JSON simples e legível.
-   **Parâmetros Otimizados:** Busca os dados já em unidades métricas (Celsius) e em português.
-   **Tratamento de Erros:** Fornece feedback claro para cidades não encontradas ou chaves de API inválidas.

## 📦 Instalação e Configuração

1.  **Obtenha uma Chave de API:**
    -   Crie uma conta gratuita no [OpenWeatherMap](https://openweathermap.org/api).
    -   Vá para a seção "API keys" no seu painel e copie sua chave.
    -   **Atenção:** A chave pode levar de alguns minutos a uma hora para ser ativada.

2.  **Clone o repositório e instale as dependências:**
    ```bash
    git clone <URL_DO_SEU_REPOSITORIO>
    cd api-weather-wrapper-nodejs
    npm install
    ```

3.  **Configure sua chave de API:**
    -   Crie um arquivo `.env` na raiz do projeto.
    -   Adicione sua chave: `OPENWEATHER_API_KEY=sua_chave_de_api_aqui`

## ▶️ Como Executar

```bash
npm run dev