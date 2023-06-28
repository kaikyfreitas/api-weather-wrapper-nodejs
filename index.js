require('dotenv').config();
const express = require('express');
const axios = require('axios');

const app = express();
// Usaremos uma nova porta para evitar conflitos
const PORT = 3002; 

app.use(express.json());

// --- Rota Principal ---
app.get('/', (req, res) => {
    res.send('API Wrapper de Clima. Use a rota /weather/:city para consultar.');
});

// --- Rota de Consulta de Clima ---
app.get('/weather/:city', async (req, res) => {
    const { city } = req.params;
    const apiKey = process.env.OPENWEATHER_API_KEY;

    if (!apiKey) {
        return res.status(500).json({ error: 'Chave da API não configurada no servidor.' });
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=pt_br`;

    try {
        const weatherResponse = await axios.get(url);

        // Extraímos e simplificamos os dados que queremos retornar
        const simplifiedData = {
            cidade: weatherResponse.data.name,
            pais: weatherResponse.data.sys.country,
            temperatura: `${weatherResponse.data.main.temp}°C`,
            sensacao_termica: `${weatherResponse.data.main.feels_like}°C`,
            umidade: `${weatherResponse.data.main.humidity}%`,
            descricao: weatherResponse.data.weather[0].description,
        };

        res.json(simplifiedData);

    } catch (error) {
        // Trata erros comuns, como cidade não encontrada (404)
        if (error.response) {
            if (error.response.status === 404) {
                return res.status(404).json({ error: `Cidade '${city}' não encontrada.` });
            }
            if (error.response.status === 401) {
                return res.status(401).json({ error: `Chave da API inválida. Verifique sua chave ou aguarde a ativação.` });
            }
        }
        // Outros erros
        console.error("Erro ao buscar dados do clima:", error.message);
        res.status(500).json({ error: 'Não foi possível obter os dados do clima.' });
    }
});


app.listen(PORT, () => {
    console.log(`✅ Servidor Wrapper de Clima rodando em http://localhost:${PORT}`);
});