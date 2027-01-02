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
  id: "qual-membro-da-sociedade-do-anel-voce-e-20270102",
  title: "Qual membro da Sociedade do Anel você é?",
  imageSlug: "senhor-dos-aneis-cacada-por-gollum-teaser-aragorn",
  imageAlt: "Close do rosto de Sméagol/Gollum sorrindo em O Senhor dos Anéis: A Caçada por Gollum",
  imageCredit: "Imagem: divulgação/Warner Bros. via Particle",
  intro:
    "Um Anel para a todos governar... e um quiz para te revelar! Responda 5 perguntas e descubra se você é o corajoso Frodo, o sábio Gandalf, o nobre Aragorn ou o fiel Sam. Quiz novo a cada 3 dias!",
  questions: [
    {
      question: "A jornada começou e o caminho é perigoso. Seu papel no grupo:",
      options: [
        { label: "Carrego a missão nas costas, mesmo com medo", resultId: "frodo" },
        { label: "Guio todo mundo com sabedoria (e umas frases misteriosas)", resultId: "gandalf" },
        { label: "Protejo o grupo e tomo a frente quando aperta", resultId: "aragorn" },
        { label: "Cuido de quem eu amo e não deixo ninguém pra trás", resultId: "sam" },
      ],
    },
    {
      question: "Escolha um lugar da Terra-média pra chamar de lar:",
      options: [
        { label: "Uma torre antiga, cheia de livros e segredos", resultId: "gandalf" },
        { label: "As florestas e estradas, sempre de passagem", resultId: "aragorn" },
        { label: "Um jardim bem cuidado, com cheiro de terra molhada", resultId: "sam" },
        { label: "Uma toca aconchegante no Condado, com chá e um bom livro", resultId: "frodo" },
      ],
    },
    {
      question: "Um inimigo poderoso bloqueia a ponte. Você...",
      options: [
        { label: "Empunho a espada e enfrento de frente, sem recuar", resultId: "aragorn" },
        { label: "Fico do lado do meu amigo, custe o que custar", resultId: "sam" },
        { label: "Encaro o perigo mesmo sabendo que sou o menor da sala", resultId: "frodo" },
        { label: "Você não passará! — e resolvo com magia e presença", resultId: "gandalf" },
      ],
    },
    {
      question: "Na hora do descanso, o que não pode faltar?",
      options: [
        { label: "Uma refeição caprichada feita pra todo mundo", resultId: "sam" },
        { label: "Um momento quieto pra pensar no que vem pela frente", resultId: "frodo" },
        { label: "Um cachimbo, uma história antiga e um conselho certeiro", resultId: "gandalf" },
        { label: "Vigiar o acampamento enquanto os outros dormem", resultId: "aragorn" },
      ],
    },
    {
      question: "Qual frase combina mais com você?",
      options: [
        { label: "\"Eu vou levar o Anel, embora eu não conheça o caminho\"", resultId: "frodo" },
        { label: "\"Um mago nunca se atrasa, nem se adianta: ele chega exatamente quando pretende\"", resultId: "gandalf" },
        { label: "\"Se com minha vida ou morte eu puder protegê-lo, eu o farei\"", resultId: "aragorn" },
        { label: "\"Eu não posso carregar o Anel por você, mas posso carregar você!\"", resultId: "sam" },
      ],
    },
  ],
  results: [
    {
      id: "frodo",
      name: "Frodo Bolseiro",
      text: "Pequeno no tamanho, gigante na coragem! Você aceita missões que ninguém mais quer, aguenta o peso do mundo nas costas e segue em frente mesmo quando tudo parece perdido. A Terra-média inteira deve uma pra você. Compartilhe e mostre seu resultado!",
    },
    {
      id: "gandalf",
      name: "Gandalf",
      text: "Sabedoria, presença e aquele timing perfeito de quem sempre chega na hora certa. Você é o conselheiro que todo grupo precisa — e quando a situação aperta, é você quem fica na ponte dizendo: você não passará! Compartilhe, mago cinzento!",
    },
    {
      id: "aragorn",
      name: "Aragorn",
      text: "Nobreza sem precisar de coroa! Você lidera pelo exemplo, protege os seus com a espada e com o coração, e todo mundo confia em você de olhos fechados. Rei por direito, amigo por escolha. Compartilhe e assuma o trono!",
    },
    {
      id: "sam",
      name: "Samwise Gamgee",
      text: "O verdadeiro herói da história! Leal até o fim, dono do coração mais puro da Terra-média e da melhor comida da jornada. Sem você, ninguém chegava a Mordor — e todo mundo sabe disso. Compartilhe e celebre o Sam que existe em você!",
    },
  ],
};

