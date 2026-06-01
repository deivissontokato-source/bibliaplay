# Plano de Implementação - Jogo de Caça-Palavras (WordSearchGame)

Este plano descreve o desenvolvimento completo do jogo **Caça-Palavras** (WordSearchGame) do **BíbliaPlay**. O jogo será totalmente integrado ao estado de modo global (`currentMode`) selecionado na Home, oferecendo uma experiência de alfabetização e lógica divertida para cada tema.

Para garantir estabilidade absoluta e facilidade de uso em dispositivos móveis (evitando bugs de arrastar comuns em navegadores de smartphones), o jogo adotará a mecânica de **Seleção de Duas Pontas (Início e Fim)**. A criança simplesmente toca na primeira letra e depois na última letra para selecionar a palavra inteira!

---

## 🎮 Conceito e Design do Jogo

### 1. Mecânica de Seleção (Primeira e Última Letras)
*   O tabuleiro exibe um grid de letras maiúsculas em círculos coloridos de "brinquedo".
*   **Como jogar**:
    1. A criança toca na **primeira letra** de uma palavra (ela ganha um realce fofo e pisca).
    2. Ela toca na **última letra** da palavra.
    3. O jogo valida automaticamente se a linha formada (horizontal, vertical ou diagonal direta) corresponde a uma palavra da lista!
    4. Se for correta: as letras são pintadas de forma permanente com uma cor vibrante pastel e a palavra é marcada como riscada na lista, disparando confetes na tela e abrindo o fato pedagógico.
    5. Se for incorreta: o realce se desfaz com uma sutil animação de balanço.

### 2. Tamanhos do Quadro por Dificuldade
*   **Fácil**: Grade 6x6. Palavras curtas (3 a 5 letras), dispostas **apenas na horizontal e vertical direta** (esquerda para direita e cima para baixo). Perfeito para crianças na fase inicial de alfabetização!
*   **Médio**: Grade 8x8. Palavras dispostas de forma direta.
*   **Difícil**: Grade 10x10. Palavras dispostas de forma direta e na diagonal simples descendente.

### 3. Integração com os 3 Estilos do App
*   **Estilo Bíblico (📚)**:
    *   Palavras bíblicas fofas: *JESUS, DEUS, ARCA, DAVI, DANIEL, JONAS, AMOR, FE*.
    *   Ao achar a palavra (ex: "JONAS"), exibe a curiosidade: *"Jonas orou de dentro do peixe gigante e Deus deu uma nova chance para ele obedecer!"*.
*   **Estilo Pedagógico (✏️)**:
    *   Palavras de animais e natureza: *GATO, MACA, SOL, FLOR, PEIXE, VIDA, AMIGO, ARVORE*.
    *   Ao achar a palavra (ex: "SOL"), exibe curiosidades científicas de forma infantil.
*   **Conhecer Números (🔢)**:
    *   Palavras do nome dos números por extenso: *UM, DOIS, TRES, QUATRO, CINCO, SEIS, SETE, OITO*.
    *   Ao achar a palavra (ex: "TRES"), exibe a contagem e mini-estrelinhas ⭐⭐⭐ no balão, ensinando a associar a grafia escrita por extenso ao valor numérico!

---

## 🛠️ Alterações Propostas

### 1. Criação do Componente do Caça-Palavras
#### [NEW] [WordSearchGame.tsx](file:///f:/Projects/Jogos/bibliaplay/src/games/word-search/WordSearchGame.tsx)
*   **Estrutura de Dados das Palavras**:
    *   Lista de palavras com seus fatos e curiosidades baseadas no `mode` atual.
*   **Algoritmo do Tabuleiro**:
    *   Função de geração dinâmica do grid (`generateGrid`):
        1. Preenche a matriz com células vazias.
        2. Tenta inserir as palavras sorteadas de forma aleatória nas posições corretas (horizontal/vertical) sem se sobrepor incorretamente.
        3. Preenche as células restantes com letras aleatórias do alfabeto.
*   **Estados de Jogo**:
    *   `grid`: Matriz de letras `char[][]`.
    *   `words`: Lista de palavras da partida, acompanhadas pelo seu estado (`found: boolean`).
    *   `selectedStart`: Coordenada `{ r, c }` da primeira letra clicada.
    *   `foundPaths`: Lista das coordenadas selecionadas que já formaram palavras corretas (para pintá-las com realces coloridos e alegres).
    *   `isWon`: Booleano que indica se todas as palavras foram encontradas.
*   **Efeitos de Vitória**: Confete triunfante, classificação de estrelas e salvamento de recorde de tempo no `localStorage`.

### 2. Estilos no CSS
#### [MODIFY] [index.css](file:///f:/Projects/Jogos/bibliaplay/src/index.css)
*   Estilos para o quadro de letras (`.wordsearch-grid`), com colunas dinâmicas dependendo do grid (6, 8 ou 10 colunas).
*   Estilos para a célula de letra individual (`.wordsearch-cell`):
    *   Bolinha tátil redonda com fundo branco, borda grossa e sombras.
    *   Efeito hover com pulsação e brilho dourado ao selecionar (`.wordsearch-cell.selected`).
    *   Destaques em cores pastéis vibrantes para as palavras já encontradas (`.wordsearch-cell.found`).
*   Estilos para a lista de palavras guia na lateral ou rodapé (`.wordsearch-list` e `.wordsearch-word`).

### 3. Ajuste de Rota do App
#### [MODIFY] [App.tsx](file:///f:/Projects/Jogos/bibliaplay/src/App.tsx)
*   Passar a propriedade `mode={currentMode}` para o componente na navegação do switch-case:
    ```tsx
    case 'word-search':
      return <WordSearchGame mode={currentMode} onBack={() => setCurrentPage('home')} />;
    ```

---

## 🔍 Plano de Verificação

### Testes Manuais
1. **Geração Dinâmica do Quadro**: Iniciar o jogo no modo Fácil (grade 6x6) e verificar se as palavras são encaixadas perfeitamente e as letras restantes são preenchidas.
2. **Seleção de Palavras**: Clicar na primeira letra, ver o realce, e clicar na última letra. Validar se a palavra inteira é selecionada e se é marcada como correta.
3. **Modal de Vitória**: Encontrar todas as palavras, verificar a explosão de confete e o surgimento do modal de parabéns.
4. **Build TypeScript**: Executar `npm run build` no terminal para garantir que não há erros de tipagem.
