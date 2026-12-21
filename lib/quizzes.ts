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
  imageSlug?: string;
  imageAlt?: string;
  imageCredit?: string;
  questions: QuizQuestion[];
  results: QuizResult[];
};

export const CURRENT_QUIZ: Quiz = {
  id: "qual-casa-de-hogwarts-e-a-sua-20261221",
  title: "Qual casa de Hogwarts é a sua?",
  imageSlug: "quiz-chapeu-seletor",
  imageAlt: "O Chapéu Seletor durante a cerimônia de seleção em Hogwarts",
  imageCredit: "Imagem: Warner Bros. Pictures / divulgação",
  intro:
    "O Chapéu Seletor já está na sua cabeça! Responda 5 perguntas e descubra se o seu lugar é Grifinória, Sonserina, Corvinal ou Lufa-Lufa. Quiz novo a cada 3 dias!",
  questions: [
    {
      question: "Primeiro dia em Hogwarts. O que você faz primeiro?",
      options: [
        { label: "Exploro o castelo — escada que se mexe não me assusta", resultId: "grifinoria" },
        { label: "Observo quem são as pessoas influentes do meu ano", resultId: "sonserina" },
        { label: "Procuro a biblioteca e já pego três livros emprestados", resultId: "corvinal" },
        { label: "Ajudo quem está perdido a achar o Salão Principal", resultId: "lufa-lufa" },
      ],
    },
    {
      question: "Escolha uma matéria para virar a sua favorita:",
      options: [
        { label: "Poções: precisão, estratégia e um toque de ambição", resultId: "sonserina" },
        { label: "Feitiços: quero entender como cada magia funciona", resultId: "corvinal" },
        { label: "Herbologia: cuidar das plantas e de quem está por perto", resultId: "lufa-lufa" },
        { label: "Defesa Contra as Artes das Trevas: ação de verdade", resultId: "grifinoria" },
      ],
    },
    {
      question: "Seu grupo está em apuros numa prova difícil. Você...",
      options: [
        { label: "Estudo com todo mundo até a última página virar", resultId: "lufa-lufa" },
        { label: "Encaro a prova de frente e puxo o grupo junto", resultId: "grifinoria" },
        { label: "Bolo um plano esperto pra gente sair na frente", resultId: "sonserina" },
        { label: "Reviso a teoria e acho a resposta que ninguém viu", resultId: "corvinal" },
      ],
    },
    {
      question: "Qual qualidade você mais admira em alguém?",
      options: [
        { label: "Criatividade pra pensar fora da caixa", resultId: "corvinal" },
        { label: "Lealdade que não abandona ninguém", resultId: "lufa-lufa" },
        { label: "Coragem pra fazer o que é certo", resultId: "grifinoria" },
        { label: "Determinação pra chegar onde quer", resultId: "sonserina" },
      ],
    },
    {
      question: "Numa tarde livre em Hogsmeade, você está...",
      options: [
        { label: "Provando todas as novidades da Dedosdemel com a turma", resultId: "grifinoria" },
        { label: "Escolhendo a melhor mesa do Três Vassouras pra conversar", resultId: "sonserina" },
        { label: "Num canto tranquilo, com um livro e uma cerveja amanteigada", resultId: "corvinal" },
        { label: "Dividindo meus doces com todo mundo, sem deixar ninguém de fora", resultId: "lufa-lufa" },
      ],
    },
  ],
  results: [
    {
      id: "grifinoria",
      name: "Grifinória",
      text: "Coragem é o seu sobrenome! Você encara o perigo de frente, defende os amigos sem pensar duas vezes e tem aquele coração de leão que não aceita ver injustiça. O Chapéu Seletor nem precisou pensar muito.",
    },
    {
      id: "sonserina",
      name: "Sonserina",
      text: "Ambicioso, esperto e dono de uma estratégia afiada. Você sabe exatamente onde quer chegar e encontra o caminho — de preferência o mais inteligente. Sonserina não é sobre ser vilão: é sobre saber o seu valor.",
    },
    {
      id: "corvinal",
      name: "Corvinal",
      text: "Mente curiosa, criatividade de sobra e amor por aprender. Você é quem resolve o enigma que ninguém mais entendeu e ainda explica sorrindo. A águia da Corvinal voa alto — igualzinho às suas ideias.",
    },
    {
      id: "lufa-lufa",
      name: "Lufa-Lufa",
      text: "Leal, paciente e o amigo que todo mundo quer por perto. Você trabalha duro, trata todo mundo com justiça e nunca deixa ninguém pra trás. Pode não fazer alarde, mas é o coração de Hogwarts.",
    },
  ],
};

export const PAST_QUIZZES: Quiz[] = [
  {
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
  },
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
