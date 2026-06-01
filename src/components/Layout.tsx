import React from 'react';
import { Home, BookOpen, Star, Award } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  currentPage: string;
  onNavigate: (page: string) => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, currentPage, onNavigate }) => {
  return (
    <div className="app-container">
      {/* Cabeçalho do Aplicativo */}
      <header className="app-header">
        <h1 className="app-title" onClick={() => onNavigate('home')} style={{ cursor: 'pointer' }}>
          <BookOpen size={28} className="star-icon" style={{ color: 'var(--color-olive-dark)' }} />
          Bíblia<span>Play</span>
        </h1>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 700, fontSize: '0.9rem', color: 'var(--color-gold-dark)', backgroundColor: 'var(--color-gold-light)', padding: '4px 10px', borderRadius: '12px', border: '1.5px solid var(--color-gold)' }}>
          <Star size={16} fill="var(--color-gold)" style={{ color: 'var(--color-gold)' }} />
          <span>Pontos</span>
        </div>
      </header>

      {/* Área de Conteúdo */}
      <main className="content-area">
        {children}
      </main>

      {/* Rodapé de Navegação */}
      <footer className="app-footer">
        <button 
          className={`footer-btn ${currentPage === 'home' ? 'active' : ''}`}
          onClick={() => onNavigate('home')}
          aria-label="Ir para tela inicial"
        >
          <Home />
          <span>Início</span>
        </button>

        <button 
          className={`footer-btn ${currentPage === 'memory' ? 'active' : ''}`}
          onClick={() => onNavigate('memory')}
          aria-label="Jogar Jogo da Memória"
        >
          <Award />
          <span>Memória</span>
        </button>

        <button 
          className={`footer-btn ${['puzzle', 'word-search', 'blocks'].includes(currentPage) ? 'active' : ''}`}
          onClick={() => onNavigate('home')}
          aria-label="Ver outros jogos"
        >
          <Star />
          <span>Jogos</span>
        </button>
      </footer>
    </div>
  );
};
