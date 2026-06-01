import React, { useState, useEffect } from 'react';
import { 
  ArrowLeft, 
  RotateCcw, 
  Trophy, 
  HelpCircle, 
  Star, 
  Sparkles,
  CheckCircle2
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface WordItem {
  word: string;
  fact: string;
  found: boolean;
  color: string;
}

interface CellCoords {
  r: number;
  c: number;
}

interface WordSearchGameProps {
  mode: 'bible' | 'pedagogic' | 'numbers';
  onBack: () => void;
}

type Difficulty = 'easy' | 'medium' | 'hard';

// 1. PALAVRAS DO MODO BÍBLICO
const bibleWordList: Omit<WordItem, 'found'>[] = [
  { word: 'JESUS', color: '#E5B842', fact: 'Jesus é o Filho de Deus! Ele nos ama muito, é o nosso melhor amigo e traz muita luz para o nosso coração.' },
  { word: 'ARCA', color: '#7EA8BE', fact: 'A Arca de Noé salvou todos os animais! Deus colocou um lindo arco-íris no céu como promessa de amor.' },
  { word: 'DAVI', color: '#7F9C67', fact: 'Davi era um pequeno pastor que confiava muito em Deus e venceu o gigante com apenas uma pedrinha!' },
  { word: 'DEUS', color: '#5C8CA6', fact: 'Deus criou todo o céu azul, as estrelas e a linda natureza. Ele nos ama muito e sempre cuida de nós!' },
  { word: 'AMOR', color: '#D78A76', fact: 'O amor é a coisa mais importante! Jesus nos ensinou a amar a Deus e a todos os nossos amiguinhos.' },
  { word: 'JONAS', color: '#7EA8BE', fact: 'Um grande peixe engoliu Jonas! Ele orou bastante e Deus deu uma nova chance para ele obedecer com alegria.' },
  { word: 'FE', color: '#E5B842', fact: 'Ter fé é acreditar no Papai do Céu com todo o nosso coração, sabendo que Ele está sempre nos protegendo!' }
];

// 2. PALAVRAS DO MODO PEDAGÓGICO
const pedagogicWordList: Omit<WordItem, 'found'>[] = [
  { word: 'GATO', color: '#D78A76', fact: 'Os gatinhos usam seus bigodes para medir os espaços e são ótimos saltadores!' },
  { word: 'MACA', color: '#E5B842', fact: 'A maçã é uma fruta deliciosa e super saudável, cheia de vitaminas para brincarmos bastante!' },
  { word: 'SOL', color: '#E5B842', fact: 'O Sol é uma estrela gigante! Ele aquece a nossa Terra e dá a luz que as plantinhas precisam para crescer.' },
  { word: 'FLOR', color: '#D78A76', fact: 'As flores usam suas cores lindas e perfume docinho para atrair abelhas que produzem o mel!' },
  { word: 'PEIXE', color: '#5C8CA6', fact: 'Os peixinhos respiram embaixo d\'água e dormem de olhos abertos porque não têm pálpebras!' },
  { word: 'VIDA', color: '#7F9C67', fact: 'A vida é linda! Respirar o ar puro, beber água limpa e correr nos campos nos deixa muito fortes!' },
  { word: 'AMIGO', color: '#7EA8BE', fact: 'Ter amigos nos deixa muito felizes! Brincar, compartilhar brinquedos e abraçar os amigos é muito bom.' }
];

// 3. PALAVRAS DE CONHECER NÚMEROS (Por extenso!)
const numberWordList: Omit<WordItem, 'found'>[] = [
  { word: 'UM', color: '#5C8CA6', fact: 'O número 1 representa uma unidade! Existe apenas uma Lua brilhando no nosso céu à noite! ⭐' },
  { word: 'DOIS', color: '#7F9C67', fact: 'Nós temos 2 olhos para ver as cores, 2 ouvidos para ouvir historinhas e 2 mãos para abraçar! ⭐⭐' },
  { word: 'TRES', color: '#D78A76', fact: 'O número 3 forma um triângulo! E existem 3 cores primárias que fazem todas as outras! ⭐⭐⭐' },
  { word: 'QUATRO', color: '#7EA8BE', fact: 'O ano tem exatamente 4 estações: Primavera (flores), Verão (sol), Outono (frutos) e Inverno (frio)! ⭐⭐⭐⭐' },
  { word: 'CINCO', color: '#E5B842', fact: 'Nós temos 5 dedinhos em cada mão e 5 dedinhos em cada pé! Vamos contar juntos? ⭐⭐⭐⭐⭐' },
  { word: 'SEIS', color: '#7F9C67', fact: 'As abelhas constroem favos de mel hexagonais perfeitos com exatamente 6 lados! ⭐⭐⭐⭐⭐⭐' }
];

export interface FoundCellInfo {
  coords: string;
  color: string;
  word: string;
}

export const WordSearchGame: React.FC<WordSearchGameProps> = ({ mode, onBack }) => {
  const [difficulty, setDifficulty] = useState<Difficulty>('easy');
  const [words, setWords] = useState<WordItem[]>([]);
  const [grid, setGrid] = useState<string[][]>([]);
  
  // Controle de arrasto por clique/toque
  const [isDragging, setIsDragging] = useState(false);
  // Coordenadas da primeira letra selecionada
  const [selectedStart, setSelectedStart] = useState<CellCoords | null>(null);
  // Lista de todas as coordenadas selecionadas na rota atual
  const [currentSelection, setCurrentSelection] = useState<CellCoords[]>([]);
  
  // Mapeia todas as coordenadas de letras que já fazem parte de palavras encontradas com sua respectiva cor
  const [foundCells, setFoundCells] = useState<FoundCellInfo[]>([]);
  const [lastMatchedFact, setLastMatchedFact] = useState<string | null>(null);
  const [lastMatchedWord, setLastMatchedWord] = useState<string | null>(null);
  
  const [moves, setMoves] = useState(0);
  const [isWon, setIsWon] = useState(false);
  const [bestScore, setBestScore] = useState<number | null>(null);

  // Inicializa o jogo ao entrar ou mudar o modo/dificuldade
  useEffect(() => {
    initializeGame();
  }, [mode, difficulty]);

  // Carrega recorde do localStorage
  useEffect(() => {
    const savedScore = localStorage.getItem(`bibliaPlay_wordsearch_best_${mode}_${difficulty}`);
    setBestScore(savedScore ? parseInt(savedScore, 10) : null);
  }, [mode, difficulty]);

  // Tamanho do grid conforme a dificuldade
  const getGridSize = (): number => {
    if (difficulty === 'medium') return 8; // 8x8
    if (difficulty === 'hard') return 10;  // 10x10
    return 6;                              // 6x6
  };

  // Inicializa a partida
  const initializeGame = () => {
    const size = getGridSize();
    
    // Seleciona a lista de palavras conforme o modo
    let baseList = bibleWordList;
    if (mode === 'pedagogic') baseList = pedagogicWordList;
    if (mode === 'numbers') baseList = numberWordList;

    // Embaralha e seleciona a quantidade de palavras ideal para o grid
    const numWords = size === 6 ? 4 : size === 8 ? 5 : 6;
    const shuffledList = [...baseList]
      .sort(() => Math.random() - 0.5)
      .slice(0, numWords)
      .map(item => ({ ...item, found: false }));

    // Cria um grid vazio
    let tempGrid: string[][] = Array.from({ length: size }, () => Array(size).fill(''));

    // Tenta alocar cada palavra no grid
    const placedWords: WordItem[] = [];

    shuffledList.forEach((item) => {
      let placed = false;
      let attempts = 0;
      const wordLen = item.word.length;

      while (!placed && attempts < 100) {
        attempts++;
        const isHorizontal = Math.random() > 0.5;
        let r = Math.floor(Math.random() * size);
        let c = Math.floor(Math.random() * size);
        
        // No modo difícil, podemos colocar diagonais descendentes
        const isDiagonal = difficulty === 'hard' && Math.random() > 0.7;

        if (isHorizontal) {
          // Garante que cabe na horizontal
          if (c + wordLen <= size) {
            let fits = true;
            for (let i = 0; i < wordLen; i++) {
              const cellVal = tempGrid[r][c + i];
              if (cellVal !== '' && cellVal !== item.word[i]) {
                fits = false;
                break;
              }
            }
            if (fits) {
              for (let i = 0; i < wordLen; i++) {
                tempGrid[r][c + i] = item.word[i];
              }
              placed = true;
            }
          }
        } else if (isDiagonal) {
          // Garante que cabe na diagonal descendente
          if (r + wordLen <= size && c + wordLen <= size) {
            let fits = true;
            for (let i = 0; i < wordLen; i++) {
              const cellVal = tempGrid[r + i][c + i];
              if (cellVal !== '' && cellVal !== item.word[i]) {
                fits = false;
                break;
              }
            }
            if (fits) {
              for (let i = 0; i < wordLen; i++) {
                tempGrid[r + i][c + i] = item.word[i];
              }
              placed = true;
            }
          }
        } else {
          // Garante que cabe na vertical
          if (r + wordLen <= size) {
            let fits = true;
            for (let i = 0; i < wordLen; i++) {
              const cellVal = tempGrid[r + i][c];
              if (cellVal !== '' && cellVal !== item.word[i]) {
                fits = false;
                break;
              }
            }
            if (fits) {
              for (let i = 0; i < wordLen; i++) {
                tempGrid[r + i][c] = item.word[i];
              }
              placed = true;
            }
          }
        }
      }

      if (placed) {
        placedWords.push(item);
      }
    });

    // Preenche as células vazias com letras aleatórias
    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (tempGrid[r][c] === '') {
          tempGrid[r][c] = alphabet[Math.floor(Math.random() * alphabet.length)];
        }
      }
    }

    setGrid(tempGrid);
    setWords(placedWords);
    
    setSelectedStart(null);
    setCurrentSelection([]);
    setFoundCells([]);
    setLastMatchedFact(null);
    setLastMatchedWord(null);
    setMoves(0);
    setIsWon(false);
  };

  // Inicia a seleção ao clicar/tocar
  const startSelection = (r: number, c: number) => {
    if (isWon) return;
    setIsDragging(true);
    setSelectedStart({ r, c });
    setCurrentSelection([{ r, c }]);
  };

  // Atualiza o caminho da seleção à medida que arrasta
  const updateSelection = (currentR: number, currentC: number) => {
    if (isWon || !isDragging || selectedStart === null) return;

    // Evita recalcular de forma redundante se for a mesma célula que a última do traçado
    if (currentSelection.length > 0) {
      const lastSelected = currentSelection[currentSelection.length - 1];
      if (lastSelected.r === currentR && lastSelected.c === currentC) {
        return;
      }
    }

    const rDiff = currentR - selectedStart.r;
    const cDiff = currentC - selectedStart.c;
    const absR = Math.abs(rDiff);
    const absC = Math.abs(cDiff);

    const isHorizontal = rDiff === 0 && cDiff !== 0;
    const isVertical = cDiff === 0 && rDiff !== 0;
    const isDiagonal = absR === absC && rDiff !== 0;

    let pathAllowed = isHorizontal || isVertical;
    if (difficulty === 'hard') {
      pathAllowed = pathAllowed || isDiagonal;
    }

    if (pathAllowed) {
      const path: CellCoords[] = [];
      const steps = Math.max(absR, absC);
      const stepR = rDiff === 0 ? 0 : rDiff / steps;
      const stepC = cDiff === 0 ? 0 : cDiff / steps;

      for (let i = 0; i <= steps; i++) {
        path.push({
          r: selectedStart.r + Math.round(stepR * i),
          c: selectedStart.c + Math.round(stepC * i)
        });
      }
      setCurrentSelection(path);
    } else {
      // Se não for uma linha reta permitida, mantém apenas a célula inicial
      setCurrentSelection([selectedStart]);
    }
  };

  // Valida a palavra selecionada ao soltar o mouse/dedo
  const finalizeSelection = () => {
    if (selectedStart === null) {
      setIsDragging(false);
      return;
    }

    let wordStr = '';
    currentSelection.forEach((cell) => {
      wordStr += grid[cell.r][cell.c];
    });

    const wordMatchIdx = words.findIndex((item) => item.word === wordStr && !item.found);

    if (wordMatchIdx !== -1) {
      // Encontrou uma palavra correta!
      const updatedWords = [...words];
      updatedWords[wordMatchIdx].found = true;
      setWords(updatedWords);

      // Associa cada coordenada da palavra encontrada à sua cor de design e nome
      const newFoundCells = currentSelection.map((cell) => ({
        coords: `${cell.r}-${cell.c}`,
        color: words[wordMatchIdx].color,
        word: words[wordMatchIdx].word
      }));
      setFoundCells((prev) => [...prev, ...newFoundCells]);

      setLastMatchedFact(updatedWords[wordMatchIdx].fact);
      setLastMatchedWord(updatedWords[wordMatchIdx].word);

      // Pequenos confetes de sucesso
      confetti({
        particleCount: 20,
        spread: 40,
        origin: { y: 0.8 }
      });

      // Checa vitória
      const allFound = updatedWords.every((w) => w.found);
      if (allFound) {
        handleVictory();
      }
    }

    // Incrementa movimentos em toda tentativa
    setMoves((prev) => prev + 1);

    // Reseta estados de seleção
    setIsDragging(false);
    setSelectedStart(null);
    setCurrentSelection([]);
  };

  // Move por toque no mobile (varredura pelo elemento sob o toque)
  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging || selectedStart === null) return;

    const touch = e.touches[0];
    const element = document.elementFromPoint(touch.clientX, touch.clientY);
    if (!element) return;

    // Sobe para a célula principal se retornar um elemento de texto
    const cellElement = element.closest('.wordsearch-cell');
    if (!cellElement) return;

    const rAttr = cellElement.getAttribute('data-row');
    const cAttr = cellElement.getAttribute('data-col');

    if (rAttr !== null && cAttr !== null) {
      const r = parseInt(rAttr, 10);
      const c = parseInt(cAttr, 10);
      updateSelection(r, c);
    }
  };

  // Ouvintes globais para garantir que a seleção se dissipe ao soltar fora do grid
  useEffect(() => {
    const handleGlobalMouseUp = () => {
      if (isDragging) {
        finalizeSelection();
      }
    };

    const handleGlobalTouchEnd = () => {
      if (isDragging) {
        finalizeSelection();
      }
    };

    window.addEventListener('mouseup', handleGlobalMouseUp);
    window.addEventListener('touchend', handleGlobalTouchEnd);

    return () => {
      window.removeEventListener('mouseup', handleGlobalMouseUp);
      window.removeEventListener('touchend', handleGlobalTouchEnd);
    };
  }, [isDragging, selectedStart, currentSelection, grid, words]);

  // Lida com a vitória do caça-palavras
  const handleVictory = () => {
    setIsWon(true);

    const savedScore = localStorage.getItem(`bibliaPlay_wordsearch_best_${mode}_${difficulty}`);
    const bestValue = savedScore ? parseInt(savedScore, 10) : Infinity;

    if (moves + 1 < bestValue) {
      localStorage.setItem(`bibliaPlay_wordsearch_best_${mode}_${difficulty}`, (moves + 1).toString());
      setBestScore(moves + 1);
    }

    // Adiciona pontos gerais no localStorage
    const savedPoints = localStorage.getItem('bibliaPlay_total_points');
    const curPoints = savedPoints ? parseInt(savedPoints, 10) : 0;
    const pointsAwarded = difficulty === 'easy' ? 40 : difficulty === 'medium' ? 80 : 120;
    localStorage.setItem('bibliaPlay_total_points', (curPoints + pointsAwarded).toString());

    // Dispara fogos de confete triunfantes!
    triggerConfetti();
  };

  const triggerConfetti = () => {
    const duration = 2.5 * 1000;
    const end = Date.now() + duration;

    const interval: any = setInterval(() => {
      if (Date.now() > end) {
        return clearInterval(interval);
      }

      confetti({
        startVelocity: 30,
        spread: 360,
        ticks: 60,
        origin: { x: Math.random(), y: Math.random() - 0.2 }
      });
    }, 200);
  };

  // Conquista de estrelas
  const getVictoryStars = () => {
    const size = getGridSize();
    const numWords = size === 6 ? 4 : size === 8 ? 5 : 6;
    
    if (moves <= numWords + 1) return 3;
    if (moves <= numWords + 4) return 2;
    return 1;
  };

  const size = getGridSize();

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
      
      {/* Cabeçalho */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
        <button 
          onClick={onBack}
          style={{ 
            background: 'none', 
            border: 'none', 
            display: 'flex', 
            alignItems: 'center', 
            gap: '4px', 
            fontWeight: 700, 
            color: 'var(--color-text-dark)', 
            cursor: 'pointer',
            padding: '4px 8px',
            borderRadius: '10px'
          }}
        >
          <ArrowLeft size={20} />
          <span>Voltar</span>
        </button>
        <span style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--color-gold-dark)', display: 'flex', alignItems: 'center', gap: '6px' }}>
          <Sparkles size={18} style={{ color: 'var(--color-gold)' }} fill="var(--color-gold)" />
          Caça-Palavras {mode === 'bible' ? 'Bíblico' : mode === 'pedagogic' ? 'Pedagógico' : 'de Números'}
        </span>
      </div>

      {/* Seleção de Dificuldade */}
      <div className="difficulty-container" style={{ marginBottom: '12px' }}>
        <button 
          className={`difficulty-btn ${difficulty === 'easy' ? 'active' : ''}`}
          onClick={() => setDifficulty('easy')}
          style={{ padding: '8px 4px', fontSize: '0.8rem' }}
        >
          Fácil (Alfabetização)
        </button>
        <button 
          className={`difficulty-btn ${difficulty === 'medium' ? 'active' : ''}`}
          onClick={() => setDifficulty('medium')}
          style={{ padding: '8px 4px', fontSize: '0.8rem' }}
        >
          Médio
        </button>
        <button 
          className={`difficulty-btn ${difficulty === 'hard' ? 'active' : ''}`}
          onClick={() => setDifficulty('hard')}
          style={{ padding: '8px 4px', fontSize: '0.8rem' }}
        >
          Difícil
        </button>
      </div>

      {/* Painel de Pontos */}
      <div className="score-panel" style={{ marginBottom: '12px', padding: '10px 14px' }}>
        <div className="score-item">
          <HelpCircle size={18} />
          <span>Tentativas:</span>
          <span className="score-value">{moves}</span>
        </div>
        <div className="score-item">
          <Trophy size={18} style={{ color: 'var(--color-gold)' }} />
          <span>Recorde:</span>
          <span className="score-value">{bestScore !== null ? bestScore : '--'}</span>
        </div>
      </div>

      {/* Lista de Palavras Guia */}
      <div style={{ backgroundColor: 'white', border: '3px solid var(--color-sand)', borderRadius: '20px', padding: '10px 14px', marginBottom: '12px', boxShadow: 'var(--shadow-sm)' }}>
        <h4 style={{ margin: '0 0 6px 0', fontSize: '0.78rem', fontWeight: 700, color: 'var(--color-text-light)', textTransform: 'uppercase', textAlign: 'center' }}>
          Encontre estas palavras:
        </h4>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '8px' }}>
          {words.map((item, idx) => (
            <span 
              key={idx}
              style={{
                fontSize: '0.85rem',
                fontWeight: 700,
                color: item.found ? 'var(--color-text-light)' : item.color,
                backgroundColor: item.found ? 'var(--color-sand)' : `${item.color}15`,
                padding: '4px 10px',
                borderRadius: '12px',
                border: `2px solid ${item.found ? 'var(--color-sand-dark)' : item.color}`,
                textDecoration: item.found ? 'line-through' : 'none',
                opacity: item.found ? 0.65 : 1,
                transition: 'all 0.3s ease'
              }}
            >
              {item.word}
            </span>
          ))}
        </div>
      </div>

      {/* Dica lúdica para arrastar */}
      <p style={{ margin: '0 0 10px 0', fontSize: '0.75rem', fontWeight: 700, color: 'var(--color-text-light)', textAlign: 'center' }}>
        💡 **Toque ou clique** na primeira letra e **arraste** até a última!
      </p>

      {/* Quadro de Letras (Grid) */}
      <div 
        className="wordsearch-grid"
        style={{
          gridTemplateColumns: `repeat(${size}, 1fr)`,
          margin: '0 auto 16px auto',
          width: '100%',
          maxWidth: size === 6 ? '290px' : size === 8 ? '340px' : '370px',
          boxSizing: 'border-box'
        }}
      >
        {grid.map((row, r) => 
          row.map((letter, c) => {
            const isSelected = currentSelection.some(cell => cell.r === r && cell.c === c);
            const isFirst = selectedStart !== null && selectedStart.r === r && selectedStart.c === c;
            
            // Busca se a coordenada atual faz parte de alguma palavra encontrada
            const foundCell = foundCells.find(cell => cell.coords === `${r}-${c}`);
            const isFound = foundCell !== undefined;

            return (
              <div
                key={`${r}-${c}`}
                className={`wordsearch-cell ${isSelected ? 'selected' : ''} ${isFirst ? 'first' : ''} ${isFound ? 'found' : ''}`}
                onMouseDown={() => startSelection(r, c)}
                onMouseEnter={() => updateSelection(r, c)}
                onTouchStart={(e) => {
                  e.preventDefault();
                  startSelection(r, c);
                }}
                onTouchMove={handleTouchMove}
                data-row={r}
                data-col={c}
                style={{
                  aspectRatio: '1 / 1',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: size === 6 ? '1.3rem' : size === 8 ? '1.1rem' : '0.95rem',
                  fontWeight: isFound || isSelected ? 900 : 800,
                  cursor: 'pointer',
                  borderRadius: '50%',
                  border: '2.5px solid white',
                  backgroundColor: isFound 
                    ? foundCell.color 
                    : isSelected 
                      ? 'var(--color-gold)' 
                      : 'white',
                  color: isFound || isSelected
                    ? 'white' 
                    : 'var(--color-text-dark)',
                  boxShadow: isFound
                    ? `0 4px 0 ${foundCell.color}80, inset 0 -4px 0 rgba(0, 0, 0, 0.15)`
                    : isSelected
                      ? '0 4px 0 var(--color-gold-dark), inset 0 -4px 0 rgba(0, 0, 0, 0.15)'
                      : 'var(--shadow-sm)',
                  transition: 'all 0.15s ease',
                  outline: isFirst ? '3px solid var(--color-text-dark)' : 'none'
                }}
              >
                {letter}
              </div>
            );
          })
        )}
      </div>

      {/* Balão Educativo de Curiosidade */}
      {lastMatchedFact && (
        <div className="educational-bubble" style={{ marginTop: '0', marginBottom: '16px' }}>
          <div className="educational-bubble-icon" style={{ backgroundColor: 'var(--color-gold)', color: 'var(--color-text-dark)' }}>
            <Sparkles size={16} />
          </div>
          <div>
            <h4 style={{ margin: '0 0 2px 0', fontSize: '0.85rem', fontWeight: 700, color: 'var(--color-text-dark)' }}>
              Encontrou: **{lastMatchedWord}**! 🎉
            </h4>
            <p className="educational-bubble-text">{lastMatchedFact}</p>
          </div>
        </div>
      )}

      {/* Botão Reiniciar */}
      <div style={{ display: 'flex', justifyContent: 'center', marginTop: 'auto', padding: '10px 0' }}>
        <button 
          className="btn btn-outline"
          onClick={initializeGame}
          style={{ width: '100%', maxWidth: '280px' }}
        >
          <RotateCcw size={18} />
          Novas Palavras / Reiniciar
        </button>
      </div>

      {/* Modal de Vitória */}
      {isWon && (
        <div className="modal-overlay">
          <div className="victory-modal">
            <h3 className="victory-title" style={{ color: 'var(--color-gold-dark)' }}>
              <Sparkles size={24} style={{ color: 'var(--color-gold)' }} fill="var(--color-gold)" />
              Arrasou! Venceu!
              <Sparkles size={24} style={{ color: 'var(--color-gold)' }} fill="var(--color-gold)" />
            </h3>
            
            {/* Estrelas */}
            <div className="victory-stars">
              {[1, 2, 3].map((starNum) => {
                const isLit = starNum <= getVictoryStars();
                return (
                  <Star 
                    key={starNum} 
                    className={`star-icon ${isLit ? '' : 'empty'}`}
                  />
                );
              })}
            </div>

            <div className="victory-stats">
              <div className="victory-stat-row">
                <span>Estilo:</span>
                <span className="victory-stat-val">
                  {mode === 'bible' ? 'Bíblico' : mode === 'pedagogic' ? 'Pedagógico' : 'Números'}
                </span>
              </div>
              <div className="victory-stat-row">
                <span>Dificuldade:</span>
                <span className="victory-stat-val" style={{ textTransform: 'capitalize' }}>
                  {difficulty === 'easy' ? 'Fácil' : difficulty === 'medium' ? 'Médio' : 'Difícil'}
                </span>
              </div>
              <div className="victory-stat-row">
                <span>Total de Cliques:</span>
                <span className="victory-stat-val">{moves}</span>
              </div>
              <div className="victory-stat-row">
                <span>Melhor Recorde:</span>
                <span className="victory-stat-val">{bestScore}</span>
              </div>
            </div>

            <p className="victory-message">
              {mode === 'bible' && 'Parabéns! Você encontrou todas as palavras da Bíblia e aprendeu lições de fé maravilhosas!'}
              {mode === 'pedagogic' && 'Excelente! Você encontrou todas as palavras e descobriu curiosidades fantásticas sobre a natureza!'}
              {mode === 'numbers' && 'Parabéns! Você encontrou todos os números por extenso e deu um show de contagem!'}
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <button 
                className="btn btn-olive" 
                onClick={initializeGame}
                style={{ width: '100%' }}
              >
                <CheckCircle2 size={18} />
                Jogar Novamente
              </button>
              <button 
                className="btn btn-outline" 
                onClick={onBack}
                style={{ width: '100%' }}
              >
                Menu Inicial
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
