import React, { useState, useEffect } from 'react';
import { 
  ArrowLeft, 
  RotateCcw, 
  Trophy, 
  HelpCircle, 
  Star, 
  Sparkles,
  CheckCircle2,
  Play
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface PuzzleScene {
  id: string;
  name: string;
  imagePath: string;
  color: string;
  fact: string;
}

interface PuzzlePiece {
  correctIdx: number;
  currentIdx: number;
  r: number; // Linha da peça
  c: number; // Coluna da peça
}

interface PuzzleGameProps {
  mode: 'bible' | 'pedagogic' | 'numbers';
  onBack: () => void;
}

type Difficulty = 'easy' | 'medium' | 'hard';

// 1. CENAS DO ESTILO BÍBLICO
const bibleScenes: PuzzleScene[] = [
  {
    id: 'noe',
    name: 'Noé e a Arca 🚢',
    imagePath: '/avatars/noe.png',
    color: '#7EA8BE',
    fact: 'Noé construiu uma arca gigante e salvou todos os animais! Deus colocou um lindo arco-íris no céu como promessa de Seu amor eterno por nós.'
  },
  {
    id: 'davi',
    name: 'Davi, o Pastorzinho 🛡️',
    imagePath: '/avatars/davi.png',
    color: '#7F9C67',
    fact: 'Davi confiava muito em Deus! Ele nos mostrou que, com fé e coragem, nenhum problema ou "gigante" na nossa vida é grande demais.'
  },
  {
    id: 'jesus',
    name: 'O Bom Pastor ❤️',
    imagePath: '/avatars/ovelha.png',
    color: '#D78A76',
    fact: 'Jesus é o nosso Bom Pastor! Ele ama cada um de nós individualmente e cuida da nossa vida com infinito amor para nunca nos perdermos.'
  },
  {
    id: 'salomao',
    name: 'Salomão, o Sábio 👑',
    imagePath: '/avatars/salomao.png',
    color: '#E5B842',
    fact: 'Salomão pediu sabedoria ao Papai do Céu para guiar as pessoas com muito amor, justiça e bondade. A inteligência é um lindo presente de Deus!'
  }
];

// 2. CENAS DO ESTILO PEDAGÓGICO
const pedagogicScenes: PuzzleScene[] = [
  {
    id: 'eva',
    name: 'A Natureza Linda 🌸',
    imagePath: '/avatars/eva.png',
    color: '#D78A76',
    fact: 'As florzinhas usam suas pétalas coloridas e cheirinho doce para atrair as abelhas que fazem o mel que comemos!'
  },
  {
    id: 'jaco',
    name: 'Nossa Família 🤝',
    imagePath: '/avatars/jaco.png',
    color: '#7F9C67',
    fact: 'Ter paciência, ser carinhoso e saber perdoar nossos amiguinhos e irmãos é o segredo para ter uma família muito feliz!'
  },
  {
    id: 'moises',
    name: 'A Água Fresquinha 🌊',
    imagePath: '/avatars/moises.png',
    color: '#5C8CA6',
    fact: 'A água é essencial para toda a vida na Terra! Beber água limpa mantém nosso corpo saudável e cheio de energia para brincar.'
  }
];

// 3. CENAS DE CONHECER NÚMEROS
const numberScenes: PuzzleScene[] = [
  {
    id: 'num1',
    name: 'Estrela Solitária 🌟',
    imagePath: '/avatars/daniel.png',
    color: '#E5B842',
    fact: 'O número 1 representa a unidade! Existe apenas uma Lua linda brilhando no nosso céu para iluminar a noite.'
  },
  {
    id: 'num2',
    name: 'Nossos Pares 👁️',
    imagePath: '/avatars/eva.png',
    color: '#D78A76',
    fact: 'O número 2 representa os pares! Nós temos 2 olhinhos para enxergar o mundo, 2 ouvidos para escutar e 2 perninhas para correr!'
  },
  {
    id: 'num4',
    name: 'Quatro Estações 🍂',
    imagePath: '/avatars/abraao.png',
    color: '#5C8CA6',
    fact: 'O ano tem exatamente 4 estações: Primavera (flores), Verão (sol quente), Outono (frutos gostosos) e Inverno (friozinho)!'
  }
];

export const PuzzleGame: React.FC<PuzzleGameProps> = ({ mode, onBack }) => {
  const [difficulty, setDifficulty] = useState<Difficulty>('easy');
  const [scenes, setScenes] = useState<PuzzleScene[]>(bibleScenes);
  const [activeScene, setActiveScene] = useState<PuzzleScene | null>(null);
  
  const [pieces, setPieces] = useState<PuzzlePiece[]>([]);
  const [selectedPieceIdx, setSelectedPieceIdx] = useState<number | null>(null);
  const [moves, setMoves] = useState(0);
  const [isWon, setIsWon] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [bestScore, setBestScore] = useState<number | null>(null);

  // Define as cenas baseadas no modo de jogo global
  useEffect(() => {
    if (mode === 'pedagogic') {
      setScenes(pedagogicScenes);
    } else if (mode === 'numbers') {
      setScenes(numberScenes);
    } else {
      setScenes(bibleScenes);
    }
    setIsPlaying(false);
    setActiveScene(null);
  }, [mode]);

  // Carrega o recorde da cena e dificuldade atual do localStorage
  useEffect(() => {
    if (activeScene && isPlaying) {
      const savedScore = localStorage.getItem(`bibliaPlay_puzzle_best_${mode}_${activeScene.id}_${difficulty}`);
      setBestScore(savedScore ? parseInt(savedScore, 10) : null);
    }
  }, [activeScene, difficulty, isPlaying]);

  // Obtém o número de colunas/linhas da grade conforme a dificuldade
  const getGridSize = (): number => {
    if (difficulty === 'medium') return 3; // 3x3
    if (difficulty === 'hard') return 4;   // 4x4
    return 2;                              // 2x2
  };

  // Inicializa o quebra-cabeça
  const startPuzzle = (scene: PuzzleScene) => {
    setActiveScene(scene);
    const size = getGridSize();
    const numPieces = size * size;
    
    // Cria as peças do quebra-cabeça na posição correta
    const initialPieces: PuzzlePiece[] = Array.from({ length: numPieces }).map((_, index) => {
      const r = Math.floor(index / size);
      const c = index % size;
      return {
        correctIdx: index,
        currentIdx: index,
        r,
        c
      };
    });

    // Embaralha as peças até garantir que pelo menos algumas fiquem fora de ordem
    let shuffledPieces = [...initialPieces];
    let isShuffled = false;

    while (!isShuffled) {
      shuffledPieces.sort(() => Math.random() - 0.5);
      
      // Mapeia os índices atuais após embaralhar
      shuffledPieces = shuffledPieces.map((piece, index) => ({
        ...piece,
        currentIdx: index
      }));

      // Garante que o jogo não inicia já resolvido
      const alreadySolved = shuffledPieces.every((p) => p.correctIdx === p.currentIdx);
      if (!alreadySolved) {
        isShuffled = true;
      }
    }

    setPieces(shuffledPieces);
    setSelectedPieceIdx(null);
    setMoves(0);
    setIsWon(false);
    setIsPlaying(true);
  };

  // Trata o toque/clique nas peças (Swap)
  const handlePieceClick = (index: number) => {
    if (isWon) return;

    // Se nenhuma peça está selecionada, seleciona a atual
    if (selectedPieceIdx === null) {
      setSelectedPieceIdx(index);
    } else {
      // Se clicou na mesma peça, desmarca
      if (selectedPieceIdx === index) {
        setSelectedPieceIdx(null);
        return;
      }

      // Troca as posições (currentIdx) entre as duas peças selecionadas
      const updatedPieces = [...pieces];
      const firstPiece = { ...updatedPieces[selectedPieceIdx] };
      const secondPiece = { ...updatedPieces[index] };

      // Faz o swap
      const tempIdx = firstPiece.currentIdx;
      firstPiece.currentIdx = secondPiece.currentIdx;
      secondPiece.currentIdx = tempIdx;

      updatedPieces[selectedPieceIdx] = secondPiece;
      updatedPieces[index] = firstPiece;

      // Ordena as peças pelo seu currentIdx para renderizar na ordem correta do grid
      const sortedPieces = updatedPieces.sort((a, b) => a.currentIdx - b.currentIdx);

      setPieces(sortedPieces);
      setSelectedPieceIdx(null);
      setMoves((prev) => prev + 1);

      // Checa se todas as peças estão nos lugares certos (correctIdx === currentIdx)
      const hasWon = sortedPieces.every((p) => p.correctIdx === p.currentIdx);
      if (hasWon) {
        handleVictory();
      }
    }
  };

  // Lida com a vitória
  const handleVictory = () => {
    setIsWon(true);
    
    if (activeScene) {
      // Salva recorde no localStorage
      const savedScore = localStorage.getItem(`bibliaPlay_puzzle_best_${mode}_${activeScene.id}_${difficulty}`);
      const bestVal = savedScore ? parseInt(savedScore, 10) : Infinity;

      if (moves + 1 < bestVal) {
        localStorage.setItem(`bibliaPlay_puzzle_best_${mode}_${activeScene.id}_${difficulty}`, (moves + 1).toString());
        setBestScore(moves + 1);
      }

      // Acumula pontos da fé / aprendizado
      const savedPoints = localStorage.getItem('bibliaPlay_total_points');
      const curPoints = savedPoints ? parseInt(savedPoints, 10) : 0;
      const pointsAwarded = difficulty === 'easy' ? 40 : difficulty === 'medium' ? 80 : 120;
      localStorage.setItem('bibliaPlay_total_points', (curPoints + pointsAwarded).toString());
    }

    // Solta confetes festivos!
    triggerConfetti();
  };

  const triggerConfetti = () => {
    const duration = 2.5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 28, spread: 360, ticks: 50, zIndex: 1000 };

    const randomInRange = (min: number, max: number) => {
      return Math.random() * (max - min) + min;
    };

    const interval: any = setInterval(() => {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 45 * (timeLeft / duration);
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.15, 0.35), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.65, 0.85), y: Math.random() - 0.2 } });
    }, 200);
  };

  // Calcula a classificação de estrelas baseado no movimentos e dificuldade
  const getVictoryStars = () => {
    const size = getGridSize();
    const minMoves = size === 2 ? 2 : size === 3 ? 6 : 12;
    
    if (moves <= minMoves + 2) return 3;
    if (moves <= minMoves + 8) return 2;
    return 1;
  };

  // Se o jogo ainda não começou, mostra o Menu de Seleção de Cena e Dificuldade
  if (!isPlaying || !activeScene) {
    return (
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        
        {/* Cabeçalho */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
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
          <span style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--color-blue-dark)', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Sparkles size={18} style={{ color: 'var(--color-gold)' }} />
            Quebra-Cabeça
          </span>
        </div>

        {/* Escolha a Dificuldade */}
        <div style={{ backgroundColor: 'white', border: '3px solid var(--color-sand)', borderRadius: '24px', padding: '16px', marginBottom: '16px', textAlign: 'center' }}>
          <h4 style={{ margin: '0 0 10px 0', fontSize: '0.9rem', fontWeight: 700, color: 'var(--color-text-dark)' }}>
            1. Escolha o Tamanho das Peças:
          </h4>
          <div className="difficulty-container" style={{ marginBottom: 0 }}>
            <button 
              className={`difficulty-btn ${difficulty === 'easy' ? 'active' : ''}`}
              onClick={() => setDifficulty('easy')}
              style={{ padding: '10px 4px' }}
            >
              Fácil (4 Peças)
            </button>
            <button 
              className={`difficulty-btn ${difficulty === 'medium' ? 'active' : ''}`}
              onClick={() => setDifficulty('medium')}
              style={{ padding: '10px 4px' }}
            >
              Médio (9 Peças)
            </button>
            <button 
              className={`difficulty-btn ${difficulty === 'hard' ? 'active' : ''}`}
              onClick={() => setDifficulty('hard')}
              style={{ padding: '10px 4px' }}
            >
              Difícil (16 Peças)
            </button>
          </div>
        </div>

        {/* Escolha a Cena */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', flex: 1 }}>
          <h4 style={{ margin: '0', fontSize: '0.95rem', fontWeight: 700, color: 'var(--color-text-dark)', textAlign: 'center' }}>
            2. Selecione uma Figura para Montar:
          </h4>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '14px', paddingBottom: '20px' }}>
            {scenes.map((scene) => (
              <div 
                key={scene.id}
                className="game-card"
                onClick={() => startPuzzle(scene)}
                style={{ borderLeft: `8px solid ${scene.color}` }}
              >
                <div 
                  className="game-card-icon" 
                  style={{ 
                    backgroundColor: scene.color, 
                    borderRadius: '50%',
                    width: '56px',
                    height: '56px',
                    overflow: 'hidden',
                    border: '2px solid white'
                  }}
                >
                  <img src={scene.imagePath} alt={scene.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div className="game-card-info">
                  <h3 className="game-card-title">{scene.name}</h3>
                  <p className="game-card-desc" style={{ fontSize: '0.78rem', WebkitLineClamp: 2, display: '-webkit-box', WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                    {scene.fact}
                  </p>
                </div>
                <div style={{ backgroundColor: 'var(--color-sand)', color: 'var(--color-text-dark)', padding: '6px 12px', borderRadius: '14px', fontWeight: 700, fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Play size={12} fill="var(--color-text-dark)" />
                  <span>Montar</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    );
  }

  // TELA DO JOGO EM ANDAMENTO
  const size = getGridSize();

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
      
      {/* Cabeçalho da Partida */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
        <button 
          onClick={() => setIsPlaying(false)}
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
          <span>Sair</span>
        </button>
        <span style={{ fontSize: '1rem', fontWeight: 700, color: activeScene.color, display: 'flex', alignItems: 'center', gap: '4px' }}>
          <Sparkles size={16} />
          {activeScene.name}
        </span>
      </div>

      {/* Painel de Pontuação e Movimentos */}
      <div className="score-panel" style={{ backgroundColor: 'var(--color-sand-light)', border: `2.5px solid ${activeScene.color}` }}>
        <div className="score-item">
          <HelpCircle size={18} style={{ color: activeScene.color }} />
          <span>Trocas:</span>
          <span className="score-value">{moves}</span>
        </div>
        <div className="score-item">
          <Trophy size={18} style={{ color: 'var(--color-gold)' }} />
          <span>Recorde:</span>
          <span className="score-value">{bestScore !== null ? bestScore : '--'}</span>
        </div>
      </div>

      {/* Dica da Imagem (Pequena Miniatura de Guia) */}
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', backgroundColor: 'white', padding: '5px 12px', borderRadius: '14px', border: '1.5px solid var(--color-sand-dark)', boxShadow: 'var(--shadow-sm)' }}>
          <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--color-text-light)' }}>Dica:</span>
          <img 
            src={activeScene.imagePath} 
            alt="Guia" 
            style={{ width: '32px', height: '32px', borderRadius: '6px', objectFit: 'cover', border: '1px solid var(--color-sand-dark)' }} 
          />
        </div>
      </div>

      {/* Tabuleiro do Quebra-Cabeça */}
      <div 
        className="puzzle-board"
        style={{ 
          gridTemplateColumns: `repeat(${size}, 1fr)`,
          border: `5px solid ${activeScene.color}`
        }}
      >
        {pieces.map((piece, idx) => {
          // Calcula o posicionamento da fatia da imagem de fundo baseado na posição correta
          const sliceCols = size;
          const sliceRows = size;
          const correctRow = Math.floor(piece.correctIdx / sliceCols);
          const correctCol = piece.correctIdx % sliceCols;
          
          // Coordenadas em porcentagem para fatiar o backgroundPosition
          const posX = sliceCols > 1 ? (correctCol / (sliceCols - 1)) * 100 : 0;
          const posY = sliceRows > 1 ? (correctRow / (sliceRows - 1)) * 100 : 0;

          const isSelected = selectedPieceIdx === idx;

          return (
            <div
              key={piece.correctIdx}
              className={`puzzle-piece ${isSelected ? 'selected' : ''} ${isWon ? 'solved' : ''}`}
              onClick={() => handlePieceClick(idx)}
              style={{
                backgroundImage: `url(${activeScene.imagePath})`,
                backgroundPosition: `${posX}% ${posY}%`,
                backgroundSize: `${sliceCols * 100}% ${sliceRows * 100}%`,
                outline: isSelected ? '4px solid var(--color-gold)' : 'none'
              }}
            />
          );
        })}
      </div>

      {/* Botão Reiniciar */}
      <div style={{ display: 'flex', justifyContent: 'center', marginTop: 'auto', padding: '16px 0' }}>
        <button 
          className="btn btn-outline"
          onClick={() => startPuzzle(activeScene)}
          style={{ width: '100%', maxWidth: '280px' }}
        >
          <RotateCcw size={18} />
          Embaralhar e Reiniciar
        </button>
      </div>

      {/* Modal de Vitória */}
      {isWon && (
        <div className="modal-overlay">
          <div className="victory-modal" style={{ borderColor: activeScene.color }}>
            <h3 className="victory-title" style={{ color: activeScene.color }}>
              <Sparkles size={24} style={{ color: 'var(--color-gold)' }} fill="var(--color-gold)" />
              Lindo! Concluiu!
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
                <span>Figura:</span>
                <span className="victory-stat-val" style={{ color: activeScene.color }}>{activeScene.name}</span>
              </div>
              <div className="victory-stat-row">
                <span>Dificuldade:</span>
                <span className="victory-stat-val">
                  {difficulty === 'easy' ? 'Fácil' : difficulty === 'medium' ? 'Médio' : 'Difícil'}
                </span>
              </div>
              <div className="victory-stat-row">
                <span>Trocas Realizadas:</span>
                <span className="victory-stat-val">{moves}</span>
              </div>
              <div className="victory-stat-row">
                <span>Melhor Recorde:</span>
                <span className="victory-stat-val">{bestScore}</span>
              </div>
            </div>

            {/* Balão de Curiosidade Bíblica/Pedagógica no Modal */}
            <div className="educational-bubble" style={{ border: `2.5px solid ${activeScene.color}`, backgroundColor: 'white', textAlign: 'left', margin: '0 0 20px 0' }}>
              <div className="educational-bubble-icon" style={{ backgroundColor: activeScene.color, color: 'white' }}>
                <Sparkles size={16} />
              </div>
              <div>
                <h4 style={{ margin: '0 0 2px 0', fontSize: '0.85rem', fontWeight: 700, color: 'var(--color-text-dark)' }}>
                  Sabia disso? 🌟
                </h4>
                <p className="educational-bubble-text" style={{ fontSize: '0.82rem' }}>{activeScene.fact}</p>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <button 
                className="btn btn-olive" 
                onClick={() => startPuzzle(activeScene)}
                style={{ width: '100%', backgroundColor: activeScene.color, color: 'white' }}
              >
                <CheckCircle2 size={18} />
                Jogar Novamente
              </button>
              <button 
                className="btn btn-outline" 
                onClick={() => setIsPlaying(false)}
                style={{ width: '100%' }}
              >
                Escolher Outra Figura
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
