// Disciplinas semestrais. Frases de Filosofia a Aquarela vêm da estratégia de campanha;
// Literatura e Vida Digital foram redigidas para o site.
// O primeiro parágrafo de `texto`, o professor e os horários vêm dos cards oficiais da CICLOS+ (dez/2026).
// PENDENTE: resumos, segundos parágrafos e perguntas foram redigidos para o site a partir desses cards (revisar com a CICLOS+).
import type { ImageMetadata } from 'astro';
import gFilosofia from '../assets/img/geradas/filosofia.jpg';
import gArte from '../assets/img/geradas/historia-da-arte.jpg';
import gLiteratura from '../assets/img/geradas/literatura.jpg';
import gAquarela from '../assets/img/geradas/aquarela.jpg';
import gMusica from '../assets/img/geradas/arte-musical.jpg';
import gNacionais from '../assets/img/geradas/historias-nacionais.jpg';
import gGeral from '../assets/img/geradas/historia-geral.jpg';
import gDigital from '../assets/img/geradas/vida-digital.jpg';
import rAquarela from '../assets/img/Disciplinas Semestrais - Aula-de-aquarela-CICLOS.jpeg';
import rGeral from '../assets/img/Disciplinas Semestrais - Historia-Geral_05.jpg';

export type Foto = { src: ImageMetadata; alt: string; ilustrativa?: boolean; legenda?: string; pos?: string };
export type Horario = { dia: string; hora: string; turma?: string };
export type Professor = { titulo: 'Prof.' | 'Profª.'; nome: string };

export type Disciplina = {
  slug: string;
  nome: string;
  subtitulo?: string;
  frase: string;
  resumo: string;
  texto: string[];
  perguntas: string[];
  horarios: Horario[];
  professor: Professor;
  foto: Foto;
  fotoAula?: Foto;
};

