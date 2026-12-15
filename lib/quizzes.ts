// Quizzes do portal — quiz novo a cada 3 dias.
// Para trocar o quiz, basta substituir CURRENT_QUIZ por um novo objeto
// (mantenha os ids dos resultados únicos dentro do quiz).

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
};
