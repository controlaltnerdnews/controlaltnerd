// Quizzes do portal — quiz novo a cada 3 dias.
// Para trocar o quiz, substitua CURRENT_QUIZ por um novo objeto e mova o
// anterior para PAST_QUIZZES (mantenha os ids dos resultados únicos
// dentro de cada quiz).

export type QuizResult = {
  id: string;
  name: string;
  text: string;
};

export type QuizQuestion = {
  question: string;
  options: { label: string; resultId: string }[];
};

export type Quiz = {
  id: string;
  title: string;
  intro: string;
  questions: QuizQuestion[];
  results: QuizResult[];
};

export const CURRENT_QUIZ: Quiz = {
  id: "qual-chapeu-de-palha-voce-e-20261218",
  title: "Qual Chapéu de Palha você é?",
  intro:
    "Içe as velas! Responda 5 perguntas e descubra qual membro da tripulação de One Piece combina com você. Quiz novo a cada 3 dias!",
  questions: [
    {
      question: "O navio avistou uma ilha desconhecida. Você...",
      options: [
        { label: "Já estou pulando pra explorar — e caçar comida!", resultId: "luffy" },
        { label: "Confiro o mapa, o clima e quanto isso vai custar", resultId: "nami" },
        { label: "Fico de guarda: se tiver encrenca, eu resolvo", resultId: "zoro" },
        { label: "Preparo um banquete pra comemorar a chegada", resultId: "sanji" },
      ],
    },
    {
      question: "Na tripulação, seu papel natural é...",
      options: [
        { label: "O cérebro estratégico (e dona do cofre)", resultId: "nami" },
        { label: "Quem alimenta todo mundo e mantém o moral alto", resultId: "sanji" },
        { label: "O capitão que inspira todo mundo a seguir em frente", resultId: "luffy" },
        { label: "O braço-direito silencioso em quem todos confiam", resultId: "zoro" },
      ],
    },
    {
      question: "Escolha seu tesouro ideal:",
      options: [
        { label: "Ser o maior espadachim do mundo", resultId: "zoro" },
        { label: "Um mar lendário cheio de ingredientes raros", resultId: "sanji" },
        { label: "Um mapa completo de todos os mares", resultId: "nami" },
        { label: "Liberdade pra viver a maior aventura de todas", resultId: "luffy" },
      ],
    },
    {
      question: "Um inimigo forte apareceu! Seu primeiro movimento:",
      options: [
        { label: "Avaliar o terreno e bolar a melhor rota de ataque", resultId: "nami" },
        { label: "Partir pra cima sorrindo: quanto maior o desafio, melhor", resultId: "luffy" },
        { label: "Proteger os companheiros sem usar as mãos — elas são pra cozinhar", resultId: "sanji" },
        { label: "Sacar as espadas: ninguém mexe com a minha tripulação", resultId: "zoro" },
      ],
    },
    {
      question: "Num dia de folga no navio, você está...",
      options: [
        { label: "Dormindo no convés depois de treinar até cair", resultId: "zoro" },
        { label: "Comendo alguma coisa — ou procurando o que comer", resultId: "luffy" },
        { label: "Testando uma receita nova pra tripulação provar", resultId: "sanji" },
        { label: "Atualizando mapas e de olho em qualquer nuvem estranha", resultId: "nami" },
      ],
    },
  ],
  results: [
    {
      id: "luffy",
      name: "Monkey D. Luffy",
      text: "Você é o coração da tripulação: liberdade acima de tudo, lealdade absoluta aos amigos e um apetite (por comida e por aventura) que ninguém segura. Se alguém que você ama está em perigo, não existe imperador que te pare.",
    },
    {
      id: "zoro",
      name: "Roronoa Zoro",
      text: "Calado, focado e absurdamente confiável. Você treina enquanto todo mundo dorme, encara qualquer desafio de frente e só tem um ponto fraco: senso de direção. Alguém, por favor, acompanhe essa pessoa até a esquina.",
    },
    {
      id: "nami",
      name: "Nami",
      text: "Inteligência afiada, olho pra dinheiro e um radar interno pra encrenca (e pra tempestade). Sem você, a tripulação estaria perdida — literalmente. Você é quem transforma aventura maluca em plano que funciona.",
    },
    {
      id: "sanji",
      name: "Sanji",
      text: "Elegância, coração gigante e a certeza de que ninguém passa fome perto de você. Você cuida de todo mundo do seu jeito — geralmente com um prato incrível — e luta com estilo quando a situação aperta.",
    },
  ],
};