export const disciplinas: Disciplina[] = [
  {
    slug: 'filosofia',
    nome: 'Filosofia',
    frase: 'Grandes perguntas não se aposentam.',
    resumo: 'Mente, alma e consciência: do pensamento antigo ao moderno, com leitura orientada de textos filosóficos e muita conversa.',
    texto: [
      'O que é a mente? Sou eu uma mente? Como o corpo e a mente se relacionam? Na disciplina de Filosofia, vamos percorrer o pensamento antigo, medieval e moderno para conhecer diferentes concepções sobre a alma, o intelecto, a consciência, a interioridade e a subjetividade. Com a leitura orientada de textos filosóficos, vamos investigar como essas ideias mudaram ao longo do tempo e questionar de que modo as ideias que herdamos influenciam a maneira como pensamos, agimos e compreendemos a nós mesmos.',
      'Não é preciso ter lido nada antes. O professor apresenta o pensamento de cada autor, e a aula vira conversa: cada um traz a própria experiência para a roda.',
    ],
    perguntas: ['O que é a mente? Sou eu uma mente?', 'Como o corpo e a mente se relacionam?', 'De que modo as ideias que herdamos influenciam a maneira como pensamos?'],
    horarios: [{ dia: 'Segunda', hora: '14h às 15h30' }],
    professor: { titulo: 'Prof.', nome: 'Thomaz Spolaor' },
    foto: { src: gFilosofia, alt: 'Turma de pessoas 60+ sentada em roda, em debate animado numa aula de filosofia', ilustrativa: true },
  },
  {
    slug: 'historia-da-arte',
    nome: 'História da Arte',
    frase: 'Depois que aprendemos a olhar, nenhuma obra é a mesma.',
    resumo: 'Artistas de diferentes períodos, suas obras, processos criativos e contextos, para ampliar o olhar sobre a arte ao longo do tempo.',
    texto: [
      'Estudo de artistas plásticos de diferentes períodos da História da Arte, abordando suas trajetórias, principais obras, processos criativos e contextos históricos e culturais. Análise das diferentes linguagens, técnicas e poéticas artísticas, ampliando o repertório cultural e a compreensão das transformações da arte ao longo do tempo.',
      'O que se aprende em sala continua fora dela: nas exposições, nos museus e nas viagens culturais da CICLOS+.',
    ],
    perguntas: ['Como um artista chega à sua obra mais conhecida?', 'O que o contexto de uma época revela sobre um quadro?', 'Como a arte se transformou ao longo do tempo?'],
    horarios: [{ dia: 'Quinta', hora: '14h às 15h30' }],
    professor: { titulo: 'Profª.', nome: 'Carla Allegretti' },
    foto: { src: gArte, alt: 'Aluno aponta um detalhe de uma pintura impressionista projetada na parede, diante da turma atenta', ilustrativa: true },
  },
  {
    slug: 'literatura',
    nome: 'Literatura',
    subtitulo: 'Literatura Latino-Americana',
    frase: 'Todo livro fica maior quando alguém conversa sobre ele.',
    resumo: 'Literatura latino-americana: obras fundamentais de diferentes países da região, lidas e debatidas em grupo.',
    texto: [
      'Na disciplina de Literatura Latino-Americana, vamos ler e debater obras fundamentais de diferentes países da região. Vamos observar como cada texto constrói seus sentidos por meio da linguagem, das escolhas narrativas e dos recursos poéticos, e relacionar essas obras ao contexto histórico e social em que foram escritas. A leitura será um ponto de partida para refletir sobre as experiências humanas e perceber como a literatura amplia nossa compreensão do mundo e de nós mesmos.',
      'O melhor da aula costuma ser a conversa: cada leitor encontra no livro algo diferente, e a roda faz o texto crescer.',
    ],
    perguntas: ['O que aproxima os escritores latino-americanos?', 'Como um texto constrói seus sentidos?', 'O que a literatura revela sobre nós mesmos?'],
    horarios: [{ dia: 'Segunda', hora: '16h às 17h30' }],
    professor: { titulo: 'Prof.', nome: 'Cristiano Vaniel' },
    foto: { src: gLiteratura, alt: 'Aluna lê em voz alta um trecho de romance para a turma reunida em volta de uma mesa cheia de livros', ilustrativa: true },
  },
  {
    slug: 'aquarela',
    nome: 'Aquarela',
    subtitulo: 'Atelier de Criação',
    frase: 'Não é preciso saber pintar para começar a enxergar as cores de outro jeito.',
    resumo: 'Pintura em aquarela a partir de diferentes paisagens: técnica, cor e composição, até chegar a uma linguagem própria.',
    texto: [
      'Desenvolvimento da pintura em aquarela por meio da exploração de diferentes paisagens. Estudo de técnicas, materiais, composição, cor e linguagem visual, aplicado em exercícios práticos e projetos autorais. Estímulo à criatividade, à expressão artística e à construção de uma linguagem própria.',
      'Cada aluno avança no seu ritmo, com orientação próxima da professora e a companhia de uma turma que troca técnicas, dúvidas e elogios. O grupo de Aquarela já apresentou seus trabalhos no palco do No Palco 60+, em 2025.',
    ],
    perguntas: ['Como a água muda uma cor?', 'O que acontece quando a gente deixa o pincel arriscar?', 'Que paisagem você gostaria de pintar?'],
    horarios: [{ dia: 'Terça', hora: '14h às 15h30' }],
    professor: { titulo: 'Profª.', nome: 'Betina Nilsson' },
    foto: { src: gAquarela, alt: 'Aluna e aluno pintam aquarelas botânicas lado a lado, sorrindo', ilustrativa: true },
    fotoAula: { src: rAquarela, alt: 'Alunas pintando numa aula de aquarela do Atelier de Criação', legenda: 'Atelier de Criação, aula de aquarela na CICLOS+.', pos: '50% 85%' },
  },
  {
    slug: 'arte-musical',
    nome: 'Arte Musical',
    subtitulo: 'Grupo Vocal',
    frase: 'Música para estudar, cantar e viver em grupo.',
    resumo: 'O Grupo Vocal da CICLOS+: técnica vocal, ritmo e afinação, cantando músicas de diferentes estilos.',
    texto: [
      'No Grupo Vocal da CICLOS+, cantamos músicas de diferentes estilos e desenvolvemos a técnica vocal, o ritmo e a afinação. Ao praticar o repertório em grupo, exploramos diferentes maneiras de usar a voz para interpretar as canções e expressar as emoções que elas despertam. A cada encontro, ganhamos confiança para cantar, ampliamos nossa musicalidade e compartilhamos experiências por meio da música.',
    ],
    perguntas: ['Como usar a voz para interpretar uma canção?', 'O que muda quando cantamos em grupo?', 'Que emoções uma música desperta em você?'],
    horarios: [{ dia: 'Terça', hora: '14h às 15h' }],
    professor: { titulo: 'Profª.', nome: 'Andiara Mumbach' },
    foto: { src: gMusica, alt: 'Turma canta junto em volta de um piano, com partituras nas mãos e um professor ao violão', ilustrativa: true },
  },
  {
    slug: 'historias-nacionais',
    nome: 'Histórias Nacionais',
    frase: 'Por que os países se tornaram aquilo que são?',
    resumo: 'Como se formam as nações e as identidades nacionais. Entre os países estudados estão o México, a Ucrânia e a França.',
    texto: [
      'A disciplina explora a formação histórica e sociocultural das nações e as relações entre povos e territórios. Os encontros abordam aspectos políticos, econômicos, religiosos, artísticos e culturais para compreender como se formam as identidades nacionais e como tradições, conflitos e intercâmbios culturais influenciam as sociedades contemporâneas. Entre os países que serão estudados estão o México, a Ucrânia e a França.',
      'São duas turmas às quartas-feiras, uma no início e outra no fim da tarde, para quem prefere um horário ou outro.',
    ],
    perguntas: ['Como se forma uma identidade nacional?', 'O que México, Ucrânia e França têm a nos contar?', 'Como tradições e conflitos moldam o presente?'],
    horarios: [
      { dia: 'Quarta', hora: '14h às 15h30', turma: 'Turma 1' },
      { dia: 'Quarta', hora: '16h às 17h30', turma: 'Turma 2' },
    ],
    professor: { titulo: 'Prof.', nome: 'Bruno Segatto' },
    foto: { src: gNacionais, alt: 'Três alunos examinam mapas antigos e fotografias de uma cidade histórica, um deles com uma lupa', ilustrativa: true },
  },
  {
    slug: 'historia-geral',
    nome: 'História Geral',
    subtitulo: 'Idade Média',
    frase: 'Entender o passado muda a maneira de enxergar o presente.',
    resumo: 'A Idade Média, dos séculos V a XV: do Império Bizantino às crises do século XIV, para repensar a ideia de “Idade das Trevas”.',
    texto: [
      'Como se vivia na Idade Média? A disciplina percorre os séculos V a XV, do Império Bizantino às crises do século XIV. Nesse percurso, explora a ciência e a cultura do mundo islâmico, o feudalismo e a cavalaria, a alimentação, os afetos e os papéis de gênero no cotidiano. O renascimento das cidades e da vida intelectual e as conexões entre Europa e Ásia ajudam a questionar a ideia de “Idade das Trevas” e a compreender a transição para a Modernidade.',
      'As aulas são expositivas e conversadas: há espaço para perguntas, comparações com o presente e a experiência de cada aluno.',
    ],
    perguntas: ['Como se vivia na Idade Média?', 'Foi mesmo uma “Idade das Trevas”?', 'O que ligava a Europa e a Ásia naquela época?'],
    horarios: [{ dia: 'Quinta', hora: '16h às 17h30' }],
    professor: { titulo: 'Prof.', nome: 'Guilherme Zabel' },
    foto: { src: rGeral, alt: 'Turma da CICLOS+ numa aula de História Geral', legenda: 'Aula de História Geral na CICLOS+.' },
    fotoAula: { src: gGeral, alt: 'Aluna levanta a mão para perguntar durante uma aula sobre a Idade Média, com um manuscrito iluminado projetado na parede', ilustrativa: true },
  },
  {
    slug: 'vida-digital',
    nome: 'Vida Digital',
    frase: 'O celular a seu favor, no seu ritmo.',
    resumo: 'Aplicativos, redes sociais e inteligência artificial na prática, com segurança, autonomia e senso crítico.',
    texto: [
      'A disciplina de Vida Digital explora como a tecnologia transforma nossa maneira de nos comunicar, aprender, acessar serviços e participar da sociedade. Com atividades práticas, os participantes conhecem aplicativos, redes sociais e ferramentas de inteligência artificial, refletindo sobre suas possibilidades, riscos e limites. Os encontros ajudam a desenvolver hábitos de segurança digital e a usar a tecnologia com mais autonomia e senso crítico no dia a dia.',
      'Ninguém fica para trás: cada dúvida é bem-vinda, e a prática acontece no ritmo da turma.',
    ],
    perguntas: ['Como usar a inteligência artificial a seu favor?', 'Como reconhecer uma mensagem falsa?', 'Que aplicativo pode facilitar a sua semana?'],
    horarios: [{ dia: 'Terça', hora: '16h às 17h30' }],
    professor: { titulo: 'Prof.', nome: 'Guilherme Menezes' },
    foto: { src: gDigital, alt: 'Aluna mostra ao colega como fotografar um vaso de flores com o celular; os dois riem', ilustrativa: true },
  },
];

