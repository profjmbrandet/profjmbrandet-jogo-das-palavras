"use client";

import { useState, useEffect } from "react";

// === SUPER BANCO DE DADOS DO JOGO ===

const dadosFase1 = [
  { id: 1, imagem: "🍎", opcoes: ["BOLA", "MAÇÃ"], correta: "MAÇÃ" },
  { id: 2, imagem: "🚗", opcoes: ["CARRO", "MOTO"], correta: "CARRO" },
  { id: 3, imagem: "🍌", opcoes: ["BANANA", "SAPATO"], correta: "BANANA" },
  { id: 4, imagem: "🐶", opcoes: ["GATO", "CACHORRO"], correta: "CACHORRO" },
  { id: 5, imagem: "☀️", opcoes: ["SOL", "LUA"], correta: "SOL" },
  { id: 6, imagem: "🏠", opcoes: ["ÁRVORE", "CASA"], correta: "CASA" },
  { id: 7, imagem: "🌼", opcoes: ["FLOR", "PEDRA"], correta: "FLOR" },
  { id: 8, imagem: "🍉", opcoes: ["MELANCIA", "LARANJA"], correta: "MELANCIA" },
  { id: 9, imagem: "🦋", opcoes: ["FORMIGA", "BORBOLETA"], correta: "BORBOLETA" },
  { id: 10, imagem: "⚽", opcoes: ["BOLA", "DADO"], correta: "BOLA" },
];

const dadosFase2 = [
  { id: 1, imagem: "🐱", palavra: "GATO", opcoes: ["G", "B"], correta: "G" },
  { id: 2, imagem: "☀️", palavra: "SOL", opcoes: ["M", "S"], correta: "S" },
  { id: 3, imagem: "🦁", palavra: "LEÃO", opcoes: ["L", "P"], correta: "L" },
  { id: 4, imagem: "🐸", palavra: "SAPO", opcoes: ["C", "S"], correta: "S" },
  { id: 5, imagem: "🐟", palavra: "PEIXE", opcoes: ["P", "T"], correta: "P" },
  { id: 6, imagem: "🦓", palavra: "ZEBRA", opcoes: ["V", "Z"], correta: "Z" },
  { id: 7, imagem: "🦉", palavra: "CORUJA", opcoes: ["C", "D"], correta: "C" },
  { id: 8, imagem: "🐢", palavra: "TARTARUGA", opcoes: ["J", "T"], correta: "T" },
  { id: 9, imagem: "🍓", palavra: "MORANGO", opcoes: ["M", "N"], correta: "M" },
  { id: 10, imagem: "🍇", palavra: "UVA", opcoes: ["O", "U"], correta: "U" },
];

const dadosFase3 = [
  { id: 1, imagem: "🐒", partes: "MA - CA - ", opcoes: ["DO", "CO"], correta: "CO" },
  { id: 2, imagem: "🦆", partes: "PA - ", opcoes: ["TO", "LO"], correta: "TO" },
  { id: 3, imagem: "🐷", partes: "POR - ", opcoes: ["BO", "CO"], correta: "CO" },
  { id: 4, imagem: "🐮", partes: "VA - ", opcoes: ["CA", "TA"], correta: "CA" },
  { id: 5, imagem: "🦅", partes: "TU - CA - ", opcoes: ["NO", "RO"], correta: "NO" },
  { id: 6, imagem: "🐍", partes: "CO - ", opcoes: ["PRA", "BRA"], correta: "BRA" },
  { id: 7, imagem: "🐴", partes: "CA - VA - ", opcoes: ["MO", "LO"], correta: "LO" },
  { id: 8, imagem: "🕷️", partes: "A - RA - ", opcoes: ["NHA", "LHA"], correta: "NHA" },
  { id: 9, imagem: "🐊", partes: "JA - CA - ", opcoes: ["RÉ", "LÉ"], correta: "RÉ" },
  { id: 10, imagem: "🐜", partes: "FOR - MI - ", opcoes: ["GA", "DA"], correta: "GA" },
];

