import React from 'react';
import { Construction, ArrowLeft, Sparkles } from 'lucide-react';

interface ComingSoonProps {
  gameName: string;
  gameIcon: React.ReactNode;
  onBack: () => void;
}

export const ComingSoon: React.FC<ComingSoonProps> = ({ gameName, gameIcon, onBack }) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '24px 10px', flex: 1 }}>
      {/* Círculo do Ícone do Jogo */}
      <div style={{ 
        width: '90px', 
        height: '90px', 
        borderRadius: '24px', 
        backgroundColor: 'var(--color-sand)', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center', 
        marginBottom: '20px',
        border: '3px solid var(--color-sand-dark)',
        boxShadow: 'var(--shadow-sm)'
      }}>
        {gameIcon}
      </div>

      {/* Título do Jogo */}
      <h2 style={{ fontSize: '1.6rem', fontWeight: 700, margin: '0 0 10px 0', color: 'var(--color-text-dark)' }}>
        {gameName}
      </h2>

      {/* Badge de "Em breve" */}
      <div style={{ 
        display: 'inline-flex', 
        alignItems: 'center', 
        gap: '6px', 
        backgroundColor: 'var(--color-gold-light)', 
        color: 'var(--color-gold-dark)', 
        padding: '6px 16px', 
        borderRadius: '20px', 
        fontWeight: 700, 
        fontSize: '0.85rem',
        border: '2px solid var(--color-gold)',
        marginBottom: '24px',
        animation: 'pulse-light 2s infinite ease-in-out'
      }}>
        <Sparkles size={16} fill="var(--color-gold)" />
        <span>Novidade em breve!</span>
      </div>

      {/* Caixa de Texto Simpática */}
      <div style={{ 
        backgroundColor: 'white', 
        border: '3px solid var(--color-sand)', 
        borderRadius: '24px', 
        padding: '20px', 
        maxWidth: '320px', 
        marginBottom: '30px',
        boxShadow: 'var(--shadow-sm)'
      }}>
        <Construction size={40} style={{ color: 'var(--color-terracotta)', marginBottom: '12px' }} />
        <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--color-text-light)', lineHeight: 1.4, fontWeight: 600 }}>
          Estamos preparando um minijogo bíblico incrível e super divertido com pecinhas e histórias de fé! Volte logo para jogar!
        </p>
      </div>

      {/* Botão de Voltar */}
      <button 
        className="btn btn-olive" 
        onClick={onBack}
        style={{ padding: '10px 20px', fontSize: '0.9rem' }}
      >
        <ArrowLeft size={18} />
        Voltar ao Início
      </button>
    </div>
  );
};