export const disciplinaPorSlug = (slug: string) => disciplinas.find((d) => d.slug === slug);

// Grade semanal de Porto Alegre, transcrita da grade oficial da CICLOS+ (dez/2026).
// Cada célula pode ter mais de uma aula; `nota` aparece ao lado do nome (turma ou horário diferente).
export type Aula = { nome: string; href?: string; slug?: string; nota?: string };
export const grade: {
  horarios: string[];
  dias: { dia: string; aulas: Aula[][] }[];
  sexta: { dia: string; aulas: Aula[] };
} = {
  horarios: ['14h às 15h30', '16h às 17h30'],
  dias: [
    { dia: 'Segunda', aulas: [[{ nome: 'Filosofia', slug: 'filosofia' }], [{ nome: 'Literatura', slug: 'literatura' }]] },
    {
      dia: 'Terça',
      aulas: [
        [{ nome: 'Atelier de Criação', slug: 'aquarela', nota: 'Aquarela' }, { nome: 'Arte Musical', slug: 'arte-musical', nota: '14h às 15h' }],
        [{ nome: 'Vida Digital', slug: 'vida-digital' }],
      ],
    },
    {
      dia: 'Quarta',
      aulas: [
        [{ nome: 'Histórias Nacionais', slug: 'historias-nacionais', nota: 'Turma 1' }],
        [{ nome: 'Histórias Nacionais', slug: 'historias-nacionais', nota: 'Turma 2' }],
      ],
    },
    { dia: 'Quinta', aulas: [[{ nome: 'História da Arte', slug: 'historia-da-arte' }], [{ nome: 'História Geral', slug: 'historia-geral' }]] },
  ],
  sexta: {
    dia: 'Sexta',
    aulas: [
      { nome: 'Aulas livres', href: '/aulas-livres#proximas' },
      { nome: 'Clube do livro', href: '/aulas-livres#outros-titulo' },
      { nome: 'Roteiros culturais', href: '/aulas-livres#outros-titulo' },
      { nome: 'Confraternizações', href: '/confraternizacoes' },
    ],
  },
};

// Como funcionam as disciplinas, em qualquer unidade.
export const comoFunciona = [
  { termo: 'Toda semana', texto: 'Um encontro semanal por disciplina, ao longo do semestre.' },
  { termo: 'À tarde', texto: 'Encontros de 1h a 1h30, de segunda a quinta, a partir das 14h e das 16h.' },
  { termo: 'Sem provas', texto: 'Sem notas e sem pressão. O ritmo é o da turma.' },
  { termo: 'Professor da área', texto: 'Aulas com professores qualificados em cada assunto.' },
];