const dadosFase4 = [
  { 
    id: 1, 
    imagem: "🐈🥛", 
    fraseCorreta: "O GATO BEBEU LEITE", 
    palavrasEmbaralhadas: ["LEITE", "O", "BEBEU", "GATO"],
    tempoSegundos: 60 
  },
  { 
    id: 2, 
    imagem: "👧⚽", 
    fraseCorreta: "A MENINA JOGA BOLA", 
    palavrasEmbaralhadas: ["BOLA", "JOGA", "A", "MENINA"],
    tempoSegundos: 60 
  },
  { 
    id: 3, 
    imagem: "🐶🥣", 
    fraseCorreta: "O CACHORRO COMEU TUDO", 
    palavrasEmbaralhadas: ["TUDO", "O", "COMEU", "CACHORRO"],
    tempoSegundos: 60 
  },
  { 
    id: 4, 
    imagem: "🐦☁️", 
    fraseCorreta: "O PÁSSARO VOA ALTO", 
    palavrasEmbaralhadas: ["VOA", "O", "ALTO", "PÁSSARO"],
    tempoSegundos: 60 
  },
  { 
    id: 5, 
    imagem: "☀️🌤️", 
    fraseCorreta: "O SOL BRILHA MUITO", 
    palavrasEmbaralhadas: ["BRILHA", "MUITO", "SOL", "O"],
    tempoSegundos: 60 
  }
];

