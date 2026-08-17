import { useState } from 'react';

export default function App() {
    const [texto, setTexto] = useState('');
    const [resultado, setResultado] = useState(null);
    const [carregando, setCarregando] = useState(false);

    const analisarSentimento = async () => {
        if (!texto) return;
        setCarregando(true);
        setResultado(null);

        try {
            const response = await fetch('http://localhost:3001/api/analisar', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ texto })
            });

            if (!response.ok) {
                throw new Error('falha na resposta do servidor');
            }

            const data = await response.json();
            console.log("Dados recebidos no React", data);
            setResultado(data);
        } catch (error) {
            console.error("Erro ao conectar ao servidor:", error);
            alert('Erro ao conectar ao servidor');
        } finally {
            setCarregando(false);
        }
    };

    return (
        <div style={{ 
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            minHeight: '100vh',
            padding: '20px', 
            fontFamily: 'sans-serif', 
            background: '#f9f9f9',
            boxSizing: 'border-box'
        }}>
            <div style={{ 
                width: '100%', 
                maxWidth: '600px', 
                background: '#fff', 
                padding: '40px', 
                borderRadius: '12px', 
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
            }}>
                <h1 style={{ textAlign: 'center', marginTop: 0, color: '#333', lineHeight: '0.9' }}>
                    AI Sentiment Dashboard 
                </h1>

                <textarea
                    value={texto}
                    onChange={(e) => setTexto(e.target.value)}
                    placeholder="Cole aqui o feedback do cliente..."
                    rows={5}
                    style={{ 
                        width: '100%', 
                        padding: '12px', 
                        borderRadius: '8px', 
                        border: '1px solid #ccc',
                        marginBottom: '20px', 
                        resize: 'vertical',
                        fontFamily: 'inherit',
                        boxSizing: 'border-box'
                    }}
                />

                <button
                    onClick={analisarSentimento}
                    disabled={carregando}
                    style={{ 
                        width: '100%',
                        padding: '12px 20px', 
                        cursor: 'pointer', 
                        background: '#0070f3', 
                        color: '#fff', 
                        border: 'none', 
                        borderRadius: '8px',
                        fontWeight: 'bold',
                        fontSize: '16px',
                        transition: 'background 0.2s'
                    }}
                >
                    {carregando ? 'Analisando...' : 'Analisar com AI'}
                </button>

                {resultado && (
                    <div style={{ 
                        marginTop: '30px', 
                        padding: '25px', 
                        border: '1px solid #e1e1e1', 
                        borderRadius: '8px',
                        background: '#fcfcfc'
                    }}>
                        <h3 style={{ marginTop: 0, color: '#0070f3' }}>Resultado da Análise:</h3>
                        
                        <p style={{ marginBottom: '20px' }}>
                            <strong>Sentimento:</strong> {resultado.sentimento}
                        </p>
                        
                        <p style={{ lineHeight: '1.6', margin: 0 }}>
                            <strong>Sugestão de Resposta:</strong> {resultado.resposta_sugerida}
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}