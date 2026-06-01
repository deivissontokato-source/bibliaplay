import { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { MemoryGame } from './games/memory/MemoryGame';
import { PuzzleGame } from './games/puzzle/PuzzleGame';
import { WordSearchGame } from './games/word-search/WordSearchGame';
import { BlocksGame } from './games/blocks/BlocksGame';
import { 
  Award, 
  LayoutGrid, 
  Search, 
  Layers, 
  Sparkles,
  Trophy,
  Star,
  BookOpen,
  Smile
} from 'lucide-react';
import { bibleAvatarsData, iconMap } from './data/memoryCards';
import type { BibleAvatarType } from './data/memoryCards';

type Page = 'home' | 'memory' | 'puzzle' | 'word-search' | 'blocks';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [currentMode, setCurrentMode] = useState<'bible' | 'pedagogic' | 'numbers'>('bible');
  const [selectedCategory, setSelectedCategory] = useState<'origins' | 'royals' | 'prophets' | 'followers'>('origins');
  const [selectedAvatar, setSelectedAvatar] = useState<BibleAvatarType | null>(null);

  const [bestEasy, setBestEasy] = useState<string | null>(null);
  const [bestMedium, setBestMedium] = useState<string | null>(null);
  const [bestHard, setBestHard] = useState<string | null>(null);
  const [totalPoints, setTotalPoints] = useState<number>(0);

  // Atualiza os recordes na home sempre que o usuário voltar para ela ou mudar de modo
  useEffect(() => {
    if (currentPage === 'home') {
      setBestEasy(localStorage.getItem(`bibliaPlay_memory_best_${currentMode}_easy`));
      setBestMedium(localStorage.getItem(`bibliaPlay_memory_best_${currentMode}_medium`));
      setBestHard(localStorage.getItem(`bibliaPlay_memory_best_${currentMode}_hard`));
      
      const points = localStorage.getItem('bibliaPlay_total_points');
      setTotalPoints(points ? parseInt(points, 10) : 0);
    }
  }, [currentPage, currentMode]);

  const handleNavigate = (page: string) => {
    setCurrentPage(page as Page);
  };

  // Determina os textos e cores do banner de boas-vindas conforme o estilo de jogo ativo
  const getBannerContent = () => {
    switch (currentMode) {
      case 'pedagogic':
        return {
          title: "Estilo Pedagógico! ✏️",
          desc: "Escolha um jogo e vamos descobrir curiosidades incríveis sobre as cores, os animais, as frutas e muito mais!",
          colorLight: 'var(--color-blue-light)',
          colorBorder: 'var(--color-blue)',
          colorDark: 'var(--color-blue-dark)'
        };
      case 'numbers':
        return {
          title: "Conhecer Números! 🔢",
          desc: "Escolha um jogo e vamos nos divertir contando estrelas e aprendendo curiosidades super legais sobre os números!",
          colorLight: 'var(--color-gold-light)',
          colorBorder: 'var(--color-gold)',
          colorDark: 'var(--color-gold-dark)'
        };
      case 'bible':
      default:
        return {
          title: "Olá, Amiguinho! 👋",
          desc: "Escolha um jogo bíblico super divertido abaixo e vamos brincar juntos enquanto aprendemos histórias incríveis da Bíblia!",
          colorLight: 'var(--color-olive-light)',
          colorBorder: 'var(--color-olive)',
          colorDark: 'var(--color-olive-dark)'
        };
    }
  };

  const banner = getBannerContent();

  // Renderiza o jogo selecionado ou a Home
  const renderContent = () => {
    switch (currentPage) {
      case 'memory':
        return <MemoryGame mode={currentMode} onBackToHome={() => setCurrentPage('home')} />;
      case 'puzzle':
        return <PuzzleGame mode={currentMode} onBack={() => setCurrentPage('home')} />;
      case 'word-search':
        return <WordSearchGame mode={currentMode} onBack={() => setCurrentPage('home')} />;
      case 'blocks':
        return <BlocksGame mode={currentMode} onBack={() => setCurrentPage('home')} />;
      case 'home':
      default:
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            
            {/* Seletor Global de Modo de Aprendizado */}
            <div className="mode-selector-container">
              <button 
                className={`mode-selector-btn ${currentMode === 'bible' ? 'active-bible' : ''}`}
                onClick={() => setCurrentMode('bible')}
              >
                <BookOpen size={18} />
                <span>Estilo Bíblico</span>
              </button>
              <button 
                className={`mode-selector-btn ${currentMode === 'pedagogic' ? 'active-pedagogic' : ''}`}
                onClick={() => setCurrentMode('pedagogic')}
              >
                <Layers size={18} />
                <span>Pedagógico</span>
              </button>
              <button 
                className={`mode-selector-btn ${currentMode === 'numbers' ? 'active-numbers' : ''}`}
                onClick={() => setCurrentMode('numbers')}
              >
                <Sparkles size={18} />
                <span>Números</span>
              </button>
            </div>

            {/* Banner de Boas-Vindas Dinâmico */}
            <div style={{ 
              backgroundColor: banner.colorLight, 
              borderRadius: '24px', 
              padding: '20px', 
              border: `3px solid ${banner.colorBorder}`,
              textAlign: 'center',
              boxShadow: 'var(--shadow-sm)',
              position: 'relative',
              overflow: 'hidden',
              transition: 'all 0.3s ease'
            }}>
              <div style={{ position: 'absolute', top: '-10px', right: '-10px', opacity: 0.15 }}>
                <Sparkles size={100} style={{ color: banner.colorBorder }} />
              </div>
              
              <h2 style={{ fontSize: '1.4rem', fontWeight: 700, margin: '0 0 6px 0', color: banner.colorDark }}>
                {banner.title}
              </h2>
              <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--color-text-dark)', fontWeight: 600, lineHeight: 1.35 }}>
                {banner.desc}
              </p>
            </div>

            {/* Painel de Pontuação Acumulada */}
            {totalPoints > 0 && (
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                gap: '8px', 
                backgroundColor: 'var(--color-gold-light)', 
                border: '2px solid var(--color-gold)', 
                borderRadius: '16px', 
                padding: '8px 16px',
                fontWeight: 700,
                color: 'var(--color-gold-dark)',
                fontSize: '0.95rem'
              }}>
                <Star size={18} fill="var(--color-gold)" style={{ color: 'var(--color-gold)' }} />
                <span>Você já conquistou {totalPoints} pontos de aprendizado!</span>
              </div>
            )}

            {/* Menu de Avatares Bíblicos (Apenas se o estilo for Bíblico) */}
            {currentMode === 'bible' && (
              <div className="avatars-section">
                <div className="avatars-section-header">
                  <Smile size={18} style={{ color: 'var(--color-olive)' }} />
                  <h3 className="avatars-section-title">Amiguinhos da Bíblia (Toque para ouvir!) 👋</h3>
                </div>

                {/* Filtro de Categorias */}
                <div className="avatar-category-selector">
                  <button 
                    className={`category-btn ${selectedCategory === 'origins' ? 'active-origins' : ''}`}
                    onClick={() => setSelectedCategory('origins')}
                  >
                    🌱 Origens
                  </button>
                  <button 
                    className={`category-btn ${selectedCategory === 'royals' ? 'active-royals' : ''}`}
                    onClick={() => setSelectedCategory('royals')}
                  >
                    👑 Reis
                  </button>
                  <button 
                    className={`category-btn ${selectedCategory === 'prophets' ? 'active-prophets' : ''}`}
                    onClick={() => setSelectedCategory('prophets')}
                  >
                    📢 Profetas
                  </button>
                  <button 
                    className={`category-btn ${selectedCategory === 'followers' ? 'active-followers' : ''}`}
                    onClick={() => setSelectedCategory('followers')}
                  >
                    ☀️ Seguidores
                  </button>
                </div>

                <div className="avatars-carousel">
                  {bibleAvatarsData
                    .filter((avatar) => avatar.category === selectedCategory)
                    .map((avatar) => {
                      const IconComponent = iconMap[avatar.iconName];
                      return (
                        <div 
                          key={avatar.id} 
                          className="avatar-card"
                          onClick={() => setSelectedAvatar(avatar)}
                        >
                          <div 
                            className="avatar-circle" 
                            style={{ backgroundColor: avatar.color }}
                          >
                            {avatar.imagePath ? (
                              <img src={avatar.imagePath} alt={avatar.name} />
                            ) : (
                              IconComponent && <IconComponent size={26} />
                            )}
                          </div>
                          <span className="avatar-name">{avatar.name}</span>
                        </div>
                      );
                    })}
                </div>
              </div>
            )}

            {/* Grid dos Jogos */}
            <div className="games-grid">
              {/* Jogo da Memória */}
              <div className="game-card" onClick={() => setCurrentPage('memory')}>
                <div className="game-card-icon" style={{ backgroundColor: 'var(--color-olive)' }}>
                  <Award size={34} />
                </div>
                <div className="game-card-info">
                  <h3 className="game-card-title">Jogo da Memória</h3>
                  <p className="game-card-desc">
                    {currentMode === 'bible' && 'Encontre os pares bíblicos e aprenda as histórias maravilhosas!'}
                    {currentMode === 'pedagogic' && 'Combine cores e elementos da natureza com curiosidades super legais!'}
                    {currentMode === 'numbers' && 'Aprenda a contar e se divirta com números gigantes e estrelas de ouro!'}
                  </p>
                </div>
                {bestEasy && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '3px', fontSize: '0.75rem', fontWeight: 700, color: 'var(--color-gold-dark)', marginTop: '4px' }}>
                    <Trophy size={12} fill="var(--color-gold)" />
                    <span>Concluído</span>
                  </div>
                )}
              </div>

              {/* Quebra-Cabeça */}
              <div className="game-card" onClick={() => setCurrentPage('puzzle')}>
                <div className="game-card-icon" style={{ backgroundColor: 'var(--color-blue)' }}>
                  <LayoutGrid size={32} />
                </div>
                <div className="game-card-info">
                  <h3 className="game-card-title">Quebra-Cabeça</h3>
                  <p className="game-card-desc">Monte lindas imagens juntando cada pecinha colorida no lugar certo!</p>
                </div>
              </div>

              {/* Caça-Palavras */}
              <div className="game-card" onClick={() => setCurrentPage('word-search')}>
                <div className="game-card-icon" style={{ backgroundColor: 'var(--color-gold)' }}>
                  <Search size={32} style={{ color: 'white' }} />
                </div>
                <div className="game-card-info">
                  <h3 className="game-card-title">Caça-Palavras</h3>
                  <p className="game-card-desc">Procure nomes importantes e palavras secretas escondidas no quadro!</p>
                </div>
              </div>

              {/* Montar Blocos */}
              <div className="game-card" onClick={() => setCurrentPage('blocks')}>
                <div className="game-card-icon" style={{ backgroundColor: 'var(--color-terracotta)' }}>
                  <Layers size={32} />
                </div>
                <div className="game-card-info">
                  <h3 className="game-card-title">Montar Blocos</h3>
                  <p className="game-card-desc">Empilhe blocos divertidos e construa monumentos e casinhas incríveis!</p>
                </div>
              </div>
            </div>

            {/* Painel de Melhores Resultados / Conquistas */}
            <div style={{ 
              backgroundColor: 'white', 
              border: '3px solid var(--color-sand)', 
              borderRadius: '24px', 
              padding: '16px',
              marginTop: '10px'
            }}>
              <h3 style={{ fontSize: '1rem', fontWeight: 700, margin: '0 0 12px 0', color: 'var(--color-text-dark)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Trophy size={18} style={{ color: 'var(--color-gold)' }} />
                Recordes (Estilo {currentMode === 'bible' ? 'Bíblico' : currentMode === 'pedagogic' ? 'Pedagógico' : 'Números'})
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', fontWeight: 600, borderBottom: '1px solid var(--color-sand)', paddingBottom: '6px' }}>
                  <span style={{ color: 'var(--color-text-light)' }}>Nível Fácil (8 cartas):</span>
                  <span style={{ fontWeight: 700, color: 'var(--color-olive-dark)' }}>
                    {bestEasy ? `${bestEasy} jogadas` : 'Ainda não jogou'}
                  </span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', fontWeight: 600, borderBottom: '1px solid var(--color-sand)', paddingBottom: '6px' }}>
                  <span style={{ color: 'var(--color-text-light)' }}>Nível Médio (12 cartas):</span>
                  <span style={{ fontWeight: 700, color: 'var(--color-olive-dark)' }}>
                    {bestMedium ? `${bestMedium} jogadas` : 'Ainda não jogou'}
                  </span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', fontWeight: 600 }}>
                  <span style={{ color: 'var(--color-text-light)' }}>Nível Difícil (16 cartas):</span>
                  <span style={{ fontWeight: 700, color: 'var(--color-olive-dark)' }}>
                    {bestHard ? `${bestHard} jogadas` : 'Ainda não jogou'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <Layout currentPage={currentPage} onNavigate={handleNavigate}>
      {renderContent()}

      {/* Modal Lúdico de Diálogo do Personagem Bíblico */}
      {selectedAvatar && (
        <div className="character-dialog-overlay" onClick={() => setSelectedAvatar(null)}>
          <div className="character-dialog-box" onClick={(e) => e.stopPropagation()}>
            <div 
              className="character-avatar-large" 
              style={{ backgroundColor: selectedAvatar.color }}
            >
              {selectedAvatar.imagePath ? (
                <img src={selectedAvatar.imagePath} alt={selectedAvatar.name} />
              ) : (
                (() => {
                  const IconComponent = iconMap[selectedAvatar.iconName];
                  return IconComponent ? <IconComponent size={42} /> : null;
                })()
              )}
            </div>
            
            <h3 className="character-dialog-title">{selectedAvatar.name}</h3>
            <p className="character-dialog-desc">{selectedAvatar.description}</p>
            
            <div className="character-dialog-bubble">
              <p className="character-dialog-story">"{selectedAvatar.story}"</p>
            </div>
            
            <button 
              className="btn btn-olive" 
              style={{ width: '100%', backgroundColor: selectedAvatar.color, border: 'none', boxShadow: 'none', color: 'white' }}
              onClick={() => setSelectedAvatar(null)}
            >
              Que legal! 🌟
            </button>
          </div>
        </div>
      )}
    </Layout>
  );
}

export default App;