export default function JogoAlfabetizacao() {
  const [faseAtual, setFaseAtual] = useState("inicio");
  const [indicePergunta, setIndicePergunta] = useState(0);
  
  const [fraseMontada, setFraseMontada] = useState<string[]>([]);
  const [tempoRestante, setTempoRestante] = useState(60);

  // O Cronômetro da Fase 4
  useEffect(() => {
    let intervalo: NodeJS.Timeout;
    if (faseAtual === "fase4" && tempoRestante > 0) {
      intervalo = setInterval(() => {
        setTempoRestante((tempoAnterior) => tempoAnterior - 1);
      }, 1000);
    } else if (tempoRestante === 0 && faseAtual === "fase4") {
      alert("O tempo acabou, mas não tem problema! Vamos tentar montar a frase de novo.");
      setFraseMontada([]);
      setTempoRestante(dadosFase4[indicePergunta].tempoSegundos); 
    }
    return () => clearInterval(intervalo);
  }, [faseAtual, tempoRestante, indicePergunta]);

  const tocarAudio = (tipo: string) => {
    console.log(`Tocando áudio: ${tipo}`);
  };

  const avancarPergunta = (dadosDaFase: any[], proximaFase: string) => {
    tocarAudio("acerto");
    if (indicePergunta + 1 < dadosDaFase.length) {
      setIndicePergunta(indicePergunta + 1);
    } else {
      setIndicePergunta(0);
      setFaseAtual(proximaFase);
    }
  };

  const verificarResposta = (escolha: string, correta: string, dadosDaFase: any[], proximaFase: string) => {
    if (escolha === correta) {
      avancarPergunta(dadosDaFase, proximaFase);
    } else {
      tocarAudio("erro");
      alert("Ops! Tente novamente.");
    }
  };

  // --- TELA INICIAL ---
  if (faseAtual === "inicio") {
    return (
      <main className="flex flex-col items-center justify-center min-h-screen bg-blue-900 text-white p-4">
        <h1 className="text-5xl md:text-7xl font-bold mb-10 text-center text-yellow-300">
          JOGO DAS PALAVRAS
        </h1>
        <button
          onClick={() => { setFaseAtual("fase1"); tocarAudio("iniciar"); }}
          className="bg-yellow-400 text-blue-900 text-4xl font-extrabold py-6 px-12 rounded-3xl border-b-8 border-yellow-600 hover:bg-yellow-300 hover:scale-105 transition-all"
        >
          COMEÇAR! 🚀
        </button>
      </main>
    );
  }

  // --- FASE 1: ASSOCIAÇÃO ---
  if (faseAtual === "fase1") {
    const itemAtual = dadosFase1[indicePergunta];
    return (
      <main className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
        <div className="w-full max-w-2xl bg-white p-6 rounded-2xl shadow-lg border-4 border-blue-500 text-center mb-8">
          <h2 className="text-4xl font-bold text-blue-700 mb-2">FASE 1</h2>
          <p className="text-2xl font-semibold text-gray-700">Palavra {indicePergunta + 1} de {dadosFase1.length}</p>
        </div>
        <div className="text-9xl mb-12 bg-white p-8 rounded-full border-8 border-yellow-400 shadow-xl">
          {itemAtual.imagem}
        </div>
        <div className="flex flex-col md:flex-row gap-6">
          {itemAtual.opcoes.map((opcao, index) => (
            <button
              key={index}
              onClick={() => verificarResposta(opcao, itemAtual.correta, dadosFase1, "fase2")}
              className="bg-blue-600 text-white text-5xl font-bold py-6 px-12 rounded-2xl border-b-8 border-blue-800 hover:bg-blue-500 transition-all"
            >
              {opcao}
            </button>
          ))}
        </div>
      </main>
    );
  }

  // --- FASE 2: LETRAS INICIAIS ---
  if (faseAtual === "fase2") {
    const itemAtual = dadosFase2[indicePergunta];
    return (
      <main className="flex flex-col items-center justify-center min-h-screen bg-indigo-100 p-4">
        <div className="w-full max-w-2xl bg-white p-6 rounded-2xl shadow-lg border-4 border-indigo-500 text-center mb-8">
          <h2 className="text-4xl font-bold text-indigo-700 mb-2">FASE 2</h2>
          <p className="text-2xl font-semibold text-gray-700">Com que letra começa: {itemAtual.palavra}?</p>
          <p className="text-xl text-indigo-500">Desafio {indicePergunta + 1} de {dadosFase2.length}</p>
        </div>
        <div className="text-9xl mb-12 bg-white p-8 rounded-full border-8 border-indigo-400 shadow-xl">
          {itemAtual.imagem}
        </div>
        <div className="flex gap-6">
          {itemAtual.opcoes.map((opcao, index) => (
            <button
              key={index}
              onClick={() => verificarResposta(opcao, itemAtual.correta, dadosFase2, "fase3")}
              className="bg-indigo-600 text-white text-7xl font-bold py-6 px-12 rounded-2xl border-b-8 border-indigo-800 hover:bg-indigo-500 transition-all"
            >
              {opcao}
            </button>
          ))}
        </div>
      </main>
    );
  }

  // --- FASE 3: SÍLABAS ---
  if (faseAtual === "fase3") {
    const itemAtual = dadosFase3[indicePergunta];
    return (
      <main className="flex flex-col items-center justify-center min-h-screen bg-teal-100 p-4">
        <div className="w-full max-w-2xl bg-white p-6 rounded-2xl shadow-lg border-4 border-teal-500 text-center mb-8">
          <h2 className="text-4xl font-bold text-teal-700 mb-2">FASE 3</h2>
          <p className="text-2xl font-semibold text-gray-700">Qual sílaba falta?</p>
          <p className="text-xl text-teal-500">Desafio {indicePergunta + 1} de {dadosFase3.length}</p>
        </div>
        <div className="text-9xl mb-6 bg-white p-8 rounded-full border-8 border-teal-400 shadow-xl">
          {itemAtual.imagem}
        </div>
        <div className="text-6xl font-black text-gray-800 mb-12 bg-white py-4 px-8 rounded-xl border-4 border-dashed border-gray-400">
          {itemAtual.partes} <span className="text-teal-600">___</span>
        </div>
        <div className="flex gap-6">
          {itemAtual.opcoes.map((opcao, index) => (
            <button
              key={index}
              onClick={() => verificarResposta(opcao, itemAtual.correta, dadosFase3, "fase4")}
              className="bg-teal-600 text-white text-6xl font-bold py-6 px-10 rounded-2xl border-b-8 border-teal-800 hover:bg-teal-500 transition-all"
            >
              {opcao}
            </button>
          ))}
        </div>
      </main>
    );
  }

  // --- FASE 4: FRASES E TEMPO ---
  if (faseAtual === "fase4") {
    const itemAtual = dadosFase4[indicePergunta];
    
    const verificarFrase = (novaFrase: string[]) => {
      const fraseJunta = novaFrase.join(" ");
      if (fraseJunta === itemAtual.fraseCorreta) {
        // Pausa de 1.5 segundos para o aluno conseguir ler a frase inteira antes de mudar
        setTimeout(() => {
          setFraseMontada([]);
          setTempoRestante(dadosFase4[indicePergunta + 1]?.tempoSegundos || 60);
          avancarPergunta(dadosFase4, "fim");
        }, 1500);
      }
    };

    const adicionarPalavra = (palavra: string) => {
      if (!fraseMontada.includes(palavra)) {
        const novaFrase = [...fraseMontada, palavra];
        setFraseMontada(novaFrase);
        verificarFrase(novaFrase);
      }
    };

    return (
      <main className="flex flex-col items-center justify-center min-h-screen bg-orange-100 p-4">
        <div className="w-full max-w-4xl flex justify-between bg-white p-6 rounded-2xl shadow-lg border-4 border-orange-500 mb-8 items-center">
          <div>
            <h2 className="text-4xl font-bold text-orange-700">FASE 4: Leitura</h2>
            <p className="text-xl font-semibold text-gray-700">Frase {indicePergunta + 1} de {dadosFase4.length}</p>
          </div>
          <div className="text-center">
            <p className="text-lg font-bold text-gray-500">TEMPO</p>
            <p className={`text-6xl font-black ${tempoRestante <= 10 ? "text-red-600 animate-pulse" : "text-orange-600"}`}>
              {tempoRestante}s
            </p>
          </div>
        </div>

        <div className="text-8xl mb-6">{itemAtual.imagem}</div>

        <div className="min-w-[300px] min-h-[100px] text-5xl font-black text-gray-800 mb-12 bg-white py-6 px-10 rounded-xl border-4 border-dashed border-orange-400 flex flex-wrap gap-4 items-center justify-center">
          {fraseMontada.length === 0 ? <span className="text-gray-300">Toque nas palavras...</span> : fraseMontada.join(" ")}
        </div>

        <div className="flex flex-wrap gap-4 justify-center max-w-4xl">
          {itemAtual.palavrasEmbaralhadas.map((palavra, index) => (
            <button
              key={index}
              onClick={() => adicionarPalavra(palavra)}
              disabled={fraseMontada.includes(palavra)}
              className={`text-4xl font-bold py-6 px-10 rounded-xl border-b-8 transition-all ${
                fraseMontada.includes(palavra) 
                  ? "bg-gray-300 text-gray-500 border-gray-400 cursor-not-allowed" 
                  : "bg-orange-500 text-white border-orange-700 hover:bg-orange-400 hover:-translate-y-1"
              }`}
            >
              {palavra}
            </button>
          ))}
        </div>

        <button 
          onClick={() => setFraseMontada([])}
          className="mt-12 bg-gray-300 text-gray-800 text-2xl font-bold py-4 px-10 rounded-xl hover:bg-gray-400 border-b-4 border-gray-500 active:translate-y-1 active:border-b-0"
        >
          🧹 Refazer Frase
        </button>
      </main>
    );
  }

  // --- TELA DE FIM ---
  if (faseAtual === "fim") {
    return (
      <main className="flex flex-col items-center justify-center min-h-screen bg-green-500 text-white p-4 text-center">
        <h1 className="text-6xl md:text-8xl font-black mb-8 animate-bounce">
          PARABÉNS! 🎉
        </h1>
        <p className="text-4xl font-bold mb-10">Você completou todas as atividades!</p>
        <button
          onClick={() => {
            setIndicePergunta(0);
            setFraseMontada([]);
            setTempoRestante(60);
            setFaseAtual("inicio"); 
          }}
          className="bg-white text-green-700 text-4xl font-bold py-6 px-12 rounded-2xl shadow-lg border-b-8 border-gray-300 hover:scale-105 transition-all"
        >
          JOGAR NOVAMENTE 🔄
        </button>
      </main>
    );
  }
}