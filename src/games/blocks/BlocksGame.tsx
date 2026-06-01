import React, { useState, useEffect } from 'react';
import { 
  ArrowLeft, 
  RotateCcw, 
  Trophy, 
  HelpCircle, 
  Star, 
  Sparkles,
  CheckCircle2,
  Layers
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface Piece {
  id: string;
  type: 'rectangle' | 'square' | 'triangle' | 'pillar' | 'circle' | 'arch' | 'semi-circle';
  color: string;
  width: number;
  height: number;
  targetX: number;
  targetY: number;
  label: string;
}

interface Monument {
  id: string;
  name: string;
  fact: string;
  pieces: Piece[];
}

interface PieceState {
  id: string;
  x: number;
  y: number;
  isPlaced: boolean;
  startX: number;
  startY: number;
}

interface BlocksGameProps {
  mode: 'bible' | 'pedagogic' | 'numbers';
  onBack: () => void;
}

// 1. MONUMENTOS DO ESTILO BÍBLICO (Coordenadas recalibradas para Canvas de 310px)
const bibleMonuments: Monument[] = [
  {
    id: 'noah_ark',
    name: 'A Arca de Noé 🚢',
    fact: 'Deus ensinou a Noé as medidas certas para fazer uma arca gigante de madeira, protegendo todos os animais do mundo com muito carinho e amor! 🦒🕊️',
    pieces: [
      { id: 'hull', type: 'rectangle', color: '#8B5A2B', width: 160, height: 36, targetX: 75, targetY: 140, label: 'Casco da Arca' },
      { id: 'cabin', type: 'square', color: '#CD853F', width: 60, height: 60, targetX: 125, targetY: 80, label: 'Cabine Central' },
      { id: 'roof', type: 'triangle', color: '#D2691E', width: 80, height: 36, targetX: 115, targetY: 44, label: 'Telhado' },
      { id: 'ramp', type: 'rectangle', color: '#A0522D', width: 60, height: 16, targetX: 220, targetY: 160, label: 'Rampa de Acesso' }
    ]
  },
  {
    id: 'solomon_temple',
    name: 'O Templo de Salomão 👑',
    fact: 'O rei Salomão, o homem mais sábio que já viveu, reuniu os melhores construtores e ergueu um templo lindo de pedras preciosas com colunas e acabamentos em ouro brilhante! ✨🔑',
    pieces: [
      { id: 'foundation', type: 'rectangle', color: '#AEAFA7', width: 200, height: 24, targetX: 55, targetY: 195, label: 'Escadaria da Base' },
      { id: 'pillar_j', type: 'pillar', color: '#E5B842', width: 24, height: 95, targetX: 75, targetY: 100, label: 'Pilar Jaquim (Ouro)' },
      { id: 'pillar_b', type: 'pillar', color: '#E5B842', width: 24, height: 95, targetX: 211, targetY: 100, label: 'Pilar Boaz (Ouro)' },
      { id: 'roof_beam', type: 'rectangle', color: '#888981', width: 170, height: 24, targetX: 70, targetY: 76, label: 'Teto de Pedra' },
      { id: 'dome', type: 'triangle', color: '#C69824', width: 120, height: 40, targetX: 95, targetY: 36, label: 'Cúpula Dourada' }
    ]
  }
];

// 2. MONUMENTOS DO ESTILO PEDAGÓGICO (Coordenadas recalibradas para Canvas de 310px)
const pedagogicMonuments: Monument[] = [
  {
    id: 'toy_house',
    name: 'A Casinha Fofa 🏡',
    fact: 'Todas as casinhas precisam de uma base quadrada muito forte para nos proteger do vento e da chuva! As formas geométricas ajudam a arquitetura a manter tudo em pé e seguro! 🏠🌪️',
    pieces: [
      { id: 'wall', type: 'square', color: '#F4D03F', width: 95, height: 95, targetX: 105, targetY: 110, label: 'Paredes da Casa' },
      { id: 'roof', type: 'triangle', color: '#E74C3C', width: 130, height: 50, targetX: 88, targetY: 60, label: 'Telhado Protetor' },
      { id: 'door', type: 'rectangle', color: '#3498DB', width: 32, height: 58, targetX: 137, targetY: 147, label: 'Porta de Entrada' },
      { id: 'chimney', type: 'rectangle', color: '#7F8C8D', width: 20, height: 38, targetX: 185, targetY: 60, label: 'Chaminé Pequena' }
    ]
  },
  {
    id: 'sand_castle',
    name: 'Castelo de Areia 🏰',
    fact: 'Ao molhar a areia da praia com água, formamos pontes de água microscópicas! Elas servem como uma cola mágica que nos permite empilhar blocos e fazer castelos incríveis! 🏖️🦀',
    pieces: [
      { id: 'wall_c', type: 'rectangle', color: '#E5C158', width: 100, height: 45, targetX: 105, targetY: 155, label: 'Muro Central' },
      { id: 'tower_l', type: 'pillar', color: '#D9B341', width: 32, height: 90, targetX: 73, targetY: 110, label: 'Torre Esquerda' },
      { id: 'tower_r', type: 'pillar', color: '#D9B341', width: 32, height: 90, targetX: 205, targetY: 110, label: 'Torre Direita' },
      { id: 'cone_l', type: 'triangle', color: '#9B59B6', width: 40, height: 32, targetX: 69, targetY: 78, label: 'Cúpula Esquerda' },
      { id: 'cone_r', type: 'triangle', color: '#9B59B6', width: 40, height: 32, targetX: 201, targetY: 78, label: 'Cúpula Direita' },
      { id: 'flag', type: 'triangle', color: '#E74C3C', width: 18, height: 15, targetX: 146, targetY: 139, label: 'Bandeira' }
    ]
  }
];

// 3. DESAFIOS DO MODO CONHECER NÚMEROS (Coordenadas recalibradas para Canvas de 310px)
const numbersMonuments: Monument[] = [
  {
    id: 'number_one',
    name: 'Construir o Número 1 🌟',
    fact: 'Sensacional! Você montou a estrutura do Número 1! Sabia que só existe uma única Lua brilhando bem bonito no céu durante toda a noite para nos iluminar? 🌕💤',
    pieces: [
      { id: 'base', type: 'rectangle', color: '#95A5A6', width: 70, height: 16, targetX: 120, targetY: 195, label: 'Plataforma Base' },
      { id: 'stem', type: 'pillar', color: '#3498DB', width: 24, height: 120, targetX: 143, targetY: 75, label: 'Haste Vertical do 1' },
      { id: 'beak', type: 'triangle', color: '#2980B9', width: 44, height: 35, targetX: 113, targetY: 75, label: 'Bico Diagonal do 1' }
    ]
  },
  {
    id: 'number_two',
    name: 'Construir o Número 2 👁️',
    fact: 'Incrível! Você concluiu a física do Número 2! Papai do Céu nos deu exatamente 2 olhos para enxergar as cores da natureza, 2 ouvidos para escutar músicas fofas e 2 mãos para abraçar! 🫂🌸',
    pieces: [
      { id: 'base_2', type: 'rectangle', color: '#27AE60', width: 100, height: 20, targetX: 105, targetY: 190, label: 'Base de Apoio' },
      { id: 'slope', type: 'pillar', color: '#2ECC71', width: 24, height: 85, targetX: 143, targetY: 105, label: 'Haste Inclinada' },
      { id: 'arch_top', type: 'arch', color: '#E74C3C', width: 76, height: 40, targetX: 105, targetY: 65, label: 'Curva Superior' }
    ]
  }
];

// Função para renderizar os SVGs das Peças de Madeira de forma lúdica
const renderBlockSVG = (
  type: Piece['type'], 
  width: number, 
  height: number, 
  color: string, 
  isSilhouette: boolean
) => {
  const fillColor = isSilhouette ? 'rgba(47, 62, 70, 0.15)' : color;
  const strokeColor = isSilhouette ? 'rgba(47, 62, 70, 0.3)' : 'rgba(0, 0, 0, 0.18)';
  const strokeDash = isSilhouette ? '4,4' : 'none';
  const highlightColor = isSilhouette ? 'none' : 'rgba(255, 255, 255, 0.28)';

  switch (type) {
    case 'triangle':
      return (
        <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ display: 'block' }}>
          <polygon points={`0,${height} ${width / 2},0 ${width},${height}`} fill={fillColor} stroke={strokeColor} strokeWidth="3" strokeDasharray={strokeDash} />
          {!isSilhouette && (
            <polygon points={`4,${height - 3} ${width / 2},5 ${width - 4},${height - 3}`} fill="none" stroke={highlightColor} strokeWidth="2.5" />
          )}
        </svg>
      );
    case 'pillar':
      return (
        <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ display: 'block' }}>
          <rect x="0" y="0" width={width} height={height} rx={width / 2} fill={fillColor} stroke={strokeColor} strokeWidth="3" strokeDasharray={strokeDash} />
          {!isSilhouette && (
            <>
              <rect x="3" y="3" width={width - 6} height={height - 6} rx={width / 2 - 3} fill="none" stroke={highlightColor} strokeWidth="2.2" />
              <line x1={width / 2} y1="6" x2={width / 2} y2={height - 6} stroke={highlightColor} strokeWidth="2" strokeDasharray="3,3" />
            </>
          )}
        </svg>
      );
    case 'circle':
      return (
        <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ display: 'block' }}>
          <circle cx={width / 2} cy={height / 2} r={width / 2 - 2} fill={fillColor} stroke={strokeColor} strokeWidth="3" strokeDasharray={strokeDash} />
          {!isSilhouette && (
            <circle cx={width / 2} cy={height / 2} r={width / 3} fill="none" stroke={highlightColor} strokeWidth="2" />
          )}
        </svg>
      );
    case 'arch':
      return (
        <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ display: 'block' }}>
          <path 
            d={`M 0,${height} L 0,0 L ${width},0 L ${width},${height} L ${width - 12},${height} A ${width/2 - 12},${height - 12} 0 0 0 12,${height} Z`} 
            fill={fillColor} 
            stroke={strokeColor} 
            strokeWidth="3" 
            strokeDasharray={strokeDash} 
          />
          {!isSilhouette && (
            <path 
              d={`M 4,${height} L 4,4 L ${width - 4},4 L ${width - 4},${height} L ${width - 12},${height} A ${width/2 - 12},${height - 8} 0 0 0 12,${height} Z`} 
              fill="none" 
              stroke={highlightColor} 
              strokeWidth="2" 
            />
          )}
        </svg>
      );
    case 'semi-circle':
      return (
        <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ display: 'block' }}>
          <path d={`M 0,${height} A ${width / 2},${width / 2} 0 0 1 ${width},${height} Z`} fill={fillColor} stroke={strokeColor} strokeWidth="3" strokeDasharray={strokeDash} />
          {!isSilhouette && (
            <path d={`M 4,${height - 2} A ${width / 2 - 4},${width / 2 - 4} 0 0 1 ${width - 4},${height - 2} Z`} fill="none" stroke={highlightColor} strokeWidth="2" />
          )}
        </svg>
      );
    case 'square':
    case 'rectangle':
    default:
      return (
        <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ display: 'block' }}>
          <rect x="0" y="0" width={width} height={height} rx="8" fill={fillColor} stroke={strokeColor} strokeWidth="3" strokeDasharray={strokeDash} />
          {!isSilhouette && (
            <rect x="4" y="4" width={width - 8} height={height - 8} rx="5" fill="none" stroke={highlightColor} strokeWidth="2.5" />
          )}
        </svg>
      );
  }
};

