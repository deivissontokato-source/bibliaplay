import { 
  Ship, 
  Shield, 
  Swords, 
  Waves, 
  Fish, 
  Sun, 
  Heart,
  Smile,
  Cat,
  Apple,
  Trees,
  Bird,
  Flower,
  Leaf,
  Sparkles,
  BookOpen,
  Users,
  Compass,
  HelpCircle
} from 'lucide-react';

export interface MemoryCardType {
  id: string;
  name: string;
  iconName: string;
  imagePath?: string; // Opcional, para carregar ilustração infantil
  color: string;
  fact: string;
}

export interface BibleAvatarType {
  id: string;
  name: string;
  iconName: string;
  imagePath?: string; // Opcional, com fallback automático para ícone se não houver ilustração
  category: 'origins' | 'royals' | 'prophets' | 'followers';
  color: string;
  description: string;
  story: string;
}

// 1. ESTILO BÍBLICO (Cartas de Histórias da Fé - Banco de dados massivo de 33 heróis)
export const bibleCardsData: MemoryCardType[] = [
  {
    id: 'arca',
    name: 'Arca de Noé',
    iconName: 'Ship',
    imagePath: '/avatars/noe.png',
    color: '#7EA8BE', // Azul Céu
    fact: 'A Arca de Noé salvou os animais! Deus colocou um lindo arco-íris no céu como uma promessa de amor.'
  },
  {
    id: 'davi',
    name: 'Davi',
    iconName: 'Shield',
    imagePath: '/avatars/davi.png',
    color: '#7F9C67', // Verde Oliva
    fact: 'Davi era um pequeno pastor de ovelhas muito corajoso que confiava em Deus e venceu o gigante!'
  },
  {
    id: 'golias',
    name: 'Golias',
    iconName: 'Swords',
    imagePath: '/avatars/golias.png',
    color: '#D78A76', // Terracota
    fact: 'Golias era um gigante muito forte, mas Davi mostrou que com a ajuda de Deus, nenhum problema é grande demais.'
  },
  {
    id: 'moises',
    name: 'Moisés',
    iconName: 'Waves',
    imagePath: '/avatars/moises.png',
    color: '#5C8CA6', // Azul Escuro
    fact: 'Deus usou Moisés para abrir o Mar Vermelho, abrindo um caminho sequinho para o Seu povo passar!'
  },
  {
    id: 'daniel',
    name: 'Daniel',
    iconName: 'Smile',
    imagePath: '/avatars/daniel.png',
    color: '#E5B842', // Dourado
    fact: 'Daniel orou a Deus e Ele enviou um anjo para fechar a boca dos leões. Daniel ficou são e salvo!'
  },
  {
    id: 'jonas',
    name: 'Jonas',
    iconName: 'Fish',
    imagePath: '/avatars/jonas.png',
    color: '#7EA8BE', // Azul Claro
    fact: 'Um grande peixe engoliu Jonas! Ele orou a Deus lá de dentro do peixe, que depois o deixou na praia.'
  },
  {
    id: 'jesus',
    name: 'Jesus',
    iconName: 'Sun',
    imagePath: '/avatars/jesus.png',
    color: '#E5B842', // Dourado
    fact: 'Jesus é o Filho de Deus! Ele é a luz do mundo, nos ama muito e é o nosso melhor amigo para sempre.'
  },
  {
    id: 'ovelha',
    name: 'Ovelhinha',
    iconName: 'Heart',
    imagePath: '/avatars/ovelha.png',
    color: '#D78A76', // Terracota
    fact: 'Jesus é o Bom Pastor! Ele ama cada ovelhinha e cuida de nós com muito carinho para nunca nos perdermos.'
  },
  {
    id: 'adao',
    name: 'Adão',
    iconName: 'Leaf',
    imagePath: '/avatars/adao.png',
    color: '#7F9C67', // Verde
    fact: 'Adão foi o primeiro homem criado por Deus no lindo Jardim do Éden e deu nomes a todos os animais!'
  },
  {
    id: 'eva',
    name: 'Eva',
    iconName: 'Sparkles',
    imagePath: '/avatars/eva.png',
    color: '#D78A76', // Rosa
    fact: 'Eva foi a primeira mulher no Éden. Ela e Adão aprenderam a sempre ouvir os conselhos do Papai do Céu!'
  },
  {
    id: 'abraao',
    name: 'Abraão',
    iconName: 'Compass',
    imagePath: '/avatars/abraao.png',
    color: '#E5B842', // Dourado
    fact: 'Deus prometeu a Abraão que sua família seria tão numerosa quanto as estrelas no céu! Ele é o pai da fé.'
  },
  {
    id: 'isaque',
    name: 'Isaque',
    iconName: 'Smile',
    imagePath: '/avatars/isaque.png',
    color: '#7EA8BE', // Azul Claro
    fact: 'Isaque foi o filho prometido a Abraão e Sara em sua velhice, mostrando que para Deus nada é impossível!'
  },
  {
    id: 'jaco',
    name: 'Jacó',
    iconName: 'Users',
    imagePath: '/avatars/jaco.png',
    color: '#7F9C67', // Verde Oliva
    fact: 'Deus mudou o nome de Jacó para Israel e ele foi o pai de 12 tribos, ensinando a buscar sempre o perdão.'
  },
  {
    id: 'esau',
    name: 'Esaú',
    iconName: 'Heart',
    imagePath: '/avatars/esau.png',
    color: '#D78A76', // Terracota
    fact: 'Esaú era irmão gêmeo de Jacó e um forte caçador. Ele ensinou a perdoar e abraçar a família com amor.'
  },
  {
    id: 'ismael',
    name: 'Ismael',
    iconName: 'Waves',
    imagePath: '/avatars/ismael.png',
    color: '#5C8CA6', // Azul Escuro
    fact: 'Deus cuidou de Ismael no deserto árido, ouvindo o seu choro e abrindo uma fonte de água fresquinha!'
  },
  {
    id: 'salomao',
    name: 'Salomão',
    iconName: 'BookOpen',
    imagePath: '/avatars/salomao.png',
    color: '#E5B842', // Dourado
    fact: 'O rei Salomão pediu sabedoria a Deus para guiar o povo com justiça e escreveu muitos provérbios bonitos!'
  },
  {
    id: 'pedro',
    name: 'Pedro',
    iconName: 'Fish',
    color: '#7EA8BE',
    fact: 'Pedro era um pescador de peixes que se tornou "pescador de homens" a convite de Jesus para espalhar a fé!'
  },
  {
    id: 'joao',
    name: 'João',
    iconName: 'Heart',
    color: '#D78A76',
    fact: 'João era o apóstolo conhecido por ensinar que amar a Deus e amar ao próximo é a coisa mais importante do mundo!'
  },
  {
    id: 'paulo',
    name: 'Paulo',
    iconName: 'Compass',
    color: '#5C8CA6',
    fact: 'Paulo viajou por muitos países abrindo igrejas e escrevendo cartas cheias de esperança e coragem sobre Jesus!'
  },
  {
    id: 'isaias',
    name: 'Isaías',
    iconName: 'Sun',
    color: '#E5B842',
    fact: 'Isaías foi o grande profeta que revelou que o Salvador viria como um bebê chamado Emanuel: "Deus conosco"!'
  },
  {
    id: 'jeremias',
    name: 'Jeremias',
    iconName: 'BookOpen',
    color: '#D78A76',
    fact: 'Jeremias ensinou que o Papai do Céu tem planos cheios de esperança, alegria e um lindo futuro para nós!'
  },
  {
    id: 'amos',
    name: 'Amós',
    iconName: 'Shield',
    color: '#7F9C67',
    fact: 'O profeta Amós ensinou que ajudar a quem mais precisa e agir com bondade e justiça agrada muito a Deus!'
  },
  {
    id: 'obadias',
    name: 'Obadias',
    iconName: 'Smile',
    color: '#7EA8BE',
    fact: 'Obadias ensinou que o orgulho machuca as pessoas, e que ser humilde e amigo nas horas difíceis é o melhor!'
  },
  // NOVOS CARD APÓSTOLOS PARCEIROS
  {
    id: 'andre',
    name: 'André',
    iconName: 'Fish',
    color: '#7F9C67',
    fact: 'André foi o apóstolo que levou o garotinho dos cinco pães e dois peixes até Jesus, vendo o milagre acontecer!'
  },
  {
    id: 'tiagomaior',
    name: 'Tiago Maior',
    iconName: 'Compass',
    color: '#D78A76',
    fact: 'Tiago e seu irmão João eram cheios de energia! Eles usaram toda essa garra para falar de Jesus com coragem!'
  },
  {
    id: 'filipe',
    name: 'Filipe',
    iconName: 'Smile',
    color: '#E5B842',
    fact: 'Filipe ficou tão feliz ao conhecer Jesus que correu contar ao amigo Natanael: "Vem e vê as coisas lindas de Deus!"'
  },
  {
    id: 'bartolomeu',
    name: 'Bartolomeu',
    iconName: 'Heart',
    color: '#7F9C67',
    fact: 'Bartolomeu (Natanael) aprendeu que Jesus sabe tudo sobre nós e nos ama exatamente como somos!'
  },
  {
    id: 'tome',
    name: 'Tomé',
    iconName: 'HelpCircle',
    color: '#5C8CA6',
    fact: 'Tomé aprendeu com muito carinho que acreditar com o coração e ter fé nos traz uma felicidade muito especial!'
  },
  {
    id: 'mateus',
    name: 'Mateus',
    iconName: 'BookOpen',
    color: '#E5B842',
    fact: 'Mateus era um cobrador de contas, mas deixou tudo para seguir Jesus e escrever um lindo livro sobre Sua vida!'
  },
  {
    id: 'tiagomenor',
    name: 'Tiago Menor',
    iconName: 'Shield',
    color: '#7EA8BE',
    fact: 'Tiago Menor ajudava os outros apóstolos com muita humildade. Ele ensinou que ajudar em silêncio agrada a Deus!'
  },
  {
    id: 'tadeu',
    name: 'Tadeu',
    iconName: 'Heart',
    color: '#D78A76',
    fact: 'Tadeu adorava fazer perguntas para Jesus para aprender mais. Perguntar com humildade nos ajuda a crescer!'
  },
  {
    id: 'simao',
    name: 'Simão Zelote',
    iconName: 'Compass',
    color: '#7F9C67',
    fact: 'Simão Zelote era muito entusiasmado. Ele descobriu que o maior Reino de todos é a paz e a amizade no coração!'
  },
  {
    id: 'matias',
    name: 'Matias',
    iconName: 'Sparkles',
    color: '#7EA8BE',
    fact: 'Matias foi o apóstolo escolhido para completar os 12! Ele viajou alegre contando a todos que Jesus está vivo!'
  }
];