export const PAST_QUIZZES: Quiz[] = [
  {
    id: "qual-vingador-voce-e-20261215",
    title: "Qual Vingador você é?",
    intro: "Responda 5 perguntas e descubra qual herói dos Vingadores combina com você. Quiz novo a cada 3 dias!",
    questions: [
      {
        question: "Numa missão, você é quem...",
        options: [
          { label: "Lidera o time", resultId: "capitao-america" },
          { label: "Inventa a tecnologia", resultId: "homem-de-ferro" },
          { label: "Luta na linha de frente", resultId: "thor" },
          { label: "Resolve na magia", resultId: "doutor-estranho" },
        ],
      },
      {
        question: "Seu maior ponto forte é...",
        options: [
          { label: "Nunca desistir dos amigos", resultId: "capitao-america" },
          { label: "Inteligência e improviso", resultId: "homem-de-ferro" },
          { label: "Força e coragem", resultId: "thor" },
          { label: "Foco e conhecimento", resultId: "doutor-estranho" },
        ],
      },
      {
        question: "Escolha um lugar para relaxar:",
        options: [
          { label: "Uma corrida ao amanhecer", resultId: "capitao-america" },
          { label: "Minha oficina cheia de projetos", resultId: "homem-de-ferro" },
          { label: "Um banquete com os amigos", resultId: "thor" },
          { label: "Uma biblioteca silenciosa", resultId: "doutor-estranho" },
        ],
      },
      {
        question: "O vilão apareceu! Seu primeiro movimento:",
        options: [
          { label: "Proteger quem está por perto", resultId: "capitao-america" },
          { label: "Analisar e criar um plano na hora", resultId: "homem-de-ferro" },
          { label: "Partir pra cima sem pensar duas vezes", resultId: "thor" },
          { label: "Abrir um portal e mudar o jogo", resultId: "doutor-estranho" },
        ],
      },
      {
        question: "Seu lema de vida seria...",
        options: [
          { label: "\"Posso fazer isso o dia todo\"", resultId: "capitao-america" },
          { label: "\"Eu sou o Homem de Ferro\"", resultId: "homem-de-ferro" },
          { label: "\"Tragam-me o Thanos!\"", resultId: "thor" },
          { label: "\"Dormammu, vim barganhar\"", resultId: "doutor-estranho" },
        ],
      },
    ],
    results: [
      {
        id: "capitao-america",
        name: "Capitão América",
        text: "Você é o coração do time: leal, corajoso e sempre o primeiro a se colocar entre o perigo e os amigos. Liderança natural, sem precisar gritar.",
      },
      {
        id: "homem-de-ferro",
        name: "Homem de Ferro",
        text: "Gênio, bilionário... bom, pelo menos gênio! Você resolve tudo na criatividade e no improviso, com uma piada pronta para cada explosão.",
      },
      {
        id: "thor",
        name: "Thor",
        text: "Força de um deus e coração gigante. Você entra na batalha sorrindo, protege os seus e ainda arruma tempo para o banquete depois.",
      },
      {
        id: "doutor-estranho",
        name: "Doutor Estranho",
        text: "Mente afiada e sangue-frio de mago supremo. Enquanto todo mundo entra em pânico, você já enxergou 14 milhões de futuros possíveis.",
      },
    ],
  },
];
