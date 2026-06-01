import React, { useState, useEffect, useRef } from 'react';
import { 
  RotateCcw, 
  Trophy, 
  HelpCircle, 
  Star, 
  Sparkles, 
  ArrowLeft,
  CheckCircle2,
  BookOpen
} from 'lucide-react';
import { bibleCardsData, pedagogicCardsData, numberCardsData, iconMap } from '../../data/memoryCards';
import confetti from 'canvas-confetti';

interface CardItem {
  uniqueId: number;
  id: string;
  name: string;
  iconName: string;
  imagePath?: string; // Opcional, para carregar ilustração infantil
  color: string;
  fact: string;
  isFlipped: boolean;
  isMatched: boolean;
}

interface MemoryGameProps {
  mode: 'bible' | 'pedagogic' | 'numbers';
  onBackToHome: () => void;
}

type Difficulty = 'easy' | 'medium' | 'hard';

export const MemoryGame: React.FC<MemoryGameProps> = ({ mode, onBackToHome }) => {
  const [difficulty, setDifficulty] = useState<Difficulty>('easy');
  const [cards, setCards] = useState<CardItem[]>([]);
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [isWon, setIsWon] = useState(false);
  const [bestScore, setBestScore] = useState<number | null>(null);
  const [lastMatchedFact, setLastMatchedFact] = useState<string | null>(null);
  const [lastMatchedName, setLastMatchedName] = useState<string | null>(null);
  
  const isBusy = useRef(false);

  // Carrega o melhor score para a dificuldade e modo atual do localStorage
  useEffect(() => {
    const savedScore = localStorage.getItem(`bibliaPlay_memory_best_${mode}_${difficulty}`);
    if (savedScore) {
      setBestScore(parseInt(savedScore, 10));
    } else {
      setBestScore(null);
    }
    initializeGame(difficulty);
  }, [difficulty, mode]);

  // Inicializa/Reseta o jogo
  const initializeGame = (currentDifficulty: Difficulty) => {
    let numPairs = 4; // easy
    if (currentDifficulty === 'medium') numPairs = 6;
    if (currentDifficulty === 'hard') numPairs = 8;

    // Seleciona a base de dados de acordo com o modo de jogo
    let selectedDataSet = [...bibleCardsData];
    if (mode === 'pedagogic') {
      selectedDataSet = [...pedagogicCardsData];
    } else if (mode === 'numbers') {
      selectedDataSet = [...numberCardsData];
    }

    // Se for modo bíblico ou pedagógico, embaralhamos os pares totais primeiro antes de tirar o slice,
    // o que garante que novos pares sejam sorteados aleatoriamente em cada partida (Fator Replay!)
    if (mode !== 'numbers') {
      selectedDataSet.sort(() => Math.random() - 0.5);
    }

    // Seleciona apenas o número necessário de pares
    const selectedData = selectedDataSet.slice(0, numPairs);

    // Duplica os itens para fazer os pares
    const duplicatedData = [...selectedData, ...selectedData];

    // Embaralha usando o algoritmo de Fisher-Yates
    const shuffledCards: CardItem[] = duplicatedData
      .map((item, index) => ({
        ...item,
        uniqueId: index,
        isFlipped: false,
        isMatched: false
      }))
      .sort(() => Math.random() - 0.5);

    setCards(shuffledCards);
    setFlippedIndices([]);
    setMoves(0);
    setIsWon(false);
    setLastMatchedFact(null);
    setLastMatchedName(null);
    isBusy.current = false;
  };

  // Trata o clique na carta
  const handleCardClick = (index: number) => {
    // Se a carta já estiver virada, combinada ou se a lógica estiver ocupada, ignora
    if (
      isBusy.current || 
      cards[index].isFlipped || 
      cards[index].isMatched || 
      flippedIndices.includes(index)
    ) {
      return;
    }

    // Vira a carta
    const updatedCards = [...cards];
    updatedCards[index].isFlipped = true;
    setCards(updatedCards);

    const newFlipped = [...flippedIndices, index];
    setFlippedIndices(newFlipped);

    // Se virou duas cartas, verifica a combinação
    if (newFlipped.length === 2) {
      setMoves(prev => prev + 1);
      checkMatch(newFlipped);
    }
  };

  // Verifica se as duas cartas viradas são iguais
  const checkMatch = (indices: number[]) => {
    isBusy.current = true;
    const [firstIdx, secondIdx] = indices;
    const card1 = cards[firstIdx];
    const card2 = cards[secondIdx];

    if (card1.id === card2.id) {
      // Deu match!
      setTimeout(() => {
        const updatedCards = cards.map((c, idx) => {
          if (idx === firstIdx || idx === secondIdx) {
            return { ...c, isMatched: true };
          }
          return c;
        });

        setCards(updatedCards);
        
        // Define o fato educativo da carta combinada
        setLastMatchedFact(card1.fact);
        setLastMatchedName(card1.name);
        
        setFlippedIndices([]);
        isBusy.current = false;

        // Verifica vitória
        const allMatched = updatedCards.every(c => c.isMatched);
        if (allMatched) {
          handleVictory();
        }
      }, 500);
    } else {
      // Não deu match, desvira após um tempo curto
      setTimeout(() => {
        const updatedCards = [...cards];
        updatedCards[firstIdx].isFlipped = false;
        updatedCards[secondIdx].isFlipped = false;
        setCards(updatedCards);
        setFlippedIndices([]);
        isBusy.current = false;
      }, 1200);
    }
  };

  // Lida com o evento de vitória
  const handleVictory = () => {
    setIsWon(true);

    // Salva o melhor score no localStorage se aplicável
    const savedBest = localStorage.getItem(`bibliaPlay_memory_best_${mode}_${difficulty}`);
    const bestValue = savedBest ? parseInt(savedBest, 10) : Infinity;

    if (moves + 1 < bestValue) {
      localStorage.setItem(`bibliaPlay_memory_best_${mode}_${difficulty}`, (moves + 1).toString());
      setBestScore(moves + 1);
    }

    // Adiciona pontos gerais no localStorage
    const savedPoints = localStorage.getItem('bibliaPlay_total_points');
    const currentPoints = savedPoints ? parseInt(savedPoints, 10) : 0;
    const pointsAwarded = difficulty === 'easy' ? 50 : difficulty === 'medium' ? 100 : 150;
    localStorage.setItem('bibliaPlay_total_points', (currentPoints + pointsAwarded).toString());

    // Dispara confetes!
    triggerConfetti();
  };

  const triggerConfetti = () => {
    // Efeito de explosão de confete infantil
    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 1000 };

    const randomInRange = (min: number, max: number) => {
      return Math.random() * (max - min) + min;
    };

    const interval: any = setInterval(() => {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 250);
  };

  // Determina as estrelas conquistadas baseadas na dificuldade e jogadas
  const getStarsCount = () => {
    if (difficulty === 'easy') {
      if (moves <= 5) return 3;
      if (moves <= 8) return 2;
      return 1;
    } else if (difficulty === 'medium') {
      if (moves <= 9) return 3;
      if (moves <= 14) return 2;
      return 1;
    } else {
      if (moves <= 13) return 3;
      if (moves <= 20) return 2;
      return 1;
    }
  };

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
      
      {/* Cabeçalho do Jogo com Voltar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
        <button 
          onClick={onBackToHome}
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
        <span style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--color-olive-dark)', display: 'flex', alignItems: 'center', gap: '6px' }}>
          <Trophy size={20} style={{ color: 'var(--color-gold)' }} />
          Memória {mode === 'bible' ? 'Bíblica' : mode === 'pedagogic' ? 'Pedagógica' : 'de Números'}
        </span>
      </div>

      {/* Seleção de Dificuldade */}
      <div className="difficulty-container">
        <button 
          className={`difficulty-btn ${difficulty === 'easy' ? 'active' : ''}`}
          onClick={() => setDifficulty('easy')}
        >
          Fácil
        </button>
        <button 
          className={`difficulty-btn ${difficulty === 'medium' ? 'active' : ''}`}
          onClick={() => setDifficulty('medium')}
        >
          Médio
        </button>
        <button 
          className={`difficulty-btn ${difficulty === 'hard' ? 'active' : ''}`}
          onClick={() => setDifficulty('hard')}
        >
          Difícil
        </button>
      </div>

      {/* Painel de Pontos e Jogadas */}
      <div className="score-panel">
        <div className="score-item">
          <HelpCircle size={18} />
          <span>Jogadas:</span>
          <span className="score-value">{moves}</span>
        </div>
        <div className="score-item">
          <Trophy size={18} style={{ color: 'var(--color-gold)' }} />
          <span>Recorde:</span>
          <span className="score-value">{bestScore !== null ? bestScore : '--'}</span>
        </div>
      </div>

      {/* Tabuleiro (Grid das Cartas) */}
      <div className={`memory-grid grid-${difficulty}`}>
        {cards.map((card, idx) => {
          const IconComponent = iconMap[card.iconName];
          return (
            <div 
              key={card.uniqueId}
              className={`memory-card-container ${card.isFlipped || card.isMatched ? 'flipped' : ''} ${card.isMatched ? 'matched' : ''}`}
              onClick={() => handleCardClick(idx)}
            >
              <div className="memory-card-inner">
                {/* Frente da Carta (Oculta/Verso) */}
                <div className="memory-card-face memory-card-back">
                  <BookOpen size={30} className="memory-card-back-icon" />
                </div>
                {/* Trás da Carta (Revelada/Frente) */}
                <div className="memory-card-face memory-card-front" style={{ borderTop: `6px solid ${card.color}` }}>
                  {mode === 'numbers' ? (
                    <div className="number-card-content" style={{ color: card.color, display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                      <span className="number-card-value" style={{ fontSize: '3.6rem', fontWeight: 800 }}>{card.id.replace('num', '')}</span>
                    </div>
                  ) : (
                    <>
                      {card.imagePath ? (
                        <img src={card.imagePath} alt={card.name} />
                      ) : (
                        IconComponent && <IconComponent style={{ color: card.color }} />
                      )}
                      <span className="memory-card-label">{card.name}</span>
                    </>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Balão Educativo de Curiosidade */}
      {lastMatchedFact && (
        <div className="educational-bubble">
          <div className="educational-bubble-icon">
            <Sparkles size={16} />
          </div>
          <div>
            <h4 style={{ margin: '0 0 2px 0', fontSize: '0.85rem', fontWeight: 700, color: 'var(--color-olive-dark)' }}>
              {mode === 'bible' && `Par de ${lastMatchedName} Encontrado!`}
              {mode === 'pedagogic' && `Olha só: ${lastMatchedName}!`}
              {mode === 'numbers' && `Encontramos o ${lastMatchedName}!`}
            </h4>
            <p className="educational-bubble-text">{lastMatchedFact}</p>
          </div>
        </div>
      )}

      {/* Botão Reiniciar */}
      <div style={{ display: 'flex', justifyContent: 'center', marginTop: 'auto', padding: '16px 0' }}>
        <button 
          className="btn btn-outline"
          onClick={() => initializeGame(difficulty)}
          style={{ width: '100%', maxWidth: '280px' }}
        >
          <RotateCcw size={18} />
          Embaralhar e Reiniciar
        </button>
      </div>

      {/* Modal de Vitória */}
      {isWon && (
        <div className="modal-overlay">
          <div className="victory-modal">
            <h3 className="victory-title">
              <Sparkles size={24} style={{ color: 'var(--color-gold)' }} fill="var(--color-gold)" />
              Parabéns!
              <Sparkles size={24} style={{ color: 'var(--color-gold)' }} fill="var(--color-gold)" />
            </h3>
            
            {/* Estrelas */}
            <div className="victory-stars">
              {[1, 2, 3].map((starNum) => {
                const isLit = starNum <= getStarsCount();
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
                <span>Total de Jogadas:</span>
                <span className="victory-stat-val">{moves}</span>
              </div>
              <div className="victory-stat-row">
                <span>Melhor Recorde:</span>
                <span className="victory-stat-val">{bestScore}</span>
              </div>
            </div>

            <p className="victory-message">
              {mode === 'bible' && 'Você completou com sucesso todos os pares bíblicos e aprendeu histórias incríveis da Bíblia!'}
              {mode === 'pedagogic' && 'Você encontrou todos os pares e descobriu fatos super legais sobre o nosso mundo!'}
              {mode === 'numbers' && 'Parabéns! Você arrasou na contagem de estrelas e aprendeu tudo sobre os números!'}
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <button 
                className="btn btn-olive" 
                onClick={() => initializeGame(difficulty)}
                style={{ width: '100%' }}
              >
                <CheckCircle2 size={18} />
                Jogar Novamente
              </button>
              <button 
                className="btn btn-outline" 
                onClick={onBackToHome}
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