export const PAST_QUIZZES: Quiz[] = [
  {
    id: "qual-lado-da-forca-voce-e-20261230",
    title: "Qual lado da Força você é? Descubra seu personagem de Star Wars",
    imageSlug: "kotor-remake-trailer-switch-2-nintendo",
    imageAlt: "Arte de divulgação de Star Wars: Knights of the Old Republic Remake",
    imageCredit: "Imagem: arte de divulgação de Star Wars: Knights of the Old Republic Remake",
    intro:
      "Numa galáxia muito, muito distante... Responda 5 perguntas e descubra se você é o esperançoso Luke, a líder Leia, o malandro Han Solo ou o temido Darth Vader. Que a Força esteja com você! Quiz novo a cada 3 dias!",
    questions: [
      {
        question: "A rebelião chamou você pra uma missão impossível. Sua resposta:",
        options: [
          { label: "Aceito na hora: alguém precisa ter esperança", resultId: "luke" },
          { label: "Organizo o plano, distribuo as tarefas e lidero a equipe", resultId: "leia" },
          { label: "Pergunto quanto pagam... mas no fundo já topei", resultId: "han-solo" },
          { label: "Impossível é só uma palavra pra quem não tem poder", resultId: "darth-vader" },
        ],
      },
      {
        question: "Na sua nave, você é quem...",
        options: [
          { label: "Mantém todo mundo calmo e acredita até o fim", resultId: "luke" },
          { label: "Resolve a negociação difícil sem baixar a cabeça", resultId: "leia" },
          { label: "Pilota no improviso e sai de qualquer encrenca", resultId: "han-solo" },
          { label: "Entra na sala e o silêncio faz o resto", resultId: "darth-vader" },
        ],
      },
      {
        question: "Escolha um destino pra passar uns dias:",
        options: [
          { label: "Um planeta tranquilo pra treinar e meditar", resultId: "luke" },
          { label: "A capital da galáxia, onde as decisões acontecem", resultId: "leia" },
          { label: "Uma cantina movimentada, com jogo e histórias pra contar", resultId: "han-solo" },
          { label: "Minha fortaleza, longe de qualquer distração", resultId: "darth-vader" },
        ],
      },
      {
        question: "Um amigo está em perigo do outro lado da galáxia. Você...",
        options: [
          { label: "Vou resgatar, nem que precise enfrentar o Império inteiro", resultId: "luke" },
          { label: "Monto a operação de resgate com estratégia e coragem", resultId: "leia" },
          { label: "Reclamo o caminho todo, mas chego atirando pra ajudar", resultId: "han-solo" },
          { label: "Uso a situação a meu favor: todo mundo tem um preço", resultId: "darth-vader" },
        ],
      },
      {
        question: "Qual frase combina mais com você?",
        options: [
          { label: "\"Eu sou um Jedi, como meu pai antes de mim\"", resultId: "luke" },
          { label: "\"Alguém tem que salvar a nossa pele!\"", resultId: "leia" },
          { label: "\"Nunca me diga as probabilidades\"", resultId: "han-solo" },
          { label: "\"Eu acho sua falta de fé perturbadora\"", resultId: "darth-vader" },
        ],
      },
    ],
    results: [
      {
        id: "luke",
        name: "Luke Skywalker",
        text: "Esperança é o seu superpoder! Você acredita nas pessoas mesmo quando todo mundo desistiu, encara o lado sombrio de frente e nunca perde a fé de que dá pra virar o jogo. A galáxia precisa de mais gente assim. Compartilhe e que a Força esteja com você!",
      },
      {
        id: "leia",
        name: "Leia Organa",
        text: "Liderança, coragem e zero paciência pra bobagem. Você organiza a rebelião, negocia com o Senado e ainda pega no blaster quando precisa. Princesa, general e a pessoa mais competente da sala — sempre. Compartilhe e assuma o comando!",
      },
      {
        id: "han-solo",
        name: "Han Solo",
        text: "Malandro com coração de ouro! Você finge que só pensa em si (e nos créditos), mas na hora do aperto aparece pra salvar todo mundo — reclamando, claro. Improviso é seu nome do meio e sorte, sua copilota. Compartilhe e faça a corrida de Kessel!",
      },
      {
        id: "darth-vader",
        name: "Darth Vader",
        text: "Presença que impõe respeito (e um certo medo) só de entrar na sala. Você é intenso, determinado e não aceita perder — cuidado só pra não deixar o lado sombrio mandar em você. A Força é forte neste aqui. Compartilhe... se tiver coragem!",
      },
    ],
  },
  {
    id: "qual-pokemon-inicial-parceiro-ideal-20261227",
    title: "Qual Pokémon inicial é o seu parceiro ideal?",
    imageSlug: "pokemon-hbo-max-the-beginning-jornadas-dezembro",
    imageAlt: "Ash, Pikachu, Goh e Pokémon em arte de Pokémon Jornadas",
    imageCredit: "Imagem: divulgação/The Pokémon Company via Sportskeeda",
    intro:
      "O Professor Carvalho chamou você ao laboratório! Responda 5 perguntas e descubra se o seu parceiro ideal é o elétrico Pikachu, o tranquilo Bulbasaur, o corajoso Charmander ou o zoeiro Squirtle. Quiz novo a cada 3 dias!",
    questions: [
      {
        question: "Sua jornada Pokémon vai começar. Qual é o seu plano?",
        options: [
          { label: "Sair correndo atrás da primeira aventura, sem olhar pra trás", resultId: "pikachu" },
          { label: "Preparar tudo com calma e cuidar bem de quem vai comigo", resultId: "bulbasaur" },
          { label: "Mirar alto desde o dia um: quero ser o melhor que já existiu", resultId: "charmander" },
          { label: "Ir sem pressa, curtindo o caminho e rindo dos imprevistos", resultId: "squirtle" },
        ],
      },
      {
        question: "Na sua equipe, você costuma ser quem...",
        options: [
          { label: "Mantém todo mundo unido e resolve o clima pesado", resultId: "bulbasaur" },
          { label: "Puxa o grupo pra frente quando o desafio aperta", resultId: "charmander" },
          { label: "Alivia a tensão com uma piada na hora certa", resultId: "squirtle" },
          { label: "Anima a galera e não deixa ninguém desistir", resultId: "pikachu" },
        ],
      },
      {
        question: "Escolha um lugar pra acampar depois de um dia de batalhas:",
        options: [
          { label: "Perto de uma cachoeira, pra relaxar e recarregar", resultId: "squirtle" },
          { label: "Numa clareira florida, com sombra e brisa boa", resultId: "bulbasaur" },
          { label: "Numa colina aberta, de olho na próxima cidade", resultId: "pikachu" },
          { label: "Ao redor de uma fogueira, planejando a próxima vitória", resultId: "charmander" },
        ],
      },
      {
        question: "Um rival apareceu desafiando você pra batalha. Sua reação:",
        options: [
          { label: "Aceito na hora: desafio é o meu combustível", resultId: "charmander" },
          { label: "Sorrio, analiso o oponente e espero a brecha certa", resultId: "squirtle" },
          { label: "Confio na ligação com meu parceiro e vou com tudo", resultId: "pikachu" },
          { label: "Mantenho a calma e uso a estratégia que treinei", resultId: "bulbasaur" },
        ],
      },
      {
        question: "Qual frase combina mais com o seu jeito de treinar?",
        options: [
          { label: "\"Devagar e sempre, crescendo um pouco a cada dia\"", resultId: "bulbasaur" },
          { label: "\"Se der errado, a gente ri, aprende e tenta de novo\"", resultId: "squirtle" },
          { label: "\"Amizade de verdade não cabe dentro de uma Pokébola\"", resultId: "pikachu" },
          { label: "\"Minha chama não apaga: cada derrota me deixa mais forte\"", resultId: "charmander" },
        ],
      },
    ],
    results: [
      {
        id: "pikachu",
        name: "Pikachu",
        text: "Energia pura e lealdade sem tamanho! Você é o parceiro que topa qualquer aventura, defende os amigos com um Choque do Trovão e transforma qualquer jornada em história pra contar. Só não tente te colocar numa Pokébola: você nasceu pra andar lado a lado. Compartilhe e escolha você também!",
      },
      {
        id: "bulbasaur",
        name: "Bulbasaur",
        text: "Calmo, confiável e dono de um coração gigante. Você cuida de quem está por perto, cresce no seu ritmo e floresce quando menos esperam. Na batalha e na vida, sua força é a constância — e todo mundo quer você na equipe. Compartilhe e mostre seu parceiro!",
      },
      {
        id: "charmander",
        name: "Charmander",
        text: "Coragem acesa e ambição do tamanho de um Charizard! Você encara desafios de frente, aprende com cada queda e nunca deixa a chama apagar. Quem te subestima no começo se surpreende no final. Compartilhe e assuma sua evolução!",
      },
      {
        id: "squirtle",
        name: "Squirtle",
        text: "Tranquilo, esperto e com o humor sempre carregado. Você resolve encrenca sem perder a pose, sabe a hora de avançar e a hora de relaxar na beira do lago. Leve por fora, casca dura por dentro. Compartilhe e entre pro esquadrão!",
      },
    ],
  },
  {
    id: "qual-personagem-classico-natal-geek-20261224",
    title: "Qual personagem clássico de Natal geek você é?",
    imageSlug: "classicos-geek-natal-para-rever",
    imageAlt: "Cartaz de O Grinch, com o personagem sobre a cidade de Quemlândia",
    imageCredit: "Imagem: cartaz de divulgação/Universal Pictures",
    intro:
      "É véspera de Natal! Responda 5 perguntas e descubra se você é o rabugento Grinch, o estrategista Kevin, o excêntrico Jack Skellington ou o animadíssimo Buddy. Quiz novo a cada 3 dias!",
    questions: [
      {
        question: "A decoração de Natal começou a aparecer na rua. Você...",
        options: [
          { label: "Reviro os olhos pra tanta luzinha — mas no fundo eu reparo em todas", resultId: "grinch" },
          { label: "Confiro se está tudo sob controle em casa: ninguém me pega desprevenido", resultId: "kevin" },
          { label: "Fico fascinado e já imagino misturar tudo com um toque de Halloween", resultId: "jack" },
          { label: "Entro em modo festa total: gorro na cabeça e abraço em todo mundo", resultId: "buddy" },
        ],
      },
      {
        question: "Na ceia de Natal, o seu papel na família é...",
        options: [
          { label: "O estrategista que garante o melhor lugar e o último pedaço de sobremesa", resultId: "kevin" },
          { label: "O que inventa uma tradição nova, meio estranha, pra todo mundo testar", resultId: "jack" },
          { label: "O animador oficial, que puxa o coro e não deixa ninguém quieto", resultId: "buddy" },
          { label: "O rabugento que reclama da barulheira, mas fica até o fim da festa", resultId: "grinch" },
        ],
      },
      {
        question: "Escolha o presente perfeito pra você:",
        options: [
          { label: "Algo feito à mão, com um toque sombrio e muito carinho", resultId: "jack" },
          { label: "Um abraço apertado e um cartão escrito com o coração", resultId: "buddy" },
          { label: "Silêncio, sossego e ninguém batendo na minha porta", resultId: "grinch" },
          { label: "Um kit completo pra montar projetos (e armadilhas) em casa", resultId: "kevin" },
        ],
      },
      {
        question: "Um imprevisto ameaça estragar o Natal. Você...",
        options: [
          { label: "Abraço todo mundo e lembro que o espírito natalino resolve", resultId: "buddy" },
          { label: "Primeiro comemoro por dentro... depois ajudo a consertar, sem admitir", resultId: "grinch" },
          { label: "Defendo meu território com criatividade e o que tiver em casa", resultId: "kevin" },
          { label: "Bolo um plano mirabolante pra salvar a festa do meu jeito", resultId: "jack" },
        ],
      },
      {
        question: "Sua frase oficial de Natal seria:",
        options: [
          { label: "\"Feliz Natal... tá, vai, feliz Natal pra vocês também\"", resultId: "grinch" },
          { label: "\"Aqui em casa quem manda sou eu\"", resultId: "kevin" },
          { label: "\"E se o Natal tivesse um pouquinho de Halloween?\"", resultId: "jack" },
          { label: "\"Cantar bem alto é o melhor jeito de espalhar o espírito de Natal!\"", resultId: "buddy" },
        ],
      },
    ],
    results: [
      {
        id: "grinch",
        name: "O Grinch",
        text: "Você finge que odeia o Natal, reclama da música, das luzinhas e da barulheira — mas seu coração cresce três tamanhos quando está com quem você ama. Rabugento por fora, manteiga derretida por dentro. Compartilhe e assuma de uma vez!",
      },
      {
        id: "kevin",
        name: "Kevin McCallister",
        text: "Independente, criativo e dono de um plano pra cada emergência. Você se vira sozinho, defende seu território com o que tiver em casa e ainda sobra tempo pra aproveitar a liberdade. Esqueceram de você? Problema de quem esqueceu!",
      },
      {
        id: "jack",
        name: "Jack Skellington",
        text: "Curioso, teatral e sempre em busca de uma novidade. Você mistura mundos que ninguém pensou em misturar — Halloween com Natal, por exemplo — e transforma qualquer festa numa experiência inesquecível. O rei das comemorações fora da caixa!",
      },
      {
        id: "buddy",
        name: "Buddy, o Duende",
        text: "Entusiasmo em pessoa! Você acredita no espírito de Natal com o coração inteiro, espalha alegria sem vergonha nenhuma e trata todo mundo como família. Se tem festa, você é o primeiro a chegar — de gorro, claro.",
      },
    ],
  },
  {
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
  },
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