// 2. ESTILO PEDAGÓGICO (Cores, Frutas e Natureza)
export const pedagogicCardsData: MemoryCardType[] = [
  {
    id: 'gato',
    name: 'Gato',
    iconName: 'Cat',
    color: '#D78A76', // Terracota
    fact: 'Os gatinhos usam seus bigodes super sensíveis para sentir o espaço ao redor e são excelentes saltadores!'
  },
  {
    id: 'maca',
    name: 'Maçã',
    iconName: 'Apple',
    color: '#E5B842', // Dourado
    fact: 'A maçã é uma fruta deliciosa e muito saudável! Ela nos dá muita energia para brincar o dia todo.'
  },
  {
    id: 'arvore',
    name: 'Árvore',
    iconName: 'Trees',
    color: '#7F9C67', // Verde Oliva
    fact: 'As árvores limpam o ar que respiramos e nos dão sombras bem fresquinhas para descansar!'
  },
  {
    id: 'passaro',
    name: 'Pássaro',
    iconName: 'Bird',
    color: '#7EA8BE', // Azul Céu
    fact: 'Os pássaros têm ossos muito leves e ocos, o que ajuda eles a voarem bem alto e livremente no céu!'
  },
  {
    id: 'flor',
    name: 'Flor',
    iconName: 'Flower',
    color: '#D78A76', // Terracota
    fact: 'As flores usam suas pétalas coloridas e perfume docinho para atrair abelhinhas que fazem o mel!'
  },
  {
    id: 'peixe',
    name: 'Peixe',
    iconName: 'Fish',
    color: '#5C8CA6', // Azul Escuro
    fact: 'Os peixinhos respiram embaixo d\'água e dormem de olhos abertos porque não têm pálpebras!'
  },
  {
    id: 'sol',
    name: 'Sol',
    iconName: 'Sun',
    color: '#E5B842', // Dourado
    fact: 'O Sol é uma estrela gigante! Ele aquece a nossa Terra e dá luz para as plantinhas crescerem.'
  },
  {
    id: 'coracao',
    name: 'Coração',
    iconName: 'Heart',
    color: '#7F9C67', // Verde
    fact: 'O coração bate bem forte quando corremos e representa o amor lindo que sentimos pela nossa família!'
  }
];