export const BlocksGame: React.FC<BlocksGameProps> = ({ mode, onBack }) => {
  // Seleciona a lista de monumentos conforme o modo
  const getMonumentsList = (): Monument[] => {
    if (mode === 'pedagogic') return pedagogicMonuments;
    if (mode === 'numbers') return numbersMonuments;
    return bibleMonuments;
  };

  const activeMonuments = getMonumentsList();
  const [currentMonumentIdx, setCurrentMonumentIdx] = useState(0);
  const currentMonument = activeMonuments[currentMonumentIdx];

  const [piecesState, setPiecesState] = useState<PieceState[]>([]);
  const [activeDragId, setActiveDragId] = useState<string | null>(null);
  const [dragOffset, setDragOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [moves, setMoves] = useState(0);
  const [isWon, setIsWon] = useState(false);
  const [bestScore, setBestScore] = useState<number | null>(null);

  // Inicializa o monumento atual
  useEffect(() => {
    initializeMonument();
  }, [mode, currentMonumentIdx]);

  // Carrega recorde do localStorage
  useEffect(() => {
    const savedScore = localStorage.getItem(`bibliaPlay_blocks_best_${mode}_${currentMonument.id}`);
    setBestScore(savedScore ? parseInt(savedScore, 10) : null);
  }, [mode, currentMonumentIdx]);

  // Inicializa posições e status das peças na bandeja (Com Canvas de 310px de largura)
  const initializeMonument = () => {
    const monument = activeMonuments[currentMonumentIdx];
    const numPieces = monument.pieces.length;
    
    // Distribui horizontalmente na bandeja inferior (x de 10 a 300, y a partir de 240)
    const trayWidth = 310;
    const spacing = trayWidth / (numPieces + 1);

    const initialStates = monument.pieces.map((piece, idx) => {
      // Ajusta posição centralizada de acordo com o tamanho horizontal da peça
      const startX = spacing * (idx + 1) - piece.width / 2;
      // Posiciona verticalmente na bandeja na base (Bandeja ocupa de 240px a 340px)
      const startY = 242 + (94 - piece.height) / 2;

      return {
        id: piece.id,
        x: startX,
        y: startY,
        isPlaced: false,
        startX,
        startY
      };
    });

    setPiecesState(initialStates);
    setActiveDragId(null);
    setMoves(0);
    setIsWon(false);
  };

  // Drag handlers de início
  const handleStartDrag = (pieceId: string, clientX: number, clientY: number, currentX: number, currentY: number) => {
    if (isWon) return;
    const piece = piecesState.find(p => p.id === pieceId);
    if (piece?.isPlaced) return;

    setActiveDragId(pieceId);
    setDragOffset({
      x: clientX - currentX,
      y: clientY - currentY
    });
  };

  // Drag handler de movimento
  const handleMoveDrag = (clientX: number, clientY: number) => {
    if (activeDragId === null) return;

    setPiecesState(prev => prev.map(p => {
      if (p.id === activeDragId) {
        return {
          ...p,
          x: clientX - dragOffset.x,
          y: clientY - dragOffset.y
        };
      }
      return p;
    }));
  };

  // Drag handler de finalização
  const handleEndDrag = () => {
    if (activeDragId === null) return;

    const pieceConfig = currentMonument.pieces.find(p => p.id === activeDragId);
    const pieceState = piecesState.find(p => p.id === activeDragId);

    if (pieceConfig && pieceState) {
      // Calcula a distância euclidiana da peça até a silhueta correspondente
      const dist = Math.sqrt(
        Math.pow(pieceState.x - pieceConfig.targetX, 2) +
        Math.pow(pieceState.y - pieceConfig.targetY, 2)
      );

      const snapTolerance = 30; // 30 pixels de tolerância física para crianças

      if (dist <= snapTolerance) {
        // Encaixe Perfeito (Magnético / Snap)!
        setPiecesState(prev => prev.map(p => {
          if (p.id === activeDragId) {
            return {
              ...p,
              x: pieceConfig.targetX,
              y: pieceConfig.targetY,
              isPlaced: true
            };
          }
          return p;
        }));

        // Adiciona movimentos e solta pequenos brilhos de sucesso
        setMoves(prev => prev + 1);
        confetti({
          particleCount: 12,
          spread: 30,
          origin: { y: 0.65 }
        });

        // Verifica vitória
        checkVictoryCondition(activeDragId);
      } else {
        // Erro: retorna com transição suave para a bandeja inferior
        setPiecesState(prev => prev.map(p => {
          if (p.id === activeDragId) {
            return {
              ...p,
              x: p.startX,
              y: p.startY
            };
          }
          return p;
        }));
        setMoves(prev => prev + 1);
      }
    }

    setActiveDragId(null);
  };

  // Gerencia o drag global com useEffect no ciclo de vida
  useEffect(() => {
    if (activeDragId === null) return;

    const handleMouseMove = (e: MouseEvent) => {
      handleMoveDrag(e.clientX, e.clientY);
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length === 0) return;
      e.preventDefault(); // Impede rolagem e zoom da página durante o jogo
      handleMoveDrag(e.touches[0].clientX, e.touches[0].clientY);
    };

    const handleMouseUp = () => {
      handleEndDrag();
    };

    const handleTouchEnd = () => {
      handleEndDrag();
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('touchmove', handleTouchMove, { passive: false });
    window.addEventListener('touchend', handleTouchEnd);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
    };
  }, [activeDragId, dragOffset, piecesState]);

  // Checa se todas as peças foram encaixadas
  const checkVictoryCondition = (justPlacedId: string) => {
    // Como a atualização de estado em React é assíncrona, fazemos a checagem combinando o estado atual
    const isAllCompleted = currentMonument.pieces.every(piece => {
      if (piece.id === justPlacedId) return true;
      const state = piecesState.find(p => p.id === piece.id);
      return state ? state.isPlaced : false;
    });

    if (isAllCompleted) {
      handleVictory();
    }
  };

  // Gerencia a vitória do Monumento
  const handleVictory = () => {
    setIsWon(true);

    const key = `bibliaPlay_blocks_best_${mode}_${currentMonument.id}`;
    const savedScore = localStorage.getItem(key);
    const bestValue = savedScore ? parseInt(savedScore, 10) : Infinity;

    if (moves + 1 < bestValue) {
      localStorage.setItem(key, (moves + 1).toString());
      setBestScore(moves + 1);
    }

    // Acumula pontos no saldo global da criança
    const savedPoints = localStorage.getItem('bibliaPlay_total_points');
    const curPoints = savedPoints ? parseInt(savedPoints, 10) : 0;
    const pointsAwarded = mode === 'bible' ? 100 : mode === 'pedagogic' ? 80 : 60;
    localStorage.setItem('bibliaPlay_total_points', (curPoints + pointsAwarded).toString());

    // Dispara fogos de confete coloridos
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

  // Classificação infantil de estrelas (conforme movimentos gastos)
  const getVictoryStars = () => {
    const perfectScore = currentMonument.pieces.length;
    if (moves <= perfectScore + 2) return 3;
    if (moves <= perfectScore + 5) return 2;
    return 1;
  };

  // Próximo Monumento
  const handleNextMonument = () => {
    if (currentMonumentIdx < activeMonuments.length - 1) {
      setCurrentMonumentIdx(prev => prev + 1);
    } else {
      // Zerou todos do modo, volta pro primeiro
      setCurrentMonumentIdx(0);
    }
  };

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
        <span style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--color-terracotta-dark)', display: 'flex', alignItems: 'center', gap: '6px' }}>
          <Layers size={18} style={{ color: 'var(--color-terracotta)' }} />
          Montar Blocos {mode === 'bible' ? 'Bíblicos' : mode === 'pedagogic' ? 'Pedagógicos' : 'de Números'}
        </span>
      </div>

      {/* Painel de Recordes */}
      <div className="score-panel" style={{ marginBottom: '12px', padding: '10px 14px' }}>
        <div className="score-item">
          <HelpCircle size={18} style={{ color: 'var(--color-terracotta)' }} />
          <span>Movimentos:</span>
          <span className="score-value">{moves}</span>
        </div>
        <div className="score-item">
          <Trophy size={18} style={{ color: 'var(--color-gold)' }} />
          <span>Melhor:</span>
          <span className="score-value">{bestScore !== null ? bestScore : '--'}</span>
        </div>
      </div>

      <p style={{ margin: '0 0 10px 0', fontSize: '0.75rem', fontWeight: 700, color: 'var(--color-text-light)', textAlign: 'center' }}>
        💡 **Arraste as peças coloridas** de baixo e encaixe-as na silhueta cinza!
      </p>

      {/* Quadro de Construção (Canvas Compacto e Responsivo para Celular) */}
      <div 
        className="blocks-canvas"
        style={{
          width: '310px',
          height: '350px',
          backgroundColor: '#E8F1F5', // Sky Blue cartoon
          border: '4px solid var(--color-sand)',
          borderRadius: '28px',
          margin: '0 auto 16px auto',
          position: 'relative',
          boxShadow: 'var(--shadow-md), inset 0 2px 8px rgba(0,0,0,0.06)',
          backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.4) 1.5px, transparent 1.5px)',
          backgroundSize: '24px 24px',
          overflow: 'hidden',
          touchAction: 'none'
        }}
      >
        {/* Chao de Grama Lúdico */}
        <div 
          style={{
            position: 'absolute',
            bottom: '120px',
            left: 0,
            right: 0,
            height: '10px',
            backgroundColor: 'var(--color-olive-dark)',
            opacity: 0.35
          }}
        />

        <div 
          style={{
            position: 'absolute',
            bottom: '110px',
            left: 0,
            right: 0,
            height: '10px',
            backgroundColor: 'var(--color-olive)',
            opacity: 0.25
          }}
        />

        {/* 1. RENDERIZA AS SILHUETAS CINZAS NO ALVO */}
        {currentMonument.pieces.map((piece) => {
          const state = piecesState.find(p => p.id === piece.id);
          const isPlaced = state ? state.isPlaced : false;

          if (isPlaced) return null;

          return (
            <div
              key={`silh_${piece.id}`}
              style={{
                position: 'absolute',
                left: `${piece.targetX}px`,
                top: `${piece.targetY}px`,
                width: `${piece.width}px`,
                height: `${piece.height}px`,
                pointerEvents: 'none'
              }}
            >
              {renderBlockSVG(piece.type, piece.width, piece.height, piece.color, true)}
            </div>
          );
        })}

        {/* Divisória da bandeja inferior (Bandeja ocupa os 120px de baixo) */}
        <div 
          style={{
            position: 'absolute',
            top: '230px',
            left: 0,
            right: 0,
            height: '4px',
            backgroundColor: 'var(--color-sand)',
            zIndex: 2
          }}
        />

        <div 
          style={{
            position: 'absolute',
            top: '234px',
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'var(--color-sand-light)',
            zIndex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <span style={{ fontSize: '0.65rem', fontWeight: 700, color: 'var(--color-text-light)', textTransform: 'uppercase', position: 'absolute', top: '4px' }}>
            📥 Bandeja de Blocos
          </span>
        </div>

        {/* 2. RENDERIZA AS PEÇAS COLORIDAS ATIVAS (EM ARRASTO OU ENCAIXADAS) */}
        {currentMonument.pieces.map((piece) => {
          const state = piecesState.find(p => p.id === piece.id);
          if (!state) return null;

          const isDraggingThis = activeDragId === piece.id;

          return (
            <div
              key={`piece_${piece.id}`}
              onMouseDown={(e) => handleStartDrag(piece.id, e.clientX, e.clientY, state.x, state.y)}
              onTouchStart={(e) => {
                e.preventDefault();
                const touch = e.touches[0];
                handleStartDrag(piece.id, touch.clientX, touch.clientY, state.x, state.y);
              }}
              style={{
                position: 'absolute',
                left: `${state.x}px`,
                top: `${state.y}px`,
                width: `${piece.width}px`,
                height: `${piece.height}px`,
                cursor: state.isPlaced ? 'default' : isDraggingThis ? 'grabbing' : 'grab',
                zIndex: isDraggingThis ? 10 : state.isPlaced ? 3 : 5,
                // Transição suave apenas fora de drag (retorno magnético ou à bandeja)
                transition: isDraggingThis ? 'none' : 'all 0.26s cubic-bezier(0.175, 0.885, 0.32, 1.15)',
                filter: state.isPlaced 
                  ? 'drop-shadow(0 2px 3px rgba(0,0,0,0.12))' 
                  : isDraggingThis 
                    ? 'drop-shadow(0 5px 9px rgba(0,0,0,0.2)) scale(1.04)' 
                    : 'drop-shadow(0 3px 5px rgba(0,0,0,0.12))',
                touchAction: 'none'
              }}
            >
              {renderBlockSVG(piece.type, piece.width, piece.height, piece.color, false)}
            </div>
          );
        })}
      </div>

      {/* Título do Monumento */}
      <h3 style={{ fontSize: '1rem', fontWeight: 700, margin: '0 0 10px 0', color: 'var(--color-text-dark)', textAlign: 'center' }}>
        Desafio: **{currentMonument.name}**
      </h3>

      {/* Botões do Jogo */}
      <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', marginTop: 'auto', padding: '10px 0' }}>
        <button 
          className="btn btn-outline"
          onClick={initializeMonument}
          style={{ flex: 1, maxWidth: '160px', padding: '9px 12px', fontSize: '0.82rem' }}
        >
          <RotateCcw size={15} />
          Reiniciar
        </button>
        {activeMonuments.length > 1 && (
          <button 
            className="btn btn-blue"
            onClick={handleNextMonument}
            style={{ flex: 1, maxWidth: '160px', padding: '9px 12px', fontSize: '0.82rem', backgroundColor: 'var(--color-terracotta)', border: 'none' }}
          >
            Próximo Desafio
          </button>
        )}
      </div>

      {/* Modal de Vitória */}
      {isWon && (
        <div className="modal-overlay">
          <div className="victory-modal" style={{ border: '4px solid var(--color-terracotta)', padding: '20px' }}>
            <h3 className="victory-title" style={{ color: 'var(--color-terracotta-dark)', fontSize: '1.6rem' }}>
              <Sparkles size={22} style={{ color: 'var(--color-terracotta)' }} fill="var(--color-terracotta)" />
              Montagem Completa!
              <Sparkles size={22} style={{ color: 'var(--color-terracotta)' }} fill="var(--color-terracotta)" />
            </h3>
            
            {/* Estrelas */}
            <div className="victory-stars" style={{ margin: '10px 0' }}>
              {[1, 2, 3].map((starNum) => {
                const isLit = starNum <= getVictoryStars();
                return (
                  <Star 
                    key={starNum} 
                    className={`star-icon ${isLit ? '' : 'empty'}`}
                    style={{ color: 'var(--color-terracotta)', fill: isLit ? 'var(--color-terracotta)' : 'none', width: '28px', height: '28px' }}
                  />
                );
              })}
            </div>

            <div className="victory-stats" style={{ padding: '10px', fontSize: '0.88rem' }}>
              <div className="victory-stat-row">
                <span>Construção:</span>
                <span className="victory-stat-val" style={{ color: 'var(--color-terracotta-dark)' }}>
                  {currentMonument.name}
                </span>
              </div>
              <div className="victory-stat-row">
                <span>Estilo:</span>
                <span className="victory-stat-val">
                  {mode === 'bible' ? 'Bíblico' : mode === 'pedagogic' ? 'Pedagógico' : 'Números'}
                </span>
              </div>
              <div className="victory-stat-row">
                <span>Movimentos Totais:</span>
                <span className="victory-stat-val">{moves}</span>
              </div>
              <div className="victory-stat-row">
                <span>Melhor Recorde:</span>
                <span className="victory-stat-val">{bestScore}</span>
              </div>
            </div>

            {/* Balão de História do Personagem / Lição */}
            <div className="educational-bubble" style={{ border: '3px solid var(--color-terracotta)', backgroundColor: 'var(--color-sand-light)', marginBottom: '14px', textAlign: 'left', padding: '10px' }}>
              <div className="educational-bubble-icon" style={{ backgroundColor: 'var(--color-terracotta)', color: 'white', width: '28px', height: '28px' }}>
                <Sparkles size={14} />
              </div>
              <div>
                <h4 style={{ margin: '0 0 2px 0', fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-text-dark)' }}>
                  História da Construção:
                </h4>
                <p className="educational-bubble-text" style={{ fontSize: '0.78rem', lineHeight: 1.25 }}>{currentMonument.fact}</p>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <button 
                className="btn" 
                onClick={handleNextMonument}
                style={{ width: '100%', backgroundColor: 'var(--color-terracotta)', color: 'white', padding: '10px 16px', fontSize: '0.9rem' }}
              >
                <CheckCircle2 size={16} />
                Próximo Desafio
              </button>
              <button 
                className="btn btn-outline" 
                onClick={initializeMonument}
                style={{ width: '100%', padding: '10px 16px', fontSize: '0.9rem' }}
              >
                Montar Novamente
              </button>
              <button 
                className="btn btn-outline" 
                onClick={onBack}
                style={{ width: '100%', padding: '10px 16px', fontSize: '0.9rem' }}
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
