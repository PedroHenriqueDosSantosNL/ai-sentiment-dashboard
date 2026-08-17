import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import { GoogleGenAI } from '@google/genai'; 

const app = express();
app.use(cors());
app.use(express.json());

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

app.post('/api/analisar', async (req, res) => {
    const { texto } = req.body;

    if (!texto) {
        return res.status(400).json({ error: 'O texto é obrigatório.' });
    }

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-3-flash-preview', 
            contents: `Analise o sentimento do seguinte texto.
            Responda estritamente em formato JSON com as chaves "sentimento" (valores: Positivo, Negativo ou Neutro) e "resposta_sugerida" (uma resposta curta e educada para o cliente)
            Texto: "${texto}"`,
            config: { responseMimeType: 'application/json' } 
        });

        const responseText = response.text.trim();
        console.log(" Resposta bruta da IA:", responseText);

        const dadosIa = JSON.parse(responseText);

        res.json({
            sentimento: dadosIa.sentimento || dadosIa.Sentimento || "Não identificado",
            resposta_sugerida: dadosIa.resposta_sugerida || dadosIa.respostaSugerida || "Nenhuma sugestão disponível"
        });

    } catch (error) {
        console.error(" Erro detalhado na requisição da IA:", error);
        res.status(500).json({ error: 'Erro ao processar a IA', detalhes: error.message });
    }
});

app.listen(3001, () => console.log(' Servidor ativo na porta 3001'));