// 3. ESTILO CONHECER NÚMEROS (Contagem e Raciocínio)
export const numberCardsData: MemoryCardType[] = [
  {
    id: 'num1',
    name: 'Número 1',
    iconName: 'Smile',
    color: '#5C8CA6',
    fact: 'O número 1 representa o início! Existe apenas uma Lua brilhando no nosso céu à noite.'
  },
  {
    id: 'num2',
    name: 'Número 2',
    iconName: 'Smile',
    color: '#7F9C67',
    fact: 'Nós temos 2 olhos para ver as cores, 2 ouvidos para escutar música e 2 mãos para dar abraços!'
  },
  {
    id: 'num3',
    name: 'Número 3',
    iconName: 'Smile',
    color: '#D78A76',
    fact: 'O número 3 forma um triângulo! Um triângulo tem 3 lados e 3 pontas. O que você consegue desenhar com ele?'
  },
  {
    id: 'num4',
    name: 'Número 4',
    iconName: 'Smile',
    color: '#7EA8BE',
    fact: 'O ano tem 4 estações: Primavera (flores), Verão (sol), Outono (frutos) e Inverno (frio)!'
  },
  {
    id: 'num5',
    name: 'Número 5',
    iconName: 'Smile',
    color: '#E5B842',
    fact: 'Nós temos 5 dedinhos em cada mão e 5 dedinhos em cada pé. Vamos contar juntos levantando a mãozinha?'
  },
  {
    id: 'num6',
    name: 'Número 6',
    iconName: 'Smile',
    color: '#7F9C67',
    fact: 'As abelhas são pequenas engenheiras! Em suas colmeias, elas constroem favos hexagonais de 6 lados!'
  },
  {
    id: 'num7',
    name: 'Número 7',
    iconName: 'Smile',
    color: '#D78A76',
    fact: 'O lindo arco-íris que brilha depois da chuva tem exatamente 7 cores mágicas pintadas no céu!'
  },
  {
    id: 'num8',
    name: 'Número 8',
    iconName: 'Smile',
    color: '#5C8CA6',
    fact: 'Os polvos são animais incríveis e têm 8 braços fortes, chamados tentáculos, para nadar no mar!'
  }
];

// 4. BANCO DE DADOS DOS AVATARES DOS PERSONAGENS BÍBLICOS (Biblioteca massiva de 33 heróis categorizada)
export const bibleAvatarsData: BibleAvatarType[] = [
  // ORIGENS (origins)
  {
    id: 'adao',
    name: 'Adão',
    iconName: 'Leaf',
    imagePath: '/avatars/adao.png',
    category: 'origins',
    color: '#7F9C67', // Verde
    description: 'Primeiro Homem',
    story: 'Oi, amiguinho! Eu sou o Adão. Fui o primeiro homem criado por Deus no lindo Jardim do Éden! Ele me deu a tarefa de dar nomes a todos os animais e cuidar da bela criação com muito amor!'
  },
  {
    id: 'eva',
    name: 'Eva',
    iconName: 'Sparkles',
    imagePath: '/avatars/eva.png',
    category: 'origins',
    color: '#D78A76', // Rosa
    description: 'Primeira Mulher',
    story: 'Olá! Eu sou a Eva, a primeira mulher do mundo! Eu e Adão vivemos no lindo Jardim do Éden. Aprendi que ouvir e seguir sempre os conselhos amorosos de Deus nos enche de paz!'
  },
  {
    id: 'noe',
    name: 'Noé',
    iconName: 'Ship',
    imagePath: '/avatars/noe.png',
    category: 'origins',
    color: '#7EA8BE', // Azul Céu
    description: 'Construtor da Arca',
    story: 'Oi, amiguinho! Eu sou o Noé. Deus me pediu para construir uma arca gigante e salvar os animaizinhos do grande dilúvio. Aprendi que quando ouvimos e obedecemos a Deus, Ele nos protege com muito carinho!'
  },
  {
    id: 'abraao',
    name: 'Abraão',
    iconName: 'Compass',
    imagePath: '/avatars/abraao.png',
    category: 'origins',
    color: '#E5B842', // Dourado
    description: 'Pai da Fé',
    story: 'Olá! Eu sou o Abraão. Deus me pediu para ir para uma terra nova e prometeu que minha família seria tão numerosa quanto as estrelas no céu! Aprendi a confiar Nele em tudo com muita fé.'
  },
  {
    id: 'isaque',
    name: 'Isaque',
    iconName: 'Smile',
    imagePath: '/avatars/isaque.png',
    category: 'origins',
    color: '#7EA8BE', // Azul Claro
    description: 'Filho da Promessa',
    story: 'Oi! Eu sou o Isaque, o filho prometido a Abraão e Sara quando eles já eram bem velhinhos. A minha história mostra que o Papai do Céu cumpre sempre as Suas promessas de amor!'
  },
  {
    id: 'jaco',
    name: 'Jacó',
    iconName: 'Users',
    imagePath: '/avatars/jaco.png',
    category: 'origins',
    color: '#7F9C67', // Verde Oliva
    description: 'Pai de Israel',
    story: 'Olá! Eu sou o Jacó. Deus mudou o meu nome para Israel e me ensinou que o perdão, a paz e o abraço amoroso de reconciliação com nossos irmãos valem mais do que qualquer tesouro!'
  },
  {
    id: 'esau',
    name: 'Esaú',
    iconName: 'Heart',
    imagePath: '/avatars/esau.png',
    category: 'origins',
    color: '#D78A76', // Terracota
    description: 'Caçador Forte',
    story: 'Ei! Eu sou o Esaú, irmão gêmeo de Jacó. Eu adorava correr e caçar nos campos. Aprendi que esquecer as mágoas e dar um grande abraço apertado de reconciliação na família é maravilhoso!'
  },
  {
    id: 'ismael',
    name: 'Ismael',
    iconName: 'Waves',
    imagePath: '/avatars/ismael.png',
    category: 'origins',
    color: '#5C8CA6', // Azul Escuro
    description: 'Menino do Deserto',
    story: 'Olá! Eu sou o Ismael. Eu e minha mamãe fomos ao deserto e ficamos com muita sede sob um sol quente. Mas Deus ouviu o meu choro sob o arbusto, abriu uma fonte de água fresquinha e cuidou de nós!'
  },
  {
    id: 'moises',
    name: 'Moisés',
    iconName: 'Waves',
    imagePath: '/avatars/moises.png',
    category: 'origins',
    color: '#5C8CA6', // Azul Escuro
    description: 'Líder Corajoso',
    story: 'Olá! Eu sou o Moisés. Com a força e o poder de Deus, eu levantei o meu cajado e o grande Mar Vermelho se abriu ao meio, criando um caminho sequinho para o povo passar a salvo!'
  },

  // REIS E RAINHAS (royals)
  {
    id: 'davi',
    name: 'Davi',
    iconName: 'Shield',
    imagePath: '/avatars/davi.png',
    category: 'royals',
    color: '#7F9C67', // Verde Oliva
    description: 'O Rei Pastor',
    story: 'Olá! Eu sou o Davi. Eu era só um pequeno pastor de ovelhas, mas com muita fé no coração e a ajuda de Deus, venci o gigante Golias com uma pedrinha! Aprendi que nenhum problema é grande demais quando confiamos em Deus!'
  },
  {
    id: 'golias',
    name: 'Golias',
    iconName: 'Swords',
    imagePath: '/avatars/golias.png',
    category: 'royals',
    color: '#D78A76', // Terracota
    description: 'Gigante Forte',
    story: 'Ei! Eu sou o Golias. Eu parecia muito grandão e forte, mas o pequeno Davi me mostrou que a força verdadeira vem de Deus e da fé, e não do tamanho de uma espada!'
  },
  {
    id: 'salomao',
    name: 'Salomão',
    iconName: 'BookOpen',
    imagePath: '/avatars/salomao.png',
    category: 'royals',
    color: '#E5B842', // Dourado
    description: 'Rei Sábio',
    story: 'Olá! Eu sou o rei Salomão. Deus me ofereceu qualquer presente do mundo, e eu pedi sabedoria para guiar as pessoas com justiça e bondade. A inteligência e o bom coração nos guiam muito melhor!'
  },

  // PROFETAS (prophets)
  {
    id: 'daniel',
    name: 'Daniel',
    iconName: 'Smile',
    imagePath: '/avatars/daniel.png',
    category: 'prophets',
    color: '#E5B842', // Dourado
    description: 'Amigo de Deus',
    story: 'Oi! Eu sou o Daniel. Eu nunca deixei de orar e conversar com Deus! Mesmo quando fui jogado em uma cova escura, Deus enviou um anjo brilhante que fechou a boca dos leões famintos. Eu fiquei são e salvo!'
  },
  {
    id: 'jonas',
    name: 'Jonas',
    iconName: 'Fish',
    imagePath: '/avatars/jonas.png',
    category: 'prophets',
    color: '#7EA8BE', // Azul Claro
    description: 'Viajante do Mar',
    story: 'Olá, amiguinho! Eu sou o Jonas. Um peixe gigante me engoliu quando tentei fugir de uma missão que Deus me deu! Mas eu me arrependi, orei bastante de dentro do peixe, e Deus me deu uma nova chance para fazer o bem!'
  },
  {
    id: 'isaias',
    name: 'Isaías',
    iconName: 'Sun',
    category: 'prophets',
    color: '#E5B842',
    description: 'Grande Profeta',
    story: 'Oi! Eu sou o profeta Isaías. Muitos anos antes de Jesus nascer, Deus me revelou que Ele viria para nos salvar como um lindo bebê chamado Emanuel, que significa "Deus conosco"!'
  },
  {
    id: 'jeremias',
    name: 'Jeremias',
    iconName: 'BookOpen',
    category: 'prophets',
    color: '#D78A76',
    description: 'Profeta do Coração',
    story: 'Olá! Eu sou o Jeremias. Fui chamado para falar do amor de Deus quando era bem jovem! Ensinei que o Papai do Céu tem planos cheios de esperança, paz e um futuro maravilhoso para cada um de nós!'
  },
  {
    id: 'amos',
    name: 'Amós',
    iconName: 'Shield',
    category: 'prophets',
    color: '#7F9C67',
    description: 'Pastor da Justiça',
    story: 'Oi! Eu sou o Amós. Eu cuidava de ovelhas e figos no campo, e Deus me enviou para ensinar que agir com bondade, ajudar os necessitados e ser justo agrada muito ao Seu coração!'
  },
  {
    id: 'obadias',
    name: 'Obadias',
    iconName: 'Smile',
    category: 'prophets',
    color: '#7EA8BE',
    description: 'Mensageiro da Humildade',
    story: 'Olá! Eu sou o profeta Obadias. Minha mensagem ensina que o orgulho nos afasta das pessoas legais. Ser humilde, bondoso e estender a mão na hora da dificuldade é o que nos deixa felizes!'
  },

  // JESUS E SEUS SEGUIDORES E OS 12 APÓSTOLOS (followers)
  {
    id: 'jesus',
    name: 'Jesus',
    iconName: 'Sun',
    imagePath: '/avatars/jesus.png',
    category: 'followers',
    color: '#E5B842', // Dourado
    description: 'Nosso Salvador',
    story: 'Olá, pequenino! Eu sou Jesus, o seu melhor amigo de todos os dias! Eu te amo muito, cuido de você e da sua família a cada minuto, e trago uma luz brilhante de paz e amor para o seu coração!'
  },
  {
    id: 'ovelhinha',
    name: 'Ovelhinha',
    iconName: 'Heart',
    imagePath: '/avatars/ovelha.png',
    category: 'followers',
    color: '#D78A76', // Terracota
    description: 'Amiga do Pastor',
    story: 'Bééé! Eu sou a ovelhinha de Jesus. Uma vez eu me perdi no monte esmero, mas o Bom Pastor deixou tudo para trás e me procurou com tanto amor até me achar! Ele me colocou nos ombros com carinho e me trouxe de volta.'
  },
  {
    id: 'pedro',
    name: 'Pedro',
    iconName: 'Fish',
    category: 'followers',
    color: '#7EA8BE',
    description: 'Apóstolo 1',
    story: 'Oi, amiguinho! Eu sou o Pedro. Eu era um pescador de peixes no mar da Galileia, mas Jesus me convidou para seguir Ele e ser um "pescador de homens", lançando redes de amor e paz no coração de todos!'
  },
  {
    id: 'joao',
    name: 'João',
    iconName: 'Heart',
    category: 'followers',
    color: '#D78A76',
    description: 'Apóstolo 2',
    story: 'Olá! Eu sou o João. Estive bem pertinho de Jesus e vi Seus milagres. Aprendi com Ele que o maior mandamento de todos é amar a Deus e amar uns aos outros com todo o nosso coração!'
  },
  {
    id: 'andre',
    name: 'André',
    iconName: 'Fish',
    category: 'followers',
    color: '#7F9C67',
    description: 'Apóstolo 3',
    story: 'Olá, amiguinho! Eu sou o André, o irmão de Pedro. Fui eu quem trouxe aquele garotinho com 5 pães e 2 peixinhos até Jesus, e vi o grande milagre da multiplicação que alimentou uma multidão inteira!'
  },
  {
    id: 'tiagomaior',
    name: 'Tiago Maior',
    iconName: 'Compass',
    category: 'followers',
    color: '#D78A76',
    description: 'Apóstolo 4',
    story: 'Oi! Eu sou o Tiago, irmão de João. Nós éramos muito cheios de energia e fé! Aprendi com Jesus a usar essa grande garra para falar do Seu Reino e espalhar amor e esperança com muita coragem!'
  },
  {
    id: 'filipe',
    name: 'Filipe',
    iconName: 'Smile',
    category: 'followers',
    color: '#E5B842',
    description: 'Apóstolo 5',
    story: 'Olá! Eu sou o Filipe. Fiquei tão animado quando conheci Jesus que corri contar para o meu amigo Natanael: "Vem e vê as maravilhas de Deus!". Compartilhar as coisas boas com os amigos é uma grande alegria!'
  },
  {
    id: 'bartolomeu',
    name: 'Bartolomeu',
    iconName: 'Heart',
    category: 'followers',
    color: '#7F9C67',
    description: 'Apóstolo 6',
    story: 'Oi! Eu sou o Bartolomeu. Jesus me conhecia antes mesmo de me ver, quando eu estava descansando debaixo de uma figueira. Ele nos conhece profundamente e nos ama com um carinho eterno!'
  },
  {
    id: 'tome',
    name: 'Tomé',
    iconName: 'HelpCircle',
    category: 'followers',
    color: '#5C8CA6',
    description: 'Apóstolo 7',
    story: 'Olá! Eu sou o Tomé. Às vezes eu tinha dúvidas e achava difícil acreditar no invisível, mas Jesus me ensinou com muito carinho que acreditar com o coração e ter fé traz uma felicidade muito especial!'
  },
  {
    id: 'mateus',
    name: 'Mateus',
    iconName: 'BookOpen',
    category: 'followers',
    color: '#E5B842',
    description: 'Apóstolo 8',
    story: 'Oi! Eu sou o Mateus. Eu trabalhava fazendo contas com impostos, mas deixei tudo para seguir Jesus. Escrevi um livro lindo e cheio de historinhas sobre a vida, o amor e os milagres maravilhosos de Jesus!'
  },
  {
    id: 'tiagomenor',
    name: 'Tiago Menor',
    iconName: 'Shield',
    category: 'followers',
    color: '#7EA8BE',
    description: 'Apóstolo 9',
    story: 'Olá! Eu sou o Tiago Menor. Eu era um dos discípulos de Jesus que ajudava nos bastidores com muita dedicação. Aprendi com Ele que ajudar em silêncio e ser humilde agrada muito ao coração de Deus!'
  },
  {
    id: 'tadeu',
    name: 'Tadeu',
    iconName: 'Heart',
    category: 'followers',
    color: '#D78A76',
    description: 'Apóstolo 10',
    story: 'Oi, amiguinho! Eu sou o Tadeu. Eu adorava fazer perguntas para Jesus para aprender mais sobre o céu. Aprendi que fazer perguntas com um coração puro e humilde nos ajuda a crescer muito na fé!'
  },
  {
    id: 'simao',
    name: 'Simão Zelote',
    iconName: 'Compass',
    category: 'followers',
    color: '#7F9C67',
    description: 'Apóstolo 11',
    story: 'Olá! Eu sou o Simão Zelote. Eu era um jovem muito entusiasmado com a liberdade, mas Jesus me ensinou que o maior Reino de todos é a paz, a alegria e a amizade verdadeira espalhada no coração!'
  },
  {
    id: 'matias',
    name: 'Matias',
    iconName: 'Sparkles',
    category: 'followers',
    color: '#7EA8BE',
    description: 'Apóstolo 12',
    story: 'Oi! Eu sou o Matias. Fui escolhido para completar o grupo dos 12 apóstolos após a ressurreição de Jesus. Fiquei muito feliz e viajei contando a todos a grande notícia de que Jesus está vivo e nos ama!'
  },
  {
    id: 'paulo',
    name: 'Paulo',
    iconName: 'Compass',
    category: 'followers',
    color: '#5C8CA6', // Roxo / Azul Escuro
    description: 'Grande Missionário',
    story: 'Olá! Eu sou o Paulo. No início eu não conhecia Jesus, mas Ele apareceu para mim em uma luz brilhante de caminho e mudou meu rumo! Viajei por muitos países abrindo igrejas e escrevendo cartas cheias de fé!'
  }
];

// Mapeamento dinâmico de strings para os componentes de ícones do Lucide
export const iconMap: Record<string, any> = {
  Ship,
  Shield,
  Swords,
  Waves,
  Fish,
  Sun,
  Heart,
  Smile,
  Cat,
  Apple,
  Trees,
  Bird,
  Flower,
  Leaf,
  Sparkles,
  BookOpen,
  Users,
  Compass,
  HelpCircle
};
