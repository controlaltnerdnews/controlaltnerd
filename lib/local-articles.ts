import { CATEGORIES } from "./site";
import { COVER_CREDITS } from "./cover-credits";
import type { Article, ArticleSource } from "./types";

/**
 * Matérias reais da primeira leva, aprovadas por Lufe em 2026-12-15
 * para publicação enquanto o WordPress não está conectado.
 *
 * Quando a API do WordPress retornar posts, eles prevalecem sobre este
 * fallback local (veja lib/wordpress.ts).
 */

interface LocalArticleSeed {
  slug: string;
  categorySlug: string;
  title: string;
  subtitle: string;
  excerpt: string;
  paragraphs: string[];
  tags: string[];
  sources: ArticleSource[];
  isRumor: boolean;
  imageSlug?: string;
  imageAlt?: string;
  publishedAt?: string;
  youtubeUrl?: string;
}

const LOCAL_ARTICLE_SEEDS: LocalArticleSeed[] = [
  {
    "slug": "dunesday-chegou-duna-parte-tres-e-vingadores-doutor-destino-disputam-a-mesma-semana",
    "categorySlug": "filmes",
    "title": "Dunesday chegou: Duna: Parte Três e Vingadores: Doutor Destino disputam a mesma semana",
    "subtitle": "Sessões antecipadas de Duna começam na terça (15) e Doutor Destino estreia na quarta (16) no Brasil",
    "excerpt": "A semana mais pesada do cinema em 2026 coloca Duna: Parte Três e Vingadores: Doutor Destino frente a frente, com sessões antecipadas a partir de 15 de dezembro.",
    "paragraphs": [
      "A disputa apelidada de Dunesday finalmente saiu do meme e entrou na grade dos cinemas brasileiros. Duna: Parte Três, conclusão da trilogia de Denis Villeneuve, tem sessões antecipadas nos dias 15 e 16 de dezembro ocupando as salas IMAX da UCI, antes da estreia nacional em 17 de dezembro.",
      "Do outro lado, Vingadores: Doutor Destino estreia no Brasil na quarta-feira, 16 de dezembro, com primeiras sessões a partir das 0h01 nas salas XPLUS e 4DX da UCI. É o retorno dos irmãos Russo à Marvel, com Robert Downey Jr. agora como o vilão Victor von Doom.",
      "Para quem quer ver os dois sem maratona no mesmo dia, a ordem mais confortável é Duna no IMAX na terça e Doutor Destino num horário normal na quarta. A pré-venda dos dois filmes já está aberta nas principais redes."
    ],
    "tags": [
      "duna-parte-tres",
      "vingadores-doutor-destino",
      "dunesday",
      "cinema"
    ],
    "sources": [
      {
        "nome": "Omelete — UCI anuncia sessões antecipadas",
        "url": "https://www.omelete.com.br/filmes/uci-anuncia-sessoes-antecipadas-duna-parte-3-vingadores-doutor-destino"
      },
      {
        "nome": "Sopa Cultural — estreias no Brasil",
        "url": "https://sopacultural.com/vingadores-duna-estreias-brasil-ingressos/"
      }
    ],
    "isRumor": false
  },
  {
    "slug": "streaming-da-semana-beast-games-3-only-murders-e-ray-gunn-lideram-as-estreias",
    "categorySlug": "series",
    "title": "Streaming da semana: Beast Games 3, Only Murders e Ray Gunn lideram as estreias",
    "subtitle": "De 14 a 20 de dezembro, Netflix, Prime Video, Disney+ e HBO Max recebem novidades para maratonar",
    "excerpt": "Beast Games volta ao Prime Video, Only Murders in London ganha episódios no Disney+ e a animação Ray Gunn chega à Netflix nesta semana.",
    "paragraphs": [
      "Quem prefere o sofá ao cinema também tem semana cheia. Na quarta-feira (16), o Prime Video estreia a terceira temporada de Beast Games, o reality do MrBeast, com os três primeiros episódios de uma vez.",
      "Na terça (15), o Disney+ libera novos episódios da sexta temporada de Only Murders in London. E na sexta (18), a Netflix recebe Ray Gunn, nova animação do diretor de Os Incríveis, além das séries Sunshine Girls e Terra Descansada ao longo da semana.",
      "A HBO Max aposta no terror com o novo filme de Resident Evil, dirigido por Zach Cregger, previsto para sexta-feira (18). Vale conferir a disponibilidade no seu plano antes de montar a maratona."
    ],
    "tags": [
      "streaming",
      "beast-games",
      "only-murders",
      "netflix"
    ],
    "sources": [
      {
        "nome": "Oficina da Net — lançamentos de 14 a 20 de dezembro",
        "url": "https://www.oficinadanet.com.br/entretenimento/74876-lancamentos-netflix-hbo-max-prime-video-disney-plus-14-a-20-dezembro-2026"
      }
    ],
    "isRumor": false
  },
  {
    "slug": "silver-palace-chega-gratis-e-gta-vi-segue-reinando-depois-do-the-game-awards",
    "categorySlug": "games",
    "title": "Silver Palace chega grátis e GTA VI segue reinando depois do The Game Awards",
    "subtitle": "RPG de investigação em mundo aberto estreia nesta segunda (14) para PS5, PC e celular",
    "excerpt": "Silver Palace, RPG gratuito feito na Unreal Engine 5, estreia hoje; nos bastidores, GTA VI continua sendo o assunto após vencer o Jogo do Ano.",
    "paragraphs": [
      "A semana de games começa com lançamento gratuito: Silver Palace chega nesta segunda-feira (14) para PS5, PC, iOS e Android. É um RPG de ação e investigação em mundo aberto, feito na Unreal Engine 5, em que você é um detetive numa cidade de inspiração vitoriana.",
      "O jogo é gratuito para baixar, mas tem compras dentro dele — então vale entrar sabendo que nem tudo vem liberado de graça.",
      "Fora isso, é uma semana calma de lançamentos grandes, e o assunto ainda é o The Game Awards: GTA VI levou o Jogo do Ano e venceu quase todas as categorias em que concorria, perdendo só Direção de Arte para o remake de Zelda: Ocarina of Time."
    ],
    "tags": [
      "silver-palace",
      "gta-vi",
      "the-game-awards",
      "games"
    ],
    "sources": [
      {
        "nome": "Caldeirão Pop — lançamentos da semana",
        "url": "https://caldeiraopopoficial.substack.com/p/lancamentos-da-semana-14-a-20-dezembro-2026"
      }
    ],
    "isRumor": false
  },
  {
    "slug": "jump-festa-2027-vem-ai-o-fim-de-semana-que-promete-mexer-com-os-animes-da-shonen-jump",
    "categorySlug": "animes",
    "title": "Jump Festa 2027 vem aí: o fim de semana que promete mexer com os animes da Shonen Jump",
    "subtitle": "Evento acontece nas madrugadas de sábado (19) e domingo (20) no YouTube da Shonen Jump",
    "excerpt": "A Jump Festa 2027 ocupa o próximo fim de semana com novidades dos animes da Shonen Jump; na Netflix, One Piece e Black Butler ganham temporadas nesta terça.",
    "paragraphs": [
      "Fã de anime já pode preparar o café: a Jump Festa 2027 acontece neste fim de semana, nas madrugadas de sábado (19) e domingo (20) no horário do Brasil, com transmissão pelo YouTube da Shonen Jump e promessa de novidades das séries da revista.",
      "Antes disso, a Netflix reforça o catálogo nesta terça-feira (15) com a temporada 36 de One Piece e novas temporadas de Black Butler. Na sexta (18), chega também Evangelion: 3.0+1.01 A Esperança.",
      "É a combinação perfeita para a semana: maratona em casa durante a semana e olho grudado nos anúncios da Jump Festa no fim de semana."
    ],
    "tags": [
      "jump-festa",
      "one-piece",
      "shonen-jump",
      "animes"
    ],
    "sources": [
      {
        "nome": "Caldeirão Pop — lançamentos da semana",
        "url": "https://caldeiraopopoficial.substack.com/p/lancamentos-da-semana-14-a-20-dezembro-2026"
      },
      {
        "nome": "Oficina da Net — lançamentos de 14 a 20 de dezembro",
        "url": "https://www.oficinadanet.com.br/entretenimento/74876-lancamentos-netflix-hbo-max-prime-video-disney-plus-14-a-20-dezembro-2026"
      }
    ],
    "isRumor": false
  },
  {
    "slug": "panini-fecha-2026-com-49-volumes-jojolion-homunculus-e-o-fim-de-vinland-saga-deluxe",
    "categorySlug": "quadrinhos",
    "title": "Panini fecha 2026 com 49 volumes: Jojolion, Homunculus e o fim de Vinland Saga Deluxe",
    "subtitle": "Checklist de dezembro traz estreias aguardadas e despedidas de séries queridas",
    "excerpt": "O checklist de dezembro da Panini soma 49 volumes, com as estreias de Jojolion e Homunculus e os volumes finais de 20th Century Boys e Vinland Saga Deluxe.",
    "paragraphs": [
      "Dezembro é mês de fechar a coleção e começar outra. O checklist da Editora Panini para o último mês de 2026 reúne 49 volumes, entre novidades e continuações.",
      "Entre as estreias estão o primeiro volume de Jojolion, a oitava parte de JoJo's Bizarre Adventure, a nova edição de Homunculus, de Hideo Yamamoto, além de Bug Ego, Garota Mágica Dandelion e Yotsuba&!.",
      "Do lado das despedidas, chegam os volumes finais de 20th Century Boys – Edição Definitiva e de Vinland Saga Deluxe. Para quem coleciona, é o mês de conferir a lista completa e garantir os exemplares antes que esgotem."
    ],
    "tags": [
      "panini",
      "manga",
      "jojolion",
      "vinland-saga"
    ],
    "sources": [
      {
        "nome": "Biblioteca Brasileira de Mangás — checklist Panini dezembro 2026",
        "url": "https://blogbbm.com/2026/12/11/checklist-dezembro-de-2026-editora-panini/"
      }
    ],
    "isRumor": false
  },
  {
    "slug": "resident-evil-ganha-novo-filme-na-hbo-max-nesta-sexta",
    "categorySlug": "terror",
    "title": "Resident Evil ganha novo filme na HBO Max nesta sexta",
    "subtitle": "Longa dirigido por Zach Cregger leva a franquia de terror de volta às telas em 18 de dezembro",
    "excerpt": "O novo filme de Resident Evil, dirigido por Zach Cregger e ambientado no universo da franquia, é a principal estreia da HBO Max na semana.",
    "paragraphs": [
      "A franquia Resident Evil volta a assombrar as telas nesta semana. O novo filme inspirado nos jogos, dirigido por Zach Cregger, é a principal estreia da HBO Max e está previsto para sexta-feira, 18 de dezembro.",
      "O longa é ambientado no universo da franquia de terror que nasceu nos games e já rendeu uma longa série de adaptações para o cinema. A aposta agora é numa nova leitura desse mundo.",
      "Para quem acompanha a categoria de terror aqui do portal, é o programa certo para fechar a semana — de preferência com a luz apagada."
    ],
    "tags": [
      "resident-evil",
      "hbo-max",
      "terror",
      "zach-cregger"
    ],
    "sources": [
      {
        "nome": "Oficina da Net — lançamentos de 14 a 20 de dezembro",
        "url": "https://www.oficinadanet.com.br/entretenimento/74876-lancamentos-netflix-hbo-max-prime-video-disney-plus-14-a-20-dezembro-2026"
      }
    ],
    "isRumor": false
  },
  {
    "slug": "ichi-the-killer-vai-virar-anime-feito-quase-inteiramente-com-inteligencia-artificial",
    "categorySlug": "tecnologia",
    "title": "Ichi the Killer vai virar anime feito quase inteiramente com inteligência artificial",
    "subtitle": "Projeto das produtoras Stars Collective e CC Entertainment adapta direto o mangá cult de Hideo Yamamoto",
    "excerpt": "O mangá cult Ichi the Killer ganhará anime produzido quase todo com IA, em projeto que promete expandir a história original dos anos 90.",
    "paragraphs": [
      "Um dos mangás mais controversos dos anos 90 vai ganhar uma adaptação à altura da polêmica. Ichi the Killer, de Hideo Yamamoto, terá um novo anime produzido quase inteiramente com inteligência artificial, em projeto liderado pelas produtoras Stars Collective e CC Entertainment.",
      "A ideia é adaptar diretamente o mangá, e não o filme de 2001 dirigido por Takashi Miike, abrindo espaço para tramas e personagens que ficaram de fora da versão em live-action. A IA entra em todas as etapas, da concepção visual ao acabamento das imagens.",
      "O projeto ainda está em desenvolvimento, sem data de lançamento divulgada. Mas já levanta a pergunta que vai acompanhar a indústria nos próximos anos: até onde a IA pode ir na animação sem apagar a mão do artista?"
    ],
    "tags": [
      "inteligencia-artificial",
      "ichi-the-killer",
      "anime",
      "tecnologia"
    ],
    "sources": [
      {
        "nome": "Mirai Broadcast — Ichi the Killer terá anime com IA",
        "url": "https://miraibroadcast.com/ichi-the-killer-tera-anime-ia-amplia-historia-yamamoto/"
      }
    ],
    "isRumor": false
  },
  {
    "slug": "episodio-071-o-trailer-final-de-vingadores-doutor-destino-e-o-que-assistir-antes-do-filme",
    "youtubeUrl": "https://www.youtube.com/watch?v=Wb8Tq_HD4E8",
    "categorySlug": "podcast",
    "title": "Episódio 071: o trailer final de Vingadores: Doutor Destino e o que assistir antes do filme",
    "subtitle": "Lufe, Bruno e Dani analisam o trailer, os detalhes escondidos e as teorias do MCU",
    "excerpt": "No episódio 071 do Ctrl+Alt+Nerd, Lufe, Bruno e Dani destrincham o trailer final de Doutor Destino e montam o guia do que assistir antes da estreia.",
    "paragraphs": [
      "A semana do Dunesday pede preparação, e o episódio 071 do Ctrl+Alt+Nerd é o aquecimento perfeito para Vingadores: Doutor Destino. Lufe, Bruno e Dani analisam o trailer final do filme, os detalhes que passam despercebidos e as principais teorias do MCU.",
      "O episódio também monta um guia do que assistir antes de entrar na sala de cinema, para chegar na estreia com a memória fresca dos filmes essenciais.",
      "Dá o play no Spotify e vem com a gente: cultura pop sem precisar reiniciar."
    ],
    "tags": [
      "ctrl-alt-nerd",
      "podcast",
      "vingadores-doutor-destino",
      "episodio-071"
    ],
    "sources": [
      {
        "nome": "Ctrl+Alt+Nerd no Spotify",
        "url": "https://open.spotify.com/show/7b6c82H9hRwRsrf5YpxS7h"
      }
    ],
    "isRumor": false
  },
{
  "slug": "vingadores-doutor-destino-primeiras-reacoes-critica-dividida",
  "categorySlug": "filmes",
  "title": "Vingadores: Doutor Destino divide a crítica nas primeiras reações, mas Doom é quase unanimidade",
  "subtitle": "Sem spoilers: embargo das críticas completas ainda não tinha caído na manhã de 15 de dezembro; reações vão de espetáculo a desastre",
  "excerpt": "As primeiras reações a Vingadores: Doutor Destino mostram um filme que empolga pela escala e por Robert Downey Jr. como Victor von Doom, mas também recebe críticas por excesso de personagens, exposição e fan service.",
  "paragraphs": [
    "A primeira onda de reações a Vingadores: Doutor Destino saiu depois da première mundial em Los Angeles, na noite de 14 de dezembro, e o retrato é de divisão. Parte dos críticos descreve o novo filme dos irmãos Russo como um espetáculo grande, sombrio e cheio de viradas; outra parte chama a experiência de inchada, confusa e dependente demais de nostalgia. Como o embargo das críticas completas estava marcado para a tarde de 15 de dezembro no horário do Pacífico, ainda não havia nota consolidada em agregadores no momento desta apuração.",
    "O ponto de encontro mais claro é Robert Downey Jr. Mesmo em textos duros com o filme, a estreia dele como Victor von Doom aparece como o elemento mais forte, com elogios ao peso ameaçador do vilão e à presença em cena. Também há menções positivas a Chris Hemsworth e Chris Evans dentro de um elenco enorme, que reúne heróis de diferentes universos da Marvel.",
    "As reclamações se concentram no tamanho da empreitada. Críticos que gostaram menos falam em trama densa, muita explicação, personagens perdidos no meio da multidão e um terceiro ato que tenta chocar mais do que amarrar emoções. Quem defende o longa responde que a ambição e o ritmo de evento são justamente o que o MCU precisava depois de anos de desgaste.",
    "Para o público brasileiro, o filme entra na semana mais disputada do ano, com sessões antecipadas antes da estreia ampla. A recomendação por enquanto é simples: trate as reações como termômetro inicial, não como veredito. A nota média e o consenso só devem ser lidos depois que as críticas completas forem publicadas e um número maior de avaliações entrar nos agregadores."
  ],
  "tags": [
    "Vingadores",
    "Doutor Destino",
    "Marvel",
    "Robert Downey Jr.",
    "crítica"
  ],
  "sources": [
    {
      "nome": "Polygon — primeiras reações e embargo das críticas",
      "url": "https://www.polygon.com/avengers-doomsday-first-reactions/"
    },
    {
      "nome": "Just Jared — reações da première e elogios a Doom",
      "url": "https://www.justjared.com/2026/12/15/avengers-doomsday-reviews-will-be-divisive-critic-warns-as-premiere-reactions-reveal-big-swings-in-marvel-movie/"
    }
  ],
  "isRumor": false,
  "imageSlug": "vingadores-doutor-destino-primeiras-reacoes-critica-dividida",
  "imageAlt": "Arte original amarela e preta com silhueta genérica de vilão de capa diante de cidade em ruínas e heróis desfocados ao fundo, sem rostos, logos ou personagens reconhecíveis.",
  "publishedAt": "2026-12-15T09:55:00-03:00"
},
{
  "slug": "senhor-dos-aneis-cacada-por-gollum-teaser-aragorn",
    "youtubeUrl": "https://www.youtube.com/watch?v=xzusELQ8lJU",
  "categorySlug": "filmes",
  "title": "O Senhor dos Anéis: A Caçada por Gollum ganha teaser e apresenta o novo Aragorn",
  "subtitle": "Andy Serkis volta a dirigir e interpretar Gollum; estreia está marcada para dezembro de 2027",
  "excerpt": "O primeiro teaser de A Caçada por Gollum confirma retornos de Ian McKellen, Elijah Wood e Lee Pace, além de Jamie Dornan como Aragorn e Kate Winslet e Anya Taylor-Joy em papéis novos.",
  "paragraphs": [
    "A Terra-média voltou a aparecer. A Warner Bros. lançou em 14 de dezembro o primeiro teaser de O Senhor dos Anéis: A Caçada por Gollum, novo filme live-action da franquia dirigido por Andy Serkis, que também retorna ao papel de Gollum/Sméagol. A prévia é curta e vende principalmente atmosfera, rostos conhecidos e a promessa de uma história anterior à formação da Sociedade do Anel.",
    "Entre os retornos estão Ian McKellen como Gandalf, Elijah Wood como Frodo e Lee Pace como Thranduil. A maior mudança é Aragorn: Jamie Dornan assume o andarilho conhecido como Passolargo, papel eternizado por Viggo Mortensen na trilogia original. O elenco ainda traz Kate Winslet como Marigol, Anya Taylor-Joy como Seren e Leo Woodall como Halvard.",
    "A história se passa entre O Hobbit e O Senhor dos Anéis, período em que Gandalf e Aragorn procuram Gollum antes que ele revele informações perigosas sobre o Um Anel. O teaser não entrega a trama em detalhes, mas reforça que o projeto quer ser continuação do universo de Peter Jackson, e não um reboot.",
    "A estreia norte-americana está marcada para 17 de dezembro de 2027, com lançamento internacional começando dias antes. Até lá, a pergunta que vai acompanhar o filme é se a franquia consegue justificar mais uma volta à Terra-média sem viver apenas da memória afetiva do público."
  ],
  "tags": [
    "O Senhor dos Anéis",
    "Gollum",
    "Andy Serkis",
    "Warner Bros.",
    "fantasia"
  ],
  "sources": [
    {
      "nome": "HeadlinesXtra — teaser, elenco e data",
      "url": "https://headlinesxtra.com/2026/12/15/lord-of-the-rings-hunt-for-gollum-first-teaser-trailer-cast-december-2026/"
    },
    {
      "nome": "Particle — estreia do teaser",
      "url": "https://particle.news/story/first-teaser-debuts-for-the-lord-of-the-rings-the-hunt-for-gollum"
    }
  ],
  "isRumor": false,
  "imageSlug": "senhor-dos-aneis-cacada-por-gollum-teaser-aragorn",
  "imageAlt": "Arte original de montanhas, caverna escura e anel dourado genérico sobre pedra, em preto, amarelo e cinza, sem personagens ou símbolos da franquia.",
  "publishedAt": "2026-12-15T09:54:00-03:00"
},
{
  "slug": "king-trailer-shah-rukh-khan-suhana-estreia-natal",
    "youtubeUrl": "https://www.youtube.com/watch?v=ICA0FzFn1eE",
  "categorySlug": "filmes",
  "title": "King ganha trailer e coloca Shah Rukh Khan ao lado da filha Suhana no cinema",
  "subtitle": "Thriller de ação indiano estreia mundialmente em 24 de dezembro, na semana mais cheia do ano",
  "excerpt": "Depois de um adiamento de um dia, o trailer de King foi lançado em 15 de dezembro e apresenta Shah Rukh Khan e Suhana Khan juntos pela primeira vez na tela grande.",
  "paragraphs": [
    "O trailer de King finalmente saiu em 15 de dezembro, um dia depois do plano original, e já posiciona o filme como um dos grandes eventos internacionais do Natal. O thriller de ação é dirigido por Siddharth Anand e traz Shah Rukh Khan em visual duro, cercado por um elenco cheio de nomes conhecidos do cinema indiano.",
    "O atrativo mais comentado é familiar: Suhana Khan, filha de Shah Rukh, faz sua estreia na tela grande dividindo cena com o pai. O elenco também reúne Deepika Padukone, Abhishek Bachchan, Anil Kapoor, Rani Mukerji e participação de Kareena Kapoor Khan, segundo a cobertura do lançamento do trailer.",
    "King chega aos cinemas do mundo em 24 de dezembro, em hindi, tâmil e telugu. A data coloca o filme logo depois da estreia de Vingadores: Doutor Destino e Duna: Parte Três, numa semana em que salas premium e atenção do público serão disputadas por franquias de vários países.",
    "Para quem acompanha cinema além de Hollywood, King é o teste de força de Bollywood no corredor de festas. O trailer vende vingança, escala e estrela; a bilheteria vai dizer se o sobrenome Khan continua capaz de transformar lançamento em acontecimento global."
  ],
  "tags": [
    "King",
    "Shah Rukh Khan",
    "Suhana Khan",
    "Bollywood",
    "trailer"
  ],
  "sources": [
    {
      "nome": "Bollywood Hungama — trailer e estreia de King",
      "url": "https://www.bollywoodhungama.com/news/bollywood/king-trailer-out-shah-rukh-khan-and-suhana-khan-lead-an-action-packed-showdown-against-bald-anil-kapoor-abhishek-bachchan-makes-a-menacing-appearance/"
    }
  ],
  "isRumor": false,
  "imageSlug": "king-trailer-shah-rukh-khan-suhana-estreia-natal",
  "imageAlt": "Arte original de ação urbana com silhuetas genéricas de pai e filha diante de skyline noturna amarela e preta, sem rostos ou logos.",
  "publishedAt": "2026-12-15T09:53:00-03:00"
},
{
  "slug": "cliff-booth-fincher-tarantino-netflix-23-dezembro",
    "youtubeUrl": "https://www.youtube.com/watch?v=RjEZaUBbUvU",
  "categorySlug": "filmes",
  "title": "Cliff Booth volta com Fincher na direção e Tarantino no roteiro; Netflix lança em 23 de dezembro",
  "subtitle": "Brad Pitt retoma o dublê de Era Uma Vez em… Hollywood em história ambientada em 1977",
  "excerpt": "As Novas Desventuras de Cliff Booth chega à Netflix em 23 de dezembro, depois de passagem limitada por salas IMAX, com David Fincher dirigindo um roteiro de Quentin Tarantino.",
  "paragraphs": [
    "Um dos lançamentos mais curiosos do fim de ano junta três nomes que raramente cabem no mesmo cartaz: Brad Pitt, David Fincher e Quentin Tarantino. As Novas Desventuras de Cliff Booth estreia na Netflix em 23 de dezembro, após uma janela curta em salas IMAX iniciada no fim de novembro.",
    "Pitt volta ao dublê Cliff Booth, personagem de Era Uma Vez em… Hollywood, agora em 1977, oito anos depois dos acontecimentos do filme de 2019. Tarantino assina o roteiro, mas quem dirige é Fincher, conhecido por Seven, Clube da Luta e Garota Exemplar. A troca de comando é o centro da curiosidade: o texto nasce do universo tarantinesco, mas a encenação promete o controle frio de Fincher.",
    "No elenco estão Elizabeth Debicki como a agente Karen Crosby e Scott Caan como o astro de TV Charlie Peters, além de Carla Gugino e Yahya Abdul-Mateen II. A história coloca Cliff trabalhando como resolvedor de problemas em Hollywood, longe do banco do passageiro e mais perto dos bastidores sujos da indústria.",
    "Com duração longa e classificação adulta, o filme não parece feito para consumo distraído de feriado. É aposta de prestígio da Netflix para fechar o ano e, para fãs de cinema, talvez o encontro criativo mais improvável de dezembro."
  ],
  "tags": [
    "Cliff Booth",
    "Brad Pitt",
    "David Fincher",
    "Quentin Tarantino",
    "Netflix"
  ],
  "sources": [
    {
      "nome": "FilmBuzz — trailer, elenco e data na Netflix",
      "url": "https://filmbuzz.online/posts/cliff-booth-trailer-brad-pitt-netflix-fixer-december-2026"
    },
    {
      "nome": "Minuto Nerd — filmes da Netflix no fim de dezembro",
      "url": "https://minutonerd.com.br/cinema/netflix-filmes-que-chegam-no-fim-de-dezembro/"
    }
  ],
  "isRumor": false,
  "imageSlug": "cliff-booth-fincher-tarantino-netflix-23-dezembro",
  "imageAlt": "Arte original noir de dublê genérico de jaqueta encostado em carro antigo sob letreiro de cinema apagado, amarelo e preto, sem rostos ou marcas.",
  "publishedAt": "2026-12-15T09:52:00-03:00"
},
{
  "slug": "marcha-das-oncas-fernanda-torres-netflix-pantanal",
  "categorySlug": "filmes",
  "title": "Marcha das Onças leva o Pantanal ao mundo com narração de Fernanda Torres",
  "subtitle": "Documentário brasileiro estreia na Netflix em 22 de dezembro após cinco anos de filmagens",
  "excerpt": "Dirigido por Lawrence Wahba, Marcha das Onças acompanha uma família de onças-pintadas no Pantanal e é apresentado como o primeiro documentário de natureza da Netflix criado e produzido na América Latina.",
  "paragraphs": [
    "O Brasil entra na reta final de dezembro com um lançamento de alcance global. Marcha das Onças estreia na Netflix em 22 de dezembro, com direção de Lawrence Wahba e narração de Fernanda Torres como a voz de Patrícia, matriarca de uma família de onças-pintadas do Pantanal mato-grossense.",
    "O documentário acompanha Marcela e Rio, jovens herdeiros dessa linhagem, em uma jornada de aprendizado e sobrevivência na região do Encontro das Águas. A produção envolveu 46 semanas de filmagem, 26 expedições e cinco anos de trabalho, segundo a cobertura especializada, combinando observação de vida selvagem com uma narrativa emocional guiada pela matriarca.",
    "A Embratur destacou o filme como vitrine internacional do Pantanal e do turismo de natureza, com distribuição prevista para mais de 190 países. Também chamou a produção de primeiro documentário de natureza da Netflix para a América Latina criado e produzido no Brasil, um marco para o audiovisual nacional no streaming.",
    "Num mês dominado por super-heróis e franquias, Marcha das Onças oferece outro tipo de espetáculo: paciência, território e animais reais filmados de perto. Para o público brasileiro, é chance de ver o Pantanal tratado com escala de cinema global sem sair de casa."
  ],
  "tags": [
    "Marcha das Onças",
    "Fernanda Torres",
    "Netflix",
    "Pantanal",
    "documentário"
  ],
  "sources": [
    {
      "nome": "Embratur — documentário e estreia global",
      "url": "https://embratur.com.br/noticias/embratur-conecta-documentario-da-netflix-sobre-oncas-do-pantanal-a-estrategia-de-turismo-regenerativo"
    },
    {
      "nome": "TELA VIVA — bastidores e filmagens",
      "url": "https://telaviva.com.br/14/12/2026/marcha-das-oncas-combina-tecnologia-e-narrativa-para-retratar-oncas-do-pantanal/"
    }
  ],
  "isRumor": false,
  "imageSlug": "marcha-das-oncas-fernanda-torres-netflix-pantanal",
  "imageAlt": "Arte original de onça-pintada genérica em margem de rio do Pantanal ao entardecer, com paleta amarela, preta e verde escura, sem texto.",
  "publishedAt": "2026-12-15T09:51:00-03:00"
},
{
  "slug": "harry-potter-serie-hbo-estreia-natal-trailer-final",
    "youtubeUrl": "https://www.youtube.com/watch?v=5wUzpKCAD6k",
  "categorySlug": "series",
  "title": "Série de Harry Potter estreia no Natal com dois episódios e trailer final já no ar",
  "subtitle": "Nova adaptação de A Pedra Filosofal chega à HBO e ao HBO Max em 25 de dezembro, às 5h de Brasília",
  "excerpt": "O trailer final da série de Harry Potter foi divulgado após a CCXP26 e confirma a estreia simultânea no Brasil com dois episódios na manhã de Natal.",
  "paragraphs": [
    "A nova série de Harry Potter tem data e hora para começar a disputa pela memória afetiva dos fãs: 25 de dezembro, às 5h da manhã no horário de Brasília, na HBO e no HBO Max, com os dois primeiros episódios liberados de uma vez. A primeira temporada adapta Harry Potter e a Pedra Filosofal em oito episódios.",
    "O trailer final foi divulgado em 8 de dezembro, depois de exibição na CCXP26, e mostra a passagem de Harry da casa dos Dursley para Hogwarts, o encontro com Rony e Hermione e o tom mais seriado da nova adaptação. Dominic McLaughlin vive Harry, Arabella Stanton interpreta Hermione e Alastair Stout é Rony.",
    "Entre os adultos, John Lithgow assume Alvo Dumbledore, Janet McTeer vive Minerva McGonagall, Paapa Essiedu interpreta Severo Snape e Nick Frost é Rúbeo Hagrid. A estratégia da HBO é reconstruir os livros com mais tempo de tela do que os filmes tiveram, uma temporada para cada volume.",
    "A estreia no Natal coloca a série no centro das maratonas de fim de ano e também sob comparação inevitável com os longas. A pergunta não é só se Hogwarts continua mágica, mas se uma nova geração vai aceitar trocar os rostos que definiu a franquia por quase 25 anos."
  ],
  "tags": [
    "Harry Potter",
    "HBO",
    "HBO Max",
    "série",
    "CCXP26"
  ],
  "sources": [
    {
      "nome": "SuperHero Brasil — trailer final e estreia",
      "url": "https://superherobrasil.com.br/2026/12/08/serie-de-harry-potter-trailer-final/"
    },
    {
      "nome": "TV Insider — data, elenco e formato",
      "url": "https://www.tvinsider.com/1123843/harry-potter-tv-series-2026-premiere-date-cast-plot-details/?srsltid=AfmBOooJ5OU64BUSAxP3MMTiX6-c8pOndNMRBwthmzxQ-peW9uDNxW7O"
    }
  ],
  "isRumor": false,
  "imageSlug": "harry-potter-serie-hbo-estreia-natal-trailer-final",
  "imageAlt": "Arte original de castelo escolar genérico sobre lago à noite, trem distante e céu amarelo/preto, sem personagens, brasões ou logos.",
  "publishedAt": "2026-12-15T09:50:00-03:00"
},
{
  "slug": "emily-em-paris-temporada-final-netflix-24-dezembro",
    "youtubeUrl": "https://www.youtube.com/watch?v=1pYYKv9bjLs",
  "categorySlug": "series",
  "title": "Emily em Paris se despede: temporada final chega à Netflix em 24 de dezembro",
  "subtitle": "Sexto ano terá 10 episódios, passagem por Grécia e Mônaco e decisão definitiva de Emily",
  "excerpt": "A sexta e última temporada de Emily em Paris estreia na véspera de Natal com Lily Collins de volta e uma rota que sai de Paris para o Mediterrâneo antes do retorno à capital francesa.",
  "paragraphs": [
    "Emily Cooper tem data para fazer as malas pela última vez. A sexta e final temporada de Emily em Paris estreia na Netflix em 24 de dezembro, com os 10 episódios liberados de uma vez. Lily Collins retorna como Emily, acompanhada por Ashley Park, Philippine Leroy-Beaulieu, Lucas Bravo e outros rostos conhecidos da série.",
    "Depois das passagens por Roma e Veneza, a temporada final leva Emily à Grécia e a Mônaco, incluindo a despedida de solteira de Mindy, antes de voltar a Paris para fechar escolhas de carreira e coração. A sinopse oficial fala em uma nova fase de ambição e romance, com conflitos profissionais e relações mudando o rumo da protagonista.",
    "A Netflix confirmou em 2026 que o sexto ano seria o encerramento, e o trailer final saiu no começo de dezembro. O criador Darren Star e Lily Collins trataram a despedida como fechamento de ciclo de uma série que virou fenômeno de moda, turismo e conversa nas redes, mesmo dividindo a crítica.",
    "Para maratonar, a data é perfeita e cruel: véspera de Natal, temporada completa e promessa de respostas. Quem acompanhou Emily desde 2020 vai descobrir se Paris era destino, fase ou apenas o cenário mais bonito de uma escolha maior."
  ],
  "tags": [
    "Emily em Paris",
    "Netflix",
    "Lily Collins",
    "temporada final",
    "série"
  ],
  "sources": [
    {
      "nome": "Entertainment Weekly — guia da temporada final",
      "url": "https://ew.com/emily-in-paris-season-6-release-date-trailer-cast-12356998"
    },
    {
      "nome": "People — trailer e despedida da série",
      "url": "https://people.com/emily-in-paris-trailer-teases-new-romance-lily-collins-12294279"
    }
  ],
  "isRumor": false,
  "imageSlug": "emily-em-paris-temporada-final-netflix-24-dezembro",
  "imageAlt": "Arte original de rua parisiense genérica com cafés, malas coloridas e torre distante estilizada em amarelo e preto, sem rostos ou logos.",
  "publishedAt": "2026-12-15T09:49:00-03:00"
},
{
  "slug": "percy-jackson-3-temporada-final-4-temporada-sem-confirmacao",
  "categorySlug": "series",
  "title": "Percy Jackson termina a 3ª temporada com gancho forte, mas 4ª ainda não foi confirmada",
  "subtitle": "Episódios finais chegaram ao Disney+ em 11 de dezembro; renovação segue sem anúncio oficial",
  "excerpt": "A terceira temporada de Percy Jackson e os Olimpianos terminou com oito episódios e um final que aponta para A Batalha do Labirinto, mas a Disney ainda não anunciou oficialmente o quarto ano.",
  "paragraphs": [
    "Percy Jackson e os Olimpianos fechou a terceira temporada no Disney+ em 11 de dezembro, com os episódios 7 e 8 lançados juntos. O ano adaptou A Maldição do Titã, terceiro livro de Rick Riordan, e manteve o formato de oito capítulos liberados em pares semanais desde 20 de novembro.",
    "Sem entregar todos os detalhes para quem ainda vai maratonar, o final deixa Percy em situação extrema e empurra a história para o território de A Batalha do Labirinto, quarto livro da saga. É um gancho claro de continuação, construído para manter a conversa acesa depois dos créditos.",
    "O problema é que, até a checagem desta semana, a Disney não tinha anunciado oficialmente a quarta temporada. Reportagens sobre o final apontam que a decisão pode depender da audiência e lembram que o próprio Rick Riordan tratou a renovação como algo ainda não garantido, apesar dos sinais narrativos.",
    "Para os fãs, a temporada entrega o que a série vem prometendo: mais fidelidade ao espírito dos livros e um arco maior em construção. Agora falta a parte menos mágica do Olimpo corporativo: a confirmação de que a próxima missão vai mesmo sair do papel."
  ],
  "tags": [
    "Percy Jackson",
    "Disney+",
    "Rick Riordan",
    "série",
    "renovação"
  ],
  "sources": [
    {
      "nome": "Observatório do Cinema — final e situação da 4ª temporada",
      "url": "https://observatoriodocinema.com.br/series/percy-jackson-final-3-temp-revela-sobre-4/"
    },
    {
      "nome": "Reciclando Geek — calendário e renovação não anunciada",
      "url": "https://reciclandogeek.com.br/percy-jackson-temporada-3-final-temporada-4/"
    }
  ],
  "isRumor": false,
  "imageSlug": "percy-jackson-3-temporada-final-4-temporada-sem-confirmacao",
  "imageAlt": "Arte original de jovem herói genérico de costas diante de fenda luminosa e colunas gregas, em azul escuro, amarelo e preto, sem rostos ou símbolos oficiais.",
  "publishedAt": "2026-12-15T09:48:00-03:00"
},
{
  "slug": "sunshine-girls-netflix-estreia-serie-adolescente",
  "categorySlug": "series",
  "title": "Sunshine Girls estreia na Netflix com drama adolescente em episódios curtinhos",
  "subtitle": "Primeira parte tem 10 capítulos e acompanha Olivia após mudança de Nova York para a Califórnia",
  "excerpt": "Criada por Rob Fishman e Nuria Anson, Sunshine Girls chegou à Netflix em 15 de dezembro com Alma Marian, Isabella Fowler e Erin Rose Park como trio principal.",
  "paragraphs": [
    "A Netflix colocou no ar em 15 de dezembro a primeira parte de Sunshine Girls, série adolescente criada por Rob Fishman e Nuria Anson. São 10 episódios iniciais de uma temporada planejada com 20 capítulos em duas partes, ainda sem data anunciada para a segunda metade.",
    "A história acompanha Olivia, vivida por Alma Marian, uma adolescente nova-iorquina que precisa recomeçar na Califórnia depois da separação dos pais. Na nova escola, ela se aproxima de Taylor, interpretada por Isabella Fowler, e Riley, papel de Erin Rose Park, formando um trio de personalidades bem diferentes.",
    "A série vem da Brat TV, conhecida por produções juvenis nascidas no YouTube, e aposta em episódios mais curtos e linguagem de rede social sem virar formato vertical. É uma tentativa da Netflix de ocupar o espaço entre o conteúdo infantil e os dramas adolescentes mais adultos do catálogo.",
    "Para quem procura maratona leve de fim de ano, Sunshine Girls entra como opção rápida: escola nova, amizade, romance e identidade, em capítulos feitos para assistir um atrás do outro no celular ou na TV."
  ],
  "tags": [
    "Sunshine Girls",
    "Netflix",
    "série adolescente",
    "Brat TV",
    "estreia"
  ],
  "sources": [
    {
      "nome": "Screen Rant — estreia, formato e elenco",
      "url": "https://screenrant.com/sunshine-girls-season-1-review/"
    },
    {
      "nome": "MovieNews — primeiros 10 episódios",
      "url": "https://movienews.top/news/sunshine-girls-premieres-on-netflix-december-15-with-first-10-episodes"
    }
  ],
  "isRumor": false,
  "imageSlug": "sunshine-girls-netflix-estreia-serie-adolescente",
  "imageAlt": "Arte original de três amigas genéricas de costas diante de escola californiana ensolarada, paleta amarela, rosa suave e preto, sem rostos reconhecíveis.",
  "publishedAt": "2026-12-15T09:47:00-03:00"
},
{
  "slug": "carminha-avenida-brasil-novelinha-vertical-globoplay",
  "categorySlug": "series",
  "title": "Carminha volta em novelinha vertical no Globoplay antes de Avenida Brasil 2",
  "subtitle": "Microdrama reedita cenas de 2012 focando no duelo entre Carminha e Nina; sete capítulos são gratuitos",
  "excerpt": "O Globoplay lançou em 15 de dezembro Carminha de Avenida Brasil, edição vertical para celular que prepara o público para a continuação da novela em janeiro de 2027.",
  "paragraphs": [
    "Carminha está de volta, agora em formato de celular. O Globoplay lançou em 15 de dezembro Carminha de Avenida Brasil, novelinha vertical que reedita cenas da trama de 2012 para concentrar a história no embate psicológico entre a vilã de Adriana Esteves e Nina, vivida por Débora Falabella.",
    "A proposta é transformar um dos duelos mais famosos da TV brasileira em microdrama de consumo rápido, com episódios pensados para a tela em pé. Os sete primeiros capítulos ficam liberados para não assinantes no aplicativo; o restante é exclusivo para assinantes do Globoplay.",
    "O lançamento funciona como aquecimento para Avenida Brasil 2, continuação escrita por João Emanuel Carneiro com estreia prevista para 25 de janeiro de 2027 na faixa das nove da TV Globo. Na nova fase, Carminha retorna ao Divino tentando reconstruir a imagem depois de anos fora de cena.",
    "É também um sinal de como as plataformas brasileiras estão tratando o catálogo: novelas clássicas viram cortes verticais, produtos de nostalgia e ponte para estreias. Para quem viveu o fenômeno de 2012, a pergunta é se o barraco continua tão bom em capítulos de poucos minutos."
  ],
  "tags": [
    "Carminha",
    "Avenida Brasil",
    "Globoplay",
    "novela vertical",
    "Adriana Esteves"
  ],
  "sources": [
    {
      "nome": "Zappeando — formato e estreia da novelinha",
      "url": "https://zappeando.com.br/novelas/como-sera-novela-vertical-avenida-brasil-sobre-carminha"
    },
    {
      "nome": "Portal da TV — capítulos gratuitos e formato vertical",
      "url": "https://portaldatv.com.br/globoplay-novelas-verticais-dezembro-carminha-guerreiros-do-sol/"
    }
  ],
  "isRumor": false,
  "imageSlug": "carminha-avenida-brasil-novelinha-vertical-globoplay",
  "imageAlt": "Arte original de duas silhuetas femininas genéricas em confronto diante de rua de bairro e tela de celular gigante, amarelo e preto, sem rostos ou logos.",
  "publishedAt": "2026-12-15T09:46:00-03:00"
},
{
  "slug": "path-of-exile-2-versao-1-0-gratis",
  "categorySlug": "games",
  "title": "Path of Exile 2 sai do acesso antecipado e vira gratuito na versão 1.0",
  "subtitle": "Lançamento de 11 de dezembro completa a campanha e adiciona duas classes",
  "excerpt": "A versão 1.0 de Path of Exile 2 chegou em 11 de dezembro de 2026, encerrou o acesso antecipado pago e liberou o RPG de ação gratuitamente no PC, PS5 e Xbox Series X|S.",
  "paragraphs": [
    "Path of Exile 2 finalmente deixou o acesso antecipado. A versão 1.0 foi lançada em 11 de dezembro de 2026 e transformou o RPG de ação da Grinding Gear Games em um jogo gratuito no PC, no PlayStation 5 e no Xbox Series X|S.",
    "A atualização é bem maior do que uma simples troca de número. Ela adiciona os Atos 5 e 6, completando uma campanha de seis atos, além das classes Duelist e Shadow. A nova liga Conquerors of Wraeclast também faz parte do pacote de estreia.",
    "Para quem acompanhou o período de testes, o lançamento marca a passagem definitiva para a fase pública do jogo. Para quem esperou do lado de fora, é o momento de entrar sem pagar pelo acesso inicial e conhecer a campanha completa desde o começo.",
    "Como em todo lançamento grande de jogo online, vale conferir o tamanho do download e as notas de atualização da plataforma escolhida antes de começar. A Grinding Gear Games também publicou correções nos dias seguintes à estreia, algo comum em uma virada dessa escala."
  ],
  "tags": [
    "Path of Exile 2",
    "Grinding Gear Games",
    "RPG de ação",
    "PC",
    "PS5",
    "Xbox Series"
  ],
  "sources": [
    {
      "nome": "HypeWire — lançamento da versão 1.0",
      "url": "https://hypewire.fyi/path-of-exile-2/path-of-exile-2-1-0-release-date-and-time/"
    },
    {
      "nome": "GameBlast — calendário de dezembro de 2026",
      "url": "https://www.gameblast.com.br/2026/12/lancamentos-calendario-jogos-dezembro.html"
    }
  ],
  "isRumor": false,
  "imageSlug": "path-of-exile-2-versao-1-0-gratis",
  "imageAlt": "Arte original amarela e preta de um portal sombrio se abrindo sobre ruínas de fantasia, com silhuetas genéricas de guerreiros e magos, sem logotipos ou personagens reconhecíveis.",
  "publishedAt": "2026-12-15T09:45:00-03:00"
},
{
  "slug": "silksong-sea-of-sorrow-expansao-gratis",
  "categorySlug": "games",
  "title": "Silksong ganha Sea of Sorrow, expansão gratuita com aventura no oceano de Pharloom",
  "subtitle": "Conteúdo chegou em 11 de dezembro para quem já tem o jogo base",
  "excerpt": "Sea of Sorrow, primeira grande expansão de Hollow Knight: Silksong, foi lançada gratuitamente em 11 de dezembro de 2026 e leva Hornet para ilhas, fortalezas e cavernas submarinas.",
  "paragraphs": [
    "Hollow Knight: Silksong recebeu sua primeira grande expansão. Sea of Sorrow chegou em 11 de dezembro de 2026 como atualização gratuita para quem já possui o jogo base, sem exigir uma compra separada.",
    "Desta vez, Hornet deixa parte das terras conhecidas de Pharloom para explorar um oceano esquecido. O novo conteúdo passa por ilhas e fortalezas acima da água e desce para cavernas profundas, mantendo o clima melancólico que virou marca da série.",
    "A Team Cherry também incluiu novos chefes, personagens, ferramentas, missões e músicas de Christopher Larkin. A aventura pode ser acessada a partir da metade do Ato 2, mas o jogador precisa descobrir a entrada; quem já avançou mais recebe uma nova pista no quadro de desejos de Bellhart.",
    "É um presente de fim de ano para a comunidade e um bom motivo para voltar a Pharloom. Antes de retomar um save antigo, basta atualizar o jogo na plataforma em que ele já está instalado."
  ],
  "tags": [
    "Hollow Knight",
    "Silksong",
    "Sea of Sorrow",
    "Team Cherry",
    "Metroidvania"
  ],
  "sources": [
    {
      "nome": "GameRank Report — Sea of Sorrow disponível",
      "url": "https://gamerankreport.com/posts/silksong-sea-of-sorrow-release-date"
    },
    {
      "nome": "Steam News — horários de lançamento",
      "url": "https://store.steampowered.com/news/group/38509069/view/692028372031636493"
    }
  ],
  "isRumor": false,
  "imageSlug": "silksong-sea-of-sorrow-expansao-gratis",
  "imageAlt": "Ilustração original em amarelo, preto e branco de uma pequena viajante encapuzada diante de um mar subterrâneo luminoso e ruínas inundadas, sem copiar personagens ou arte oficial.",
  "publishedAt": "2026-12-15T09:44:00-03:00"
},
{
  "slug": "professor-layton-new-world-of-steam-lancamento",
  "categorySlug": "games",
  "title": "Professor Layton volta em The New World of Steam e estreia no PlayStation e no PC",
  "subtitle": "Novo capítulo chegou em dezembro para Switch, Switch 2, PS5 e Steam",
  "excerpt": "Professor Layton and the New World of Steam foi lançado em 10 de dezembro de 2026 no Japão, com estreia também no PS5 e no PC, plataformas inéditas para a série principal.",
  "paragraphs": [
    "O Professor Layton está de volta para uma nova investigação. Professor Layton and the New World of Steam foi lançado em 10 de dezembro de 2026 no horário japonês, com versões para Nintendo Switch, Nintendo Switch 2, PlayStation 5 e PC via Steam.",
    "A história se passa um ano depois de Professor Layton and the Unwound Future. Luke chama o professor para Steam Bison, uma cidade americana transformada por invenções movidas a vapor, onde um novo mistério espera pela dupla.",
    "Além de marcar o retorno da série principal, o lançamento amplia o alcance da franquia: é a primeira vez que um capítulo principal chega ao PlayStation e ao PC. Os quebra-cabeças foram criados com participação do grupo japonês QuizKnock, especializado em enigmas e competições de conhecimento.",
    "Para fãs antigos, é a chance de reencontrar Layton e Luke em uma aventura inédita. Para novos jogadores, a chegada simultânea a várias plataformas facilita começar justamente por este capítulo."
  ],
  "tags": [
    "Professor Layton",
    "Level-5",
    "Nintendo Switch 2",
    "PS5",
    "Steam",
    "quebra-cabeças"
  ],
  "sources": [
    {
      "nome": "JeuxPixel — data e plataformas",
      "url": "https://jeuxpixel.com/en/news/professor-layton-new-world-of-steam-release-date"
    },
    {
      "nome": "GameBlast — calendário de dezembro de 2026",
      "url": "https://www.gameblast.com.br/2026/12/lancamentos-calendario-jogos-dezembro.html"
    }
  ],
  "isRumor": false,
  "imageSlug": "professor-layton-new-world-of-steam-lancamento",
  "imageAlt": "Arte original de uma cidade vitoriana movida a vapor, com engrenagens, relógio de torre e duas silhuetas genéricas de investigador e aprendiz, em amarelo, preto e branco.",
  "publishedAt": "2026-12-15T09:43:00-03:00"
},
{
  "slug": "game-pass-doki-doki-luna-abyss-dezembro-2026",
  "categorySlug": "games",
  "title": "Game Pass recebe Doki Doki Literature Club Plus! e amplia Luna Abyss em 15 de dezembro",
  "subtitle": "Visual novel de terror psicológico entra no catálogo; Luna Abyss chega ao plano Premium",
  "excerpt": "Em 15 de dezembro de 2026, Doki Doki Literature Club Plus! entrou para o Xbox Game Pass, enquanto Luna Abyss passou a fazer parte também do plano Premium.",
  "paragraphs": [
    "O Xbox Game Pass fechou a metade de dezembro com duas novidades bem diferentes. Em 15 de dezembro de 2026, Doki Doki Literature Club Plus! entrou para o catálogo na nuvem, no Xbox Series X|S e no PC, nos planos Ultimate, Premium e PC Game Pass.",
    "A visual novel começa como uma história escolar sobre um clube de literatura, mas ficou conhecida pela virada para o terror psicológico e pelas brincadeiras com a quarta parede. É uma daquelas experiências que funcionam melhor quando o jogador sabe o mínimo possível antes de começar.",
    "Na mesma data, Luna Abyss expandiu sua presença no serviço e passou a integrar também o Game Pass Premium, além do Ultimate e do PC Game Pass. O jogo mistura aventura em primeira pessoa, plataformas e combates no estilo bullet hell em uma megastrutura sob uma lua artificial.",
    "Quem assina o serviço ganhou, portanto, duas opções opostas para a semana: uma história curta e perturbadora ou uma jornada de ação e exploração. Vale apenas conferir o plano ativo antes de baixar, porque a disponibilidade varia conforme a assinatura."
  ],
  "tags": [
    "Xbox Game Pass",
    "Doki Doki Literature Club Plus",
    "Luna Abyss",
    "Xbox Series",
    "PC"
  ],
  "sources": [
    {
      "nome": "Windows Forum — novidades de 15 de dezembro",
      "url": "https://windowsforum.com/news/game-pass-december-15-2026-doki-doki-literature-club-plus-joins-luna-abyss-adds-premium.457001/"
    },
    {
      "nome": "TrueAchievements — lista de dezembro do Game Pass",
      "url": "https://www.trueachievements.com/news/xbox-game-pass-coming-soon-wave-1-december-2026"
    }
  ],
  "isRumor": false,
  "imageSlug": "game-pass-doki-doki-luna-abyss-dezembro-2026",
  "imageAlt": "Composição original dividida entre uma sala de aula ensolarada que racha como vidro e uma lua mecânica sobre ruínas, em amarelo, preto e branco, sem personagens oficiais.",
  "publishedAt": "2026-12-15T09:42:00-03:00"
},
{
  "slug": "frostpunk-2-the-surge-expansao-final",
  "categorySlug": "games",
  "title": "Frostpunk 2: The Surge fecha as expansões com rede elétrica e tempestades como energia",
  "subtitle": "Conteúdo final de história chegou em 14 de dezembro para PC, PS5 e Xbox Series",
  "excerpt": "The Surge, terceira e última expansão de história de Frostpunk 2, foi lançada em 14 de dezembro de 2026 e leva a luta pela sobrevivência para Tesla Valley.",
  "paragraphs": [
    "Frostpunk 2 recebeu seu capítulo final de história. The Surge foi lançada em 14 de dezembro de 2026 para PC, PlayStation 5 e Xbox Series X|S como a terceira e última expansão narrativa do jogo de construção e sobrevivência da 11 bit studios.",
    "A campanha se passa em 1899, em Tesla Valley, uma região congelada do que já foi o Missouri. Em vez de continuar diretamente uma cidade antiga, o jogador enfrenta um cenário próprio, construído ao redor de uma máquina ligada ao legado de Nikola Tesla.",
    "A grande novidade é a rede elétrica. As temidas tempestades brancas, que normalmente representam destruição, também podem ser aproveitadas como fonte de energia. A decisão de como usar esse poder coloca facções rivais em lados opostos e mantém o centro da série: sobreviver exige escolhas desconfortáveis.",
    "The Surge exige o jogo base. Para quem acompanhou Frostpunk 2 desde o lançamento, é o fechamento do arco de expansões; para quem ainda não jogou, é mais um sinal de que a edição completa ficou mais robusta."
  ],
  "tags": [
    "Frostpunk 2",
    "The Surge",
    "11 bit studios",
    "estratégia",
    "PS5",
    "Xbox Series",
    "PC"
  ],
  "sources": [
    {
      "nome": "KongMNG Game Wire — lançamento de The Surge",
      "url": "https://www.kongmnggamewire.com/articles/frostpunk-2-the-surge-final-dlc/"
    },
    {
      "nome": "Windows Forum — detalhes da expansão",
      "url": "https://windowsforum.com/news/frostpunk-2-the-surge-launches-december-14-with-tesla-power-grid-and-storm-energy.456885/"
    }
  ],
  "isRumor": false,
  "imageSlug": "frostpunk-2-the-surge-expansao-final",
  "imageAlt": "Cidade congelada original sob uma tempestade, com torres elétricas amarelas captando raios e silhuetas de moradores na neve, sem logotipos.",
  "publishedAt": "2026-12-15T09:41:00-03:00"
},
{
  "slug": "ccxp26-herois-dc-brasil-astronauta-integral",
  "categorySlug": "quadrinhos",
  "title": "CCXP26 reuniu heróis da DC feitos por brasileiros e a despedida de Danilo Beyruth do Astronauta",
  "subtitle": "Panini levou antologia nacional, Graphic MSP e edições exclusivas ao festival de 3 a 6 de dezembro",
  "excerpt": "Na CCXP26, a Panini destacou Heróis DC: Do Brasil para o Mundo e Graphic MSP: Astronauta Integral – Vol. 2, marcando a despedida de Danilo Beyruth do personagem.",
  "paragraphs": [
    "A CCXP26, realizada de 3 a 6 de dezembro de 2026 no São Paulo Expo, teve um espaço especial para quadrinistas brasileiros. Entre os lançamentos da Panini, Heróis DC: Do Brasil para o Mundo reuniu histórias de Batman, Coringa, Superman e Supergirl produzidas por autores e autoras do país para a coleção O Mundo.",
    "A edição também trouxe bastidores e depoimentos dos artistas envolvidos. Durante o festival, uma sessão de autógrafos reuniu nomes ligados às histórias brasileiras, reforçando o quanto o mercado nacional já participa diretamente das grandes franquias internacionais.",
    "Outro destaque foi Graphic MSP: Astronauta Integral – Vol. 2. O lançamento marcou a despedida de Danilo Beyruth do Astronauta depois de sua trajetória à frente das Graphic MSP dedicadas ao personagem, um dos projetos mais celebrados da linha.",
    "A programação ainda incluiu capas variantes exclusivas, lançamentos de Marvel, DC, MSP e mangás, além de um painel sobre os planos editoriais da Panini para 2027. Para quem coleciona quadrinhos no Brasil, foi uma vitrine do que deve movimentar as prateleiras nos próximos meses."
  ],
  "tags": [
    "CCXP26",
    "Panini",
    "Heróis DC",
    "Astronauta",
    "Danilo Beyruth",
    "quadrinhos brasileiros"
  ],
  "sources": [
    {
      "nome": "JWave — programação da Panini na CCXP26",
      "url": "https://www.jwave.com.br/2026/12/ccxp26-panini-tera-mangas-com-40-de-desconto-edicoes-exclusivas-autografos-e-anuncios-para-2027/"
    },
    {
      "nome": "Boletim Nerd — destaques do estande da Panini",
      "url": "https://www.boletimnerd.com.br/o-que-garimpar-no-estande-da-panini-na-ccxp26/"
    }
  ],
  "isRumor": false,
  "imageSlug": "ccxp26-herois-dc-brasil-astronauta-integral",
  "imageAlt": "Arte original de uma feira de quadrinhos com pilhas de revistas genéricas, mesa de autógrafos e um astronauta estilizado ao fundo, em amarelo, preto e branco, sem personagens licenciados.",
  "publishedAt": "2026-12-15T09:40:00-03:00"
},
{
  "slug": "dc-universe-infinite-nove-paises-2026",
  "categorySlug": "quadrinhos",
  "title": "DC Universe Infinite chega a nove novos países e prepara acesso web gratuito para 2027",
  "subtitle": "Serviço digital amplia alcance, mas Brasil não está entre os novos territórios anunciados",
  "excerpt": "A DC anunciou em 10 de dezembro de 2026 a expansão do DC Universe Infinite para nove países e planos de acesso web gratuito global no início de 2027.",
  "paragraphs": [
    "A DC ampliou o alcance do seu serviço de leitura digital. Em 10 de dezembro de 2026, a editora anunciou que o DC Universe Infinite passou a estar disponível em Irlanda, Suíça, Israel, Áustria, Luxemburgo, Singapura, Malásia, Filipinas e Chile.",
    "Nos novos territórios, os leitores têm acesso a mais de 35 mil títulos da DC em inglês, além da coleção de webcomics DC GO!. O Brasil não aparece na lista de novos países, então a novidade ainda não representa uma estreia oficial do serviço por aqui.",
    "A mudança mais ampla pode vir no início de 2027. A DC planeja liberar acesso pelo navegador em escala global, com cadastro gratuito e uma seleção de quadrinhos e coletâneas sem assinatura. Isso não significa que todo o catálogo pago ficará gratuito, mas pode abrir uma porta de entrada para novos leitores.",
    "Para o público brasileiro, vale acompanhar os próximos passos. Se a leitura web realmente chegar sem barreira de país, será uma forma simples de conhecer séries atuais e clássicas da DC antes de investir nas edições físicas."
  ],
  "tags": [
    "DC Comics",
    "DC Universe Infinite",
    "quadrinhos digitais",
    "DC GO"
  ],
  "sources": [
    {
      "nome": "DC — anúncio oficial da expansão",
      "url": "https://www.dc.com/blog/2026-12-10/dc-universe-infinite-expands-into-nine-new-countries"
    },
    {
      "nome": "AIPT Comics — expansão do DCUI",
      "url": "https://aiptcomics.com/2026/12/10/dc-universe-infinite-9-countries/"
    }
  ],
  "isRumor": false,
  "imageSlug": "dc-universe-infinite-nove-paises-2026",
  "imageAlt": "Tablet original aberto com páginas de quadrinhos genéricas e um mapa-múndi amarelo ao fundo, sem logotipos ou personagens da DC.",
  "publishedAt": "2026-12-15T09:39:00-03:00"
},
{
  "slug": "mulher-maravilha-panteao-super-herois-elseworlds",
  "categorySlug": "quadrinhos",
  "title": "Mulher-Maravilha inspira o futuro em nova minissérie Elseworlds da DC",
  "subtitle": "Wonder Woman and the Pantheon of Super-Heroes estreia em 24 de março de 2027",
  "excerpt": "A DC anunciou Wonder Woman and the Pantheon of Super-Heroes, minissérie em sete edições em que os heróis do século 31 são inspirados pela Mulher-Maravilha.",
  "paragraphs": [
    "E se o futuro da DC tivesse nascido inspirado pela Mulher-Maravilha, e não pelo Superman? Essa é a proposta de Wonder Woman and the Pantheon of Super-Heroes, nova minissérie da linha Elseworlds anunciada pela DC em dezembro de 2026.",
    "Escrita por Steve Orlando e desenhada por Eleonora Carlini, a história terá sete edições. Nela, uma jovem princesa amazona recebe a visita de campeões do século 31, integrantes de um Panteão de Super-Heróis moldado pelos ideais que Diana representa.",
    "A troca de referência muda a lógica tradicional da Legião dos Super-Heróis. Em vez de um grupo formado ao redor do legado do Superman, o futuro passa a olhar para compaixão, verdade e responsabilidade como valores centrais de seus defensores.",
    "A primeira edição chega às lojas de quadrinhos participantes em 24 de março de 2027, com 32 páginas. As cores são de Luis Guerrero e as letras, de Lucas Gattoni. Ainda não há confirmação de lançamento brasileiro."
  ],
  "tags": [
    "Mulher-Maravilha",
    "DC Comics",
    "Elseworlds",
    "Steve Orlando",
    "Eleonora Carlini"
  ],
  "sources": [
    {
      "nome": "DC — anúncio oficial da minissérie",
      "url": "https://www.dc.com/blog/2026-12-10/dc-announces-wonder-woman-and-the-pantheon-of-super-heroes"
    },
    {
      "nome": "Comics Beat — anúncio de Pantheon of Super-Heroes",
      "url": "https://www.comicsbeat.com/wonder-woman-and-the-pantheon-of-super-heroes-announced/"
    }
  ],
  "isRumor": false,
  "imageSlug": "mulher-maravilha-panteao-super-herois-elseworlds",
  "imageAlt": "Ilustração original de uma guerreira amazona genérica diante de uma cidade futurista e estátuas heroicas, com laço luminoso amarelo, sem copiar a personagem ou uniformes oficiais.",
  "publishedAt": "2026-12-15T09:38:00-03:00"
},
{
  "slug": "lanterna-verde-dying-of-the-light-black-label",
  "categorySlug": "quadrinhos",
  "title": "Lanterna Verde ganha primeira série Black Label com Hal Jordan mais velho e sem anel",
  "subtitle": "Green Lantern: The Dying of the Light estreia em 3 de março de 2027",
  "excerpt": "Jason Aaron e Tirso comandam Green Lantern: The Dying of the Light, minissérie em cinco edições com Hal Jordan após 20 anos preso e sem o anel.",
  "paragraphs": [
    "Hal Jordan vai enfrentar o universo sem sua maior arma. Green Lantern: The Dying of the Light, anunciada com detalhes em 14 de dezembro de 2026, será a primeira série do Lanterna Verde no selo adulto DC Black Label.",
    "A minissérie em cinco edições é escrita por Jason Aaron e desenhada por Tirso, que também faz as cores e a capa principal. A história apresenta um Hal mais velho e marcado, libertado depois de passar 20 anos preso e sem o anel por crimes que afirma não ter cometido.",
    "Fora da continuidade principal, o herói precisa provar a própria inocência enquanto antigos aliados, inimigos e os restos da Tropa dos Lanternas Verdes cruzam seu caminho. O detalhe mais forte da premissa é a recusa de Hal em simplesmente voltar a usar o anel e retomar a antiga identidade.",
    "A primeira edição chega às lojas participantes em 3 de março de 2027, com 32 páginas e classificação para leitores adultos. Ainda não há confirmação de publicação no Brasil."
  ],
  "tags": [
    "Lanterna Verde",
    "Hal Jordan",
    "DC Black Label",
    "Jason Aaron",
    "Tirso"
  ],
  "sources": [
    {
      "nome": "AIPT Comics — detalhes de The Dying of the Light",
      "url": "https://aiptcomics.com/2026/12/14/jason-aaron-hal-jordan-the-dying-of-the-light/"
    },
    {
      "nome": "Bleeding Cool — primeira série Black Label do Lanterna Verde",
      "url": "https://bleedingcool.com/comics/jason-aaron-tirso-launch-first-dc-black-label-green-lantern-series/"
    }
  ],
  "isRumor": false,
  "imageSlug": "lanterna-verde-dying-of-the-light-black-label",
  "imageAlt": "Arte original de um piloto veterano genérico em uma cela espacial, diante de um anel verde luminoso fora de alcance, em preto, branco, verde e amarelo, sem uniforme oficial.",
  "publishedAt": "2026-12-15T09:37:00-03:00"
},
{
  "slug": "quadrinhos-16-dezembro-2026-absolute-batman-wolverine",
  "categorySlug": "quadrinhos",
  "title": "Semana de 16 de dezembro traz Absolute Batman, Wolverine nos anos 1950 e novos números 1",
  "subtitle": "Lançamentos nos Estados Unidos movimentam DC, Marvel e editoras independentes",
  "excerpt": "O dia 16 de dezembro de 2026 concentra lançamentos como Absolute Batman: Beyond Ark-M, Wolverine: Origin III e Black Widow: Black, White & Red Room nas lojas dos Estados Unidos.",
  "paragraphs": [
    "A semana de 16 de dezembro de 2026 promete prateleiras cheias nas lojas de quadrinhos dos Estados Unidos. Pela DC, Absolute Batman: Beyond Ark-M #1 continua a exploração do lado mais sombrio do Universo Absolute, com roteiro de Scott Snyder e Frank Tieri e arte de Francesco Francavilla.",
    "A Marvel também chega com estreias importantes. Wolverine: Origin III – The Dark Age #1 traz Paul Jenkins de volta ao passado de Logan, agora em uma história ambientada nos anos 1950 e desenhada por Cafu. A proposta é revelar um período ainda não contado da vida do mutante.",
    "Outra estreia é Black Widow: Black, White & Red Room #1, enquanto a linha Midnight segue com novos capítulos de seus títulos de terror. Fora das duas grandes editoras, lançamentos independentes completam uma semana especialmente movimentada para colecionadores.",
    "Como sempre, datas e disponibilidade se referem ao mercado norte-americano. Leitores brasileiros devem aguardar anúncios das editoras locais para saber quando, e em que formato, essas histórias chegam por aqui."
  ],
  "tags": [
    "Absolute Batman",
    "Wolverine",
    "Viúva Negra",
    "DC Comics",
    "Marvel",
    "lançamentos"
  ],
  "sources": [
    {
      "nome": "Comic Book Club — lista de 16 de dezembro de 2026",
      "url": "https://comicbookclublive.com/2026/12/14/new-comics-this-week-full-comics-list-for-december-16-2026/"
    },
    {
      "nome": "Comic Shop Locator — destaques da semana",
      "url": "https://www.comicshoplocator.com/2026/12/12/new-comics-dec-16-2026-absolute-flash-22-midnight-spider-man-3/"
    }
  ],
  "isRumor": false,
  "imageSlug": "quadrinhos-16-dezembro-2026-absolute-batman-wolverine",
  "imageAlt": "Banca de quadrinhos original com revistas genéricas em destaque, sombras de morcego e garras apenas como formas abstratas, em amarelo, preto e branco.",
  "publishedAt": "2026-12-15T09:36:00-03:00"
},
{
  "slug": "one-piece-wano-dublado-netflix-892-1000",
  "categorySlug": "animes",
  "title": "One Piece: Netflix recebe episódios 892 a 1.000 dublados e avança pelo País de Wano",
  "subtitle": "Nova leva chega em 15 de dezembro e cobre boa parte do arco",
  "excerpt": "A Netflix adiciona os episódios 892 a 1.000 de One Piece com dublagem, levando Luffy e companhia para o País de Wano.",
  "paragraphs": [
    "Quem acompanha One Piece dublado ganhou uma leva grande para maratonar: em 15 de dezembro, a Netflix adiciona os episódios 892 a 1.000 do anime. O pacote cobre boa parte do arco País de Wano, uma das fases mais aguardadas pelos fãs.",
    "Na história, depois do resgate de Sanji, Luffy segue com parte da tripulação para Wano com o objetivo de reencontrar os demais Chapéus de Palha e aliados antes do confronto com Kaido. O problema é que eles não são os únicos a caminho do país.",
    "Para o público brasileiro, a chegada reforça o catálogo dublado da franquia na plataforma e facilita acompanhar o arco sem depender de legendas. Vale conferir a disponibilidade no perfil, já que catálogos podem variar por região."
  ],
  "tags": [
    "One Piece",
    "Netflix",
    "Wano",
    "anime dublado"
  ],
  "sources": [
    {
      "nome": "Critical Hits — lançamentos de anime em dezembro de 2026",
      "url": "https://criticalhits.com.br/anime/5-lancamentos-de-anime-no-streaming-em-dezembro-de-2026/"
    }
  ],
  "isRumor": false,
  "imageSlug": "one-piece-wano-dublado-netflix-892-1000",
  "imageAlt": "Arte original amarelo/preto de navio pirata genérico rumo a ilha com castelo japonês, sem personagens ou logos.",
  "publishedAt": "2026-12-15T09:35:00-03:00"
},
{
  "slug": "pokemon-hbo-max-the-beginning-jornadas-dezembro",
  "categorySlug": "animes",
  "title": "Pokémon chega à HBO Max em duas fases: clássico agora e Jornadas no fim do mês",
  "subtitle": "The Beginning entra em 15 de dezembro; Jornadas chega em 29 de dezembro",
  "excerpt": "A HBO Max recebe o início da jornada de Ash e, depois, Pokémon Jornadas, com Ash, Pikachu e Goh como pesquisadores.",
  "paragraphs": [
    "Pokémon ganhou casa nova no streaming brasileiro em dezembro. A HBO Max disponibiliza, a partir de 15 de dezembro, Pokémon: The Beginning, pacote que reúne as duas primeiras temporadas do anime clássico e o começo da jornada de Ash.",
    "A segunda fase vem em 29 de dezembro, com Pokémon Jornadas. Nessa série, Ash e Pikachu atuam ao lado de Goh como pesquisadores no laboratório do Professor Cerejeira, em uma proposta de viagens e descobertas pelo mundo Pokémon.",
    "A divisão em duas datas permite tanto revisitar a fase clássica quanto seguir para uma etapa mais recente da franquia. Para quem cresceu com o anime ou quer apresentar a série a uma nova geração, dezembro virou um bom momento para voltar a capturar todos."
  ],
  "tags": [
    "Pokémon",
    "HBO Max",
    "Ash",
    "streaming"
  ],
  "sources": [
    {
      "nome": "Critical Hits — lançamentos de anime em dezembro de 2026",
      "url": "https://criticalhits.com.br/anime/5-lancamentos-de-anime-no-streaming-em-dezembro-de-2026/"
    }
  ],
  "isRumor": false,
  "imageSlug": "pokemon-hbo-max-the-beginning-jornadas-dezembro",
  "imageAlt": "Arte original de treinador genérico de costas com esfera vermelha e branca estilizada e raios amarelos, sem personagens oficiais.",
  "publishedAt": "2026-12-15T09:34:00-03:00"
},
{
  "slug": "rebuild-of-evangelion-quatro-filmes-netflix",
  "categorySlug": "animes",
  "title": "Rebuild of Evangelion: os quatro filmes entram na Netflix em 18 de dezembro",
  "subtitle": "Longas de Hideaki Anno recontam a história do anime original",
  "excerpt": "A Netflix adiciona os quatro filmes de Rebuild of Evangelion ao catálogo em 18 de dezembro.",
  "paragraphs": [
    "Os fãs de Evangelion têm encontro marcado com a Netflix em 18 de dezembro: os quatro longas de Rebuild of Evangelion entram no catálogo da plataforma. Dirigidos por Hideaki Anno, os filmes recontam a história do anime original em uma nova versão cinematográfica.",
    "A chegada completa da tetralogia facilita assistir à saga em sequência, sem precisar caçar cada filme em serviços diferentes. Para quem só conhece a série clássica, é a chance de comparar caminhos, personagens e desfechos.",
    "Como sempre em lançamentos de catálogo, a recomendação é conferir a página da franquia na Netflix na data, porque horários de entrada podem variar. O importante: dezembro fecha com robôs gigantes, anjos e crise existencial em dose quádrupla."
  ],
  "tags": [
    "Evangelion",
    "Netflix",
    "Hideaki Anno",
    "filme de anime"
  ],
  "sources": [
    {
      "nome": "Critical Hits — lançamentos de anime em dezembro de 2026",
      "url": "https://criticalhits.com.br/anime/5-lancamentos-de-anime-no-streaming-em-dezembro-de-2026/"
    }
  ],
  "isRumor": false,
  "imageSlug": "rebuild-of-evangelion-quatro-filmes-netflix",
  "imageAlt": "Arte original de robô gigante genérico roxo e verde diante de cidade futurista amarela, sem design oficial.",
  "publishedAt": "2026-12-15T09:33:00-03:00"
},
{
  "slug": "grotesqqque-netflix-natal-cloverworks",
    "youtubeUrl": "https://www.youtube.com/watch?v=8jOO9ONJr3M",
  "categorySlug": "animes",
  "title": "GROTESQQQUE: filme da CloverWorks ganha trailer e estreia mundial na Netflix no Natal",
  "subtitle": "Longa reúne três histórias independentes e chega em 25 de dezembro",
  "excerpt": "A Netflix divulgou trailer de GROTESQQQUE e confirmou a estreia mundial do filme em 25 de dezembro de 2026.",
  "paragraphs": [
    "A Netflix divulgou um novo trailer de GROTESQQQUE e confirmou a estreia mundial do filme no catálogo em 25 de dezembro de 2026. Produzido pelo estúdio CloverWorks e dirigido por Atsushi Nishigori, o longa foge do formato tradicional ao reunir três histórias independentes.",
    "As partes misturam alienígenas, uma competição mortal entre garotas e vampiras em um mundo pós-apocalíptico, cada uma com personagens, cenários e estilos visuais próprios. A duração aproximada é de 104 minutos, com mistura de ficção científica, ação, fantasia e sobrenatural.",
    "O projeto também é o primeiro anime da JOEN, empresa criada em parceria por CloverWorks, WIT Studio, Aniplex e Shueisha. Depois de passar pelos cinemas japoneses em novembro, o filme chega ao streaming como uma opção bem fora do convencional para o Natal."
  ],
  "tags": [
    "GROTESQQQUE",
    "Netflix",
    "CloverWorks",
    "filme de anime"
  ],
  "sources": [
    {
      "nome": "HitKill — trailer e estreia de GROTESQQQUE",
      "url": "https://hitkill.com.br/materia/grotesqqque-ganha-trailer-da-netflix-e-confirma-estreia-mundial-no-natal"
    }
  ],
  "isRumor": false,
  "imageSlug": "grotesqqque-netflix-natal-cloverworks",
  "imageAlt": "Arte original tripartida amarelo/preto: disco voador, arena neon e lua cheia sobre ruínas, sem personagens oficiais.",
  "publishedAt": "2026-12-15T09:32:00-03:00"
},
{
  "slug": "spirit-circle-estreia-27-dezembro-sete-episodios",
  "categorySlug": "animes",
  "title": "Spirit Circle estreia em 27 de dezembro com sete episódios de uma vez na Crunchyroll",
  "subtitle": "Anime de reencarnação terá maratona de estreia e depois episódios semanais",
  "excerpt": "Spirit Circle chega em 27 de dezembro com os sete primeiros episódios juntos; a série tem 18 episódios no total.",
  "paragraphs": [
    "Spirit Circle não vai estrear de mansinho: em 27 de dezembro, os sete primeiros episódios chegam juntos à Crunchyroll nas regiões atendidas fora de Japão e China, segundo anúncio da REMOW repercutido pela imprensa especializada. A série terá 18 episódios no total.",
    "A história adapta o mangá de Satoshi Mizukami e acompanha Fuuta Okeya, um garoto de 14 anos que enxerga fantasmas, e Kouko Ishigami, aluna transferida que afirma ter uma rixa com ele de vidas passadas. A promessa dela é mostrar sete encarnações anteriores do protagonista.",
    "Depois da maratona inicial, os episódios seguintes passam a sair semanalmente a partir de 8 de janeiro de 2027. Para quem gosta de drama sobrenatural com reencarnação, a estreia em bloco é um convite direto para entrar de cabeça na história."
  ],
  "tags": [
    "Spirit Circle",
    "Crunchyroll",
    "Satoshi Mizukami",
    "estreia"
  ],
  "sources": [
    {
      "nome": "TechTimes — estreia de Spirit Circle",
      "url": "https://www.techtimes.com/articles/332362/20261208/spirit-circle-anime-sets-december-27-crunchyroll-premiere-seven-episodes-once.htm"
    }
  ],
  "isRumor": false,
  "imageSlug": "spirit-circle-estreia-27-dezembro-sete-episodios",
  "imageAlt": "Arte original de círculos concêntricos amarelos com sete silhuetas genéricas de épocas diferentes, sem personagens oficiais.",
  "publishedAt": "2026-12-15T09:31:00-03:00"
},
{
  "slug": "catch-a-killer-trailer-fan-de-terror",
    "youtubeUrl": "https://www.youtube.com/watch?v=vskksYVXFHs",
  "categorySlug": "terror",
  "title": "Catch a Killer: trailer coloca um fã de terror no encalço de um serial killer",
  "subtitle": "Filme de Teddy Grennan estreia no MovieSphere+ em 22 de dezembro",
  "excerpt": "O trailer de Catch a Killer apresenta Otto, especialista em limpar cenas de crime que usa o conhecimento de filmes de terror para caçar um assassino.",
  "paragraphs": [
    "Um serial killer que se inspira em filmes de terror só poderia ser caçado por um nerd do gênero. Essa é a premissa de Catch a Killer, novo thriller de Teddy Grennan que ganhou trailer e estreia no MovieSphere+ em 22 de dezembro de 2026.",
    "O protagonista, Otto, viu o sonho de virar o detetive mais jovem da cidade desandar e acabou trabalhando como especialista em biorremediação, limpando cenas deixadas pelo assassino. Ao lado da namorada grávida, Lex, ele usa o repertório de cinema de horror e o instinto para prever onde o criminoso vai atacar.",
    "O elenco inclui Sam Brooks, Tommi Rose, Grace Chang e Joshua Leonard, de A Bruxa de Blair. Depois de passar por festivais como Salem Horror Fest e FilmQuest, e vencer prêmio do público em Nashville, o filme chega ao streaming apostando em humor metalinguístico e mortes de slasher."
  ],
  "tags": [
    "Catch a Killer",
    "slasher",
    "trailer",
    "MovieSphere+"
  ],
  "sources": [
    {
      "nome": "Bloody Disgusting — trailer de Catch a Killer",
      "url": "https://bloody-disgusting.com/movie/3978399/catch-a-killer-trailer/"
    }
  ],
  "isRumor": false,
  "imageSlug": "catch-a-killer-trailer-fan-de-terror",
  "imageAlt": "Arte original amarelo/preto de fita VHS, lanterna e silhueta mascarada genérica em corredor escuro.",
  "publishedAt": "2026-12-15T09:30:00-03:00"
},
{
  "slug": "the-young-people-osgood-perkins-teaser",
  "categorySlug": "terror",
  "title": "The Young People: Osgood Perkins, de Longlegs, prepara teaser do novo terror",
  "subtitle": "NEON anunciou a prévia para 15 de dezembro; elenco reúne Nicole Kidman e Lola Tung",
  "excerpt": "A NEON divulgou pôster e marcou o teaser de The Young People, novo filme de Osgood Perkins, para 15 de dezembro de 2026.",
  "paragraphs": [
    "Osgood Perkins, diretor de Longlegs, está de volta ao terror com The Young People. A NEON compartilhou um pôster do filme e anunciou que o teaser trailer seria lançado em 15 de dezembro de 2026, aquecendo a expectativa dos fãs do gênero.",
    "Escrito e dirigido por Perkins, o longa reúne um elenco chamativo: Lola Tung, Nico Parker, Lily Collias, Heather Graham, Johnny Knoxville, Tatiana Maslany, Lexi Minetree, Cush Jumbo e Nicole Kidman. A sinopse oficial segue guardada a sete chaves.",
    "O que se sabe é que a história acompanha duas amigas de escola cuja relação toma um rumo sinistro quando uma delas passa a ter comportamentos cada vez mais perturbadores. O filme já recebeu classificação R nos Estados Unidos, e o teaser deve dar a primeira pista do tom dessa nova assombração."
  ],
  "tags": [
    "The Young People",
    "Osgood Perkins",
    "NEON",
    "Longlegs"
  ],
  "sources": [
    {
      "nome": "ComingSoon — teaser de The Young People",
      "url": "https://www.comingsoon.net/movies/news/2244873-longlegs-osgood-perkins-trailer-release-date-horror-movie-poster"
    }
  ],
  "isRumor": false,
  "imageSlug": "the-young-people-osgood-perkins-teaser",
  "imageAlt": "Arte original de duas silhuetas escolares genéricas sob luz amarela tremulante, sem rostos ou pôster oficial.",
  "publishedAt": "2026-12-15T09:29:00-03:00"
},
{
  "slug": "the-land-of-nod-a24-teaser-sundance",
    "youtubeUrl": "https://www.youtube.com/watch?v=h5yNXyg_wU4",
  "categorySlug": "terror",
  "title": "The Land of Nod: A24 revela teaser do novo pesadelo do diretor de Skinamarink",
  "subtitle": "Filme de Kyle Edward Ball estreia no Festival de Sundance e chega em 2027",
  "excerpt": "A A24 lançou o primeiro teaser de The Land of Nod, terror ambientado em uma cidade ártica em 1967.",
  "paragraphs": [
    "Kyle Edward Ball, diretor de Skinamarink, voltou para tirar o sono do público. A A24 divulgou o primeiro teaser de The Land of Nod, novo terror do cineasta, antes da estreia mundial no Festival de Sundance, na programação Midnight.",
    "Ambientado no inverno de 1967, o filme acompanha os moradores de uma remota cidade no Ártico que começam, sem explicação, a viver os mesmos terrores noturnos. A premissa simples e estranha combina com o estilo de Ball, conhecido por transformar medo difuso em experiência sensorial.",
    "O elenco traz Clare Coulter, Huxley Fisher, Pamela Matthews, Duane Howard, Edward Simon, Phillip Forest Lewitski e Aviva Mongillo, com fotografia de Ksenia Sereda. The Land of Nod está previsto para 2027, ainda sem data fechada de lançamento comercial."
  ],
  "tags": [
    "The Land of Nod",
    "A24",
    "Kyle Edward Ball",
    "Sundance"
  ],
  "sources": [
    {
      "nome": "SciFiNow — teaser de The Land of Nod",
      "url": "https://www.scifinow.co.uk/news/the-land-of-nod-skinamarink-director-returns-with-chilling-new-horror/"
    }
  ],
  "isRumor": false,
  "imageSlug": "the-land-of-nod-a24-teaser-sundance",
  "imageAlt": "Arte original de vilarejo ártico genérico sob aurora amarela e janelas acesas na neve.",
  "publishedAt": "2026-12-15T09:28:00-03:00"
},
{
  "slug": "red-snow-vampiro-papai-noel-shudder",
  "categorySlug": "terror",
  "title": "Red Snow: vampiro disfarçado de Papai Noel é o terror natalino mais estranho do mês",
  "subtitle": "Comédia de terror finlandesa chegou ao Shudder em 11 de dezembro",
  "excerpt": "Red Snow mistura obsessão por Crepúsculo, vampiro assassino e fantasia de Papai Noel em uma comédia de terror finlandesa.",
  "paragraphs": [
    "Se o seu Natal anda comportado demais, Red Snow resolve o problema com um vampiro disfarçado de Papai Noel. A comédia de terror finlandesa de Ilja Rautsi chegou ao Shudder em 11 de dezembro, mirando quem gosta de horror natalino fora da curva.",
    "A trama acompanha uma adolescente obcecada por Crepúsculo que encontra um vampiro assassino usando fantasia de bom velhinho. O choque entre fantasia romântica de vampiros e perigo de verdade é o motor do filme, que brinca com o impacto da saga de Stephanie Meyer na cultura pop.",
    "É o tipo de lançamento que o streaming de nicho faz bem: ideia absurda, identidade própria e clima de sessão da meia-noite. Para fãs de terror com humor, Red Snow entra fácil na lista de esquisitices obrigatórias de dezembro."
  ],
  "tags": [
    "Red Snow",
    "Shudder",
    "vampiro",
    "terror natalino"
  ],
  "sources": [
    {
      "nome": "Bloody Disgusting — terror em dezembro de 2026",
      "url": "https://bloody-disgusting.com/movie/3977232/10-new-horror-movies-releasing-in-december-2026/"
    }
  ],
  "isRumor": false,
  "imageSlug": "red-snow-vampiro-papai-noel-shudder",
  "imageAlt": "Arte original de gorro de Papai Noel genérico sobre neve vermelha e lua amarela, sem personagem oficial.",
  "publishedAt": "2026-12-15T09:27:00-03:00"
},
{
  "slug": "werwulf-robert-eggers-natal-lobisomem",
  "categorySlug": "terror",
  "title": "Werwulf: Robert Eggers troca o panetone por lobisomem medieval no Natal",
  "subtitle": "Novo terror do diretor de Nosferatu estreia nos cinemas em 25 de dezembro",
  "excerpt": "Werwulf, novo filme de Robert Eggers, chega aos cinemas em 25 de dezembro com horror de época e efeitos práticos.",
  "paragraphs": [
    "O presente de Natal dos fãs de terror de época tem nome: Werwulf. O novo filme de Robert Eggers, diretor de A Bruxa, O Farol e Nosferatu, estreia nos cinemas em 25 de dezembro, ocupando a data mais improvável — e chamativa — do calendário.",
    "Eggers volta ao horror histórico com uma história de lobisomem em clima medieval, apostando em atmosfera, folclore e efeitos práticos de body horror. É o tipo de projeto que transforma uma lenda conhecida em pesadelo tátil, bem no estilo do diretor.",
    "A estreia no dia de Natal também funciona como declaração de confiança: enquanto o público procura programação de feriado, Werwulf oferece o contraponto sombrio. Para quem prefere uivo a sino de trenó, a sessão já tem destino."
  ],
  "tags": [
    "Werwulf",
    "Robert Eggers",
    "lobisomem",
    "estreia"
  ],
  "sources": [
    {
      "nome": "Bloody Disgusting — terror em dezembro de 2026",
      "url": "https://bloody-disgusting.com/movie/3977232/10-new-horror-movies-releasing-in-december-2026/"
    }
  ],
  "isRumor": false,
  "imageSlug": "werwulf-robert-eggers-natal-lobisomem",
  "imageAlt": "Arte original de lua cheia amarela sobre floresta medieval genérica e pegadas na neve.",
  "publishedAt": "2026-12-15T09:26:00-03:00"
},
{
  "slug": "chatgpt-skydive-controla-mac-em-tempo-real",
  "categorySlug": "tecnologia",
  "title": "ChatGPT ganha modo Skydive para controlar o Mac em tempo real",
  "subtitle": "Novo recurso da OpenAI acompanha a tela ao vivo e executa cliques e digitação a partir de comandos de voz ou texto",
  "excerpt": "A OpenAI lançou o Skydive no aplicativo do ChatGPT para macOS, com resposta bem mais rápida que o controle de computador anterior e acesso inicial restrito a planos pagos selecionados.",
  "paragraphs": [
    "A OpenAI apresentou em 14 de dezembro o Skydive, um modo do aplicativo do ChatGPT para macOS que permite ao assistente acompanhar a tela em vídeo ao vivo e agir enquanto o usuário fala ou digita. Em vez de analisar capturas isoladas, o sistema recebe um fluxo contínuo da área de trabalho e pode navegar por aplicativos e arquivos, clicar e escrever.",
    "Segundo a empresa, o tempo de resposta é 17 vezes menor no modo padrão e até 26 vezes menor no modo mais rápido, em comparação com o recurso anterior de uso de computador. O usuário pode acompanhar as ações, dar orientações durante a tarefa e interromper o processo.",
    "A liberação inicial é limitada: usuários Pro fora do Reino Unido, do Espaço Econômico Europeu e da Suíça, além de assinantes Business Premium em todo o mundo. Não está disponível nos planos Free, Go ou Plus nesta primeira etapa.",
    "A OpenAI afirma que imagens, vídeos e áudios da tela não são armazenados e que esse material não será usado para treinamento. Mesmo assim, como o recurso enxerga tudo o que está visível, notificações e documentos abertos exigem cuidado antes de ativar o modo."
  ],
  "tags": [
    "OpenAI",
    "ChatGPT",
    "Skydive",
    "macOS",
    "agentes de IA"
  ],
  "sources": [
    {
      "nome": "MacRumors — OpenAI Launches Skydive for Real-Time Mac Control in ChatGPT",
      "url": "https://www.macrumors.com/2026/12/14/openai-skydive-real-time-mac-control/"
    }
  ],
  "isRumor": false,
  "imageSlug": "chatgpt-skydive-controla-mac-em-tempo-real",
  "imageAlt": "Ilustração editorial original em amarelo, preto e branco de um notebook genérico visto de frente, com um cursor luminoso e ondas de voz saindo da tela; sem logos, sem interface reconhecível e sem personagens.",
  "publishedAt": "2026-12-15T09:25:00-03:00"
},
{
  "slug": "google-lanca-agente-gemini-proativo-gratuito",
  "categorySlug": "tecnologia",
  "title": "Google lança agente Gemini proativo e gratuito em quatro países",
  "subtitle": "Nova conversa contínua promete cuidar de planos e tarefas em segundo plano; Brasil ainda fica de fora da primeira leva",
  "excerpt": "O Google começou a liberar um agente Gemini que reúne perguntas, planejamento e tarefas em uma única conversa, enquanto o Gemini Live ganha recursos de agente em mais de 70 idiomas.",
  "paragraphs": [
    "O Google anunciou em 14 de dezembro um novo agente Gemini pensado para funcionar como assistente pessoal proativo. A proposta é manter perguntas rápidas, planos em andamento e tarefas delegadas em uma única conversa contínua, acessível por texto ou voz no celular, na web, no macOS e no Windows.",
    "A liberação inicial acontece nos Estados Unidos, no Canadá, na Austrália e na Coreia do Sul, sem custo para usuários elegíveis. O Google afirma que a expansão para outros países começa no início do próximo ano, mas ainda não colocou o Brasil na primeira leva.",
    "Ao mesmo tempo, o Gemini Live recebe novas capacidades de agente no Android e no iOS, impulsionadas pelo modelo Gemini 4 Live. A empresa diz que será possível conversar, mostrar o que a câmera vê e delegar tarefas que continuam sendo executadas depois do fim da chamada, em mais de 70 idiomas e dialetos.",
    "O movimento coloca o Google na disputa direta com outros assistentes que já executam tarefas, e não apenas respondem perguntas. O ponto decisivo será quanto controle o usuário mantém sobre permissões, dados conectados e ações feitas em segundo plano."
  ],
  "tags": [
    "Google",
    "Gemini",
    "Gemini Live",
    "agentes de IA",
    "assistente pessoal"
  ],
  "sources": [
    {
      "nome": "Google — Meet the new Gemini agent, built to stay steps ahead",
      "url": "https://blog.google/innovation-and-ai/products/gemini-app/new-gemini-agent/"
    }
  ],
  "isRumor": false,
  "imageSlug": "google-lanca-agente-gemini-proativo-gratuito",
  "imageAlt": "Arte original com um smartphone genérico cercado por cartões flutuantes de agenda, mensagem e lista de tarefas, em amarelo vibrante sobre fundo preto; sem logos e sem rostos.",
  "publishedAt": "2026-12-15T09:24:00-03:00"
},
{
  "slug": "kling-45-preview-videos-ia-45-segundos",
  "categorySlug": "tecnologia",
  "title": "Kling 4.5 Preview gera vídeos de IA de até 45 segundos com som",
  "subtitle": "Modelo em teste aceita comandos longos, cria diálogo e música e ganha modo rascunho mais barato antes da versão final em 1080p",
  "excerpt": "A Kling AI abriu para assinantes uma prévia do Kling 4.5, capaz de produzir cenas de até 45 segundos em uma única geração, com áudio incorporado.",
  "paragraphs": [
    "A Kling AI, plataforma de criação da Kuaishou, lançou em 14 de dezembro o Kling 4.5 Preview, versão antecipada de seu próximo modelo de vídeo. A principal mudança é o tamanho das cenas: agora é possível gerar de 3 a 45 segundos em uma única passagem, a partir de texto ou de uma imagem.",
    "O modelo também produz diálogo, música e efeitos sonoros junto com a imagem e aceita comandos de até 16 mil tokens. Isso permite descrever ordem das tomadas, ações dos personagens e ritmo da narrativa em um único pedido, em vez de montar tudo em clipes curtos separados.",
    "Outra novidade é o modo rascunho em 480p, feito para testar a ideia gastando menos antes de gerar a versão final em 1080p. A prévia está aberta a assinantes no mundo todo pelo site e por integrações voltadas a desenvolvedores, enquanto o acesso por API segue limitado a clientes e desenvolvedores selecionados.",
    "Como o próprio nome indica, ainda não é a versão final. A empresa afirma que continua refinando o modelo, então qualidade, velocidade e recursos podem mudar antes do lançamento completo."
  ],
  "tags": [
    "Kling AI",
    "vídeo com IA",
    "Kuaishou",
    "criação de vídeo",
    "inteligência artificial"
  ],
  "sources": [
    {
      "nome": "N24 — Kling AI raises video generation limit to 45 seconds in preview",
      "url": "https://n24.com.tr/en/technology/kling-ai-raises-video-generation-limit-to-45-seconds-in-preview"
    }
  ],
  "isRumor": false,
  "imageSlug": "kling-45-preview-videos-ia-45-segundos",
  "imageAlt": "Ilustração original de uma tira de filme abstrata se desenrolando em espiral com ondas sonoras amarelas sobre fundo preto; sem personagens, pôsteres ou logos.",
  "publishedAt": "2026-12-15T09:23:00-03:00"
},
{
  "slug": "deepseek-v41-flash-1214-agentes-computador",
  "categorySlug": "tecnologia",
  "title": "DeepSeek atualiza modelo Flash com foco em agentes e uso do computador",
  "subtitle": "Versão 1214 já está na web, no aplicativo e na API, sem mudança de preço para desenvolvedores",
  "excerpt": "A DeepSeek trocou a versão por trás do modelo V4.1 Flash e promete tarefas longas mais rápidas, chamadas de ferramentas em paralelo e melhor controle do computador.",
  "paragraphs": [
    "A DeepSeek publicou em 14 de dezembro a atualização DeepSeek-V4.1-Flash-1214. A nova versão já substituiu a anterior na web, no aplicativo e na API: quem usa o nome deepseek-flash passa a acessar o modelo atualizado sem alterar a chamada e sem mudança de preço, segundo a empresa.",
    "O foco da atualização está em agentes capazes de executar tarefas longas. A DeepSeek afirma que o modelo consegue chamar várias ferramentas ao mesmo tempo, reduzindo esperas entre etapas, e que melhorou no uso autônomo do computador.",
    "Um detalhe chamou atenção no anúncio: a empresa diz que o treinamento combinou GPUs da NVIDIA e chips Ascend 950DT, da Huawei. É um sinal de como a disputa por hardware de IA está empurrando laboratórios a trabalhar com arquiteturas diferentes.",
    "Os números de desempenho divulgados são da própria DeepSeek e devem ser lidos com cautela, porque condições de teste variam entre versões e concorrentes. Ainda assim, manter o preço e liberar a troca de forma automática torna a atualização relevante para quem já usa a API."
  ],
  "tags": [
    "DeepSeek",
    "modelo de IA",
    "agentes de IA",
    "API",
    "Huawei Ascend"
  ],
  "sources": [
    {
      "nome": "DeepSeek — Change Log da API",
      "url": "https://api-docs.deepseek.com/updates/"
    }
  ],
  "isRumor": false,
  "imageSlug": "deepseek-v41-flash-1214-agentes-computador",
  "imageAlt": "Arte original de dois chips genéricos lado a lado ligados por trilhas luminosas amarelas em fundo preto, com um cursor de computador ao centro; sem logos de empresas.",
  "publishedAt": "2026-12-15T09:22:00-03:00"
},
{
  "slug": "cade-abre-processo-meta-ias-rivais-whatsapp",
  "categorySlug": "tecnologia",
  "title": "Cade abre processo contra a Meta por barrar IAs rivais no WhatsApp",
  "subtitle": "Órgão investiga se restrições a assistentes de terceiros favorecem o assistente da própria Meta; empresa ainda pode se defender",
  "excerpt": "O Cade instaurou processo administrativo para apurar possíveis infrações à concorrência nas regras do WhatsApp para assistentes de inteligência artificial.",
  "paragraphs": [
    "O Conselho Administrativo de Defesa Econômica, o Cade, abriu processo administrativo contra empresas do grupo Meta para investigar restrições a assistentes de inteligência artificial de terceiros no WhatsApp. A decisão foi assinada em 11 de dezembro e publicada no Diário Oficial da União em 14 de dezembro.",
    "Segundo a Superintendência-Geral do órgão, há indícios de que a Meta pode ter usado a posição do WhatsApp no mercado para favorecer o próprio assistente. O caso envolve a WhatsApp LLC e a Facebook Serviços Online do Brasil e nasceu de representações das empresas responsáveis pelos assistentes Luzia e Zapia.",
    "Antes do processo, o Cade já havia determinado a suspensão das cláusulas contestadas no Brasil, restabelecendo condições anteriores de acesso. A abertura do processo não significa condenação: as empresas terão prazo para apresentar defesa e provas.",
    "Ao fim da instrução, a Superintendência recomendará condenação ou arquivamento ao Tribunal do Cade. Se houver condenação, a lei de defesa da concorrência prevê multas e medidas para interromper a prática investigada."
  ],
  "tags": [
    "Cade",
    "Meta",
    "WhatsApp",
    "concorrência",
    "assistentes de IA"
  ],
  "sources": [
    {
      "nome": "Tecnoblog — Cade abre processo contra Meta por barrar IAs rivais no WhatsApp",
      "url": "https://tecnoblog.net/noticias/cade-abre-processo-contra-meta-por-barrar-ias-rivais-no-whatsapp/"
    },
    {
      "nome": "UOL Tilt — Por que o Cade investiga a Meta por causa de IAs no WhatsApp?",
      "url": "https://www.uol.com.br/tilt/noticias/redacao/2026/12/14/cade-processa-meta-por-restringir-assistentes-de-ia-no-whatsapp.ghtm"
    }
  ],
  "isRumor": false,
  "imageSlug": "cade-abre-processo-meta-ias-rivais-whatsapp",
  "imageAlt": "Ilustração editorial original de balões de conversa genéricos disputando espaço dentro de um grande balão amarelo, com uma balança abstrata ao fundo; sem logos de aplicativos.",
  "publishedAt": "2026-12-15T09:21:00-03:00"
},
{
  "slug": "episodio-072-marvel-ccxp-26-painel-vingadores-doutor-destino",
  "categorySlug": "podcast",
  "title": "Episódio 072: Marvel na CCXP 26 e o painel de Vingadores: Doutor Destino",
  "subtitle": "Novo episódio do Ctrl+Alt+Nerd já está disponível no Spotify, publicado em 11 de dezembro",
  "excerpt": "O episódio 072 do Ctrl+Alt+Nerd, sobre a Marvel na CCXP 26 e o painel de Vingadores: Doutor Destino, já pode ser ouvido no Spotify e no player do portal.",
  "paragraphs": [
    "O Ctrl+Alt+Nerd publicou em 11 de dezembro o episódio 072, intitulado “Marvel na CCXP 26: Tudo Sobre o Painel de Vingadores: Doutor Destino!”. O episódio já aparece como o mais recente no player do Spotify incorporado à página de podcast do portal.",
    "Como o título indica, a conversa gira em torno da presença da Marvel na CCXP 26 e do painel dedicado a Vingadores: Doutor Destino, um dos filmes mais aguardados pelos fãs do universo Marvel.",
    "Para ouvir, basta dar o play no player desta página ou abrir o programa completo no Spotify. Quem acompanha o podcast também pode seguir o Ctrl+Alt+Nerd na plataforma para receber os próximos episódios assim que saírem."
  ],
  "tags": [
    "Ctrl+Alt+Nerd",
    "episódio 072",
    "Marvel",
    "CCXP 26",
    "Vingadores: Doutor Destino",
    "Spotify"
  ],
  "sources": [
    {
      "nome": "Spotify — Ctrl+Alt+Nerd",
      "url": "https://open.spotify.com/show/7b6c82H9hRwRsrf5YpxS7h"
    }
  ],
  "isRumor": false,
  "imageSlug": "episodio-072-marvel-ccxp-26-painel-vingadores-doutor-destino",
  "imageAlt": "Arte original de estúdio de podcast geek com dois microfones, fones e uma tela abstrata de convenção ao fundo, em amarelo e preto; sem logos, personagens ou pôsteres de filmes.",
  "publishedAt": "2026-12-15T09:20:00-03:00"
},
{
  "slug": "spotify-corta-400-vagas-reorganiza-podcasts",
  "categorySlug": "podcast",
  "title": "Spotify corta cerca de 400 vagas e reorganiza a área de podcasts",
  "subtitle": "Empresa anuncia nova liderança para negócios e pesquisa de podcasts a partir de 2027",
  "excerpt": "Em comunicado publicado em 9 de dezembro, o Spotify anunciou a saída de aproximadamente 5% dos funcionários e mudanças na estrutura que comanda os podcasts.",
  "paragraphs": [
    "O Spotify anunciou em 9 de dezembro uma reorganização que inclui a saída de cerca de 400 funcionários, aproximadamente 5% da força de trabalho. A empresa também propôs mudanças em alguns países, sujeitas à consulta a conselhos de trabalhadores, que podem afetar cerca de 250 cargos em 2027.",
    "Para quem produz podcast, a parte mais importante está na nova liderança da área. Nora Wessel passará a comandar o negócio de podcasts, enquanto Austin Lamon ficará responsável por pesquisa e desenvolvimento. Os dois se reportarão a Roman Wasenmüller, que mantém a supervisão interina dos podcasts.",
    "Segundo o comunicado, funcionários afetados continuam recebendo salário até o fim do ano, seguido de indenização média de sete meses, conforme regras locais e outros fatores.",
    "A mudança acontece em um momento em que podcasts em vídeo e publicidade ganham peso na estratégia das plataformas. Para criadores independentes, vale acompanhar se a nova estrutura altera descoberta, monetização e ferramentas oferecidas aos programas."
  ],
  "tags": [
    "Spotify",
    "podcasts",
    "mercado de áudio",
    "reestruturação"
  ],
  "sources": [
    {
      "nome": "Spotify Newsroom — An Update on December 2026 Organizational Changes",
      "url": "https://newsroom.spotify.com/2026-12-09/an-update-on-december-2026-organizational-changes/"
    }
  ],
  "isRumor": false,
  "imageSlug": "spotify-corta-400-vagas-reorganiza-podcasts",
  "imageAlt": "Ilustração original de um microfone de estúdio sobre uma mesa com organograma abstrato amarelo ao fundo, em preto, branco e cinza; sem logos e sem pessoas identificáveis.",
  "publishedAt": "2026-12-15T09:19:00-03:00"
},
{
  "slug": "copias-piratas-youtube-podcasts-megaphone-denuncia",
  "categorySlug": "podcast",
  "title": "Denúncia aponta cópias piratas de canais do YouTube virando podcasts com anúncios",
  "subtitle": "Levantamento encontrou pelo menos 45 programas aparentemente enviados sem permissão dos criadores originais",
  "excerpt": "Reportagem do Podnews relata que áudios copiados de vídeos populares foram hospedados no Megaphone, listados em aplicativos de podcast e monetizados com publicidade.",
  "paragraphs": [
    "Uma denúncia publicada pelo Podnews em 9 de dezembro acendeu um alerta para criadores de vídeo e podcast. Segundo a reportagem, a plataforma Megaphone, que pertence ao Spotify, estaria hospedando cópias em áudio de vídeos populares do YouTube, com anúncios inseridos nas gravações.",
    "O levantamento citado encontrou pelo menos 45 programas que aparentam ter sido enviados sem permissão dos criadores originais, por usuários com endereços de e-mail anônimos. Entre os exemplos mencionados estão cópias associadas aos canais 3Blue1Brown e AbrahamThePharmacist, listadas no Apple Podcasts.",
    "A reportagem afirma que Spotify, Megaphone e o usuário que fez o envio ganhariam dinheiro com a publicidade, e que foram pedidos esclarecimentos às empresas, principalmente sobre quem fica com a receita. Até a publicação, não havia uma explicação detalhada no material divulgado.",
    "O caso serve de aviso prático: quem produz conteúdo deve procurar periodicamente pelo nome do canal e dos episódios nos aplicativos de podcast. Encontrar uma cópia cedo facilita pedir remoção e proteger audiência e receita."
  ],
  "tags": [
    "podcasts piratas",
    "Megaphone",
    "Spotify",
    "YouTube",
    "direitos autorais"
  ],
  "sources": [
    {
      "nome": "Podnews — Megaphone’s pirate podcasts",
      "url": "https://podnews.pod.fan/episodes/a4b4c8500059f2ef3700e1b4843d7ecd9e9509d6f225cd3d847b46459d056ea9"
    }
  ],
  "isRumor": false,
  "imageSlug": "copias-piratas-youtube-podcasts-megaphone-denuncia",
  "imageAlt": "Arte original de duas fitas de áudio idênticas, uma com selo de alerta amarelo, sobre fundo preto; sem logos de plataformas e sem personagens.",
  "publishedAt": "2026-12-15T09:18:00-03:00"
},
{
  "slug": "publicidade-audio-online-cresce-2027-warc",
  "categorySlug": "podcast",
  "title": "Publicidade em áudio online deve seguir crescendo em 2027, prevê WARC",
  "subtitle": "Projeção indica desaceleração geral dos anúncios, mas áudio pela internet avança enquanto o rádio tradicional recua",
  "excerpt": "Nova previsão da WARC aponta crescimento menor da publicidade em 2027, com o áudio online — onde vivem podcasts e streaming — resistindo melhor que o rádio.",
  "paragraphs": [
    "A WARC divulgou em 14 de dezembro uma nova previsão para o mercado publicitário global. Depois de um 2026 forte, com crescimento estimado de 12,5%, a alta deve desacelerar para 7,9% em 2027.",
    "Para o áudio, o cenário é dividido. No conjunto, a publicidade em áudio deve ficar praticamente estável no próximo ano, mas o áudio online — categoria que inclui podcasts e serviços de streaming — tem previsão de crescer 5,9%. Na outra ponta, o rádio tradicional deve recuar 4%.",
    "Os números reforçam uma tendência conhecida de quem produz podcast: o dinheiro dos anunciantes está migrando para ambientes digitais, onde audiência e resultados são mais fáceis de medir.",
    "Previsão não é garantia, e programas pequenos continuam dependendo de nicho, constância e comunidade. Ainda assim, para criadores independentes, o recado é positivo: o formato segue no radar das marcas mesmo em um ano de crescimento mais lento."
  ],
  "tags": [
    "publicidade",
    "podcasts",
    "áudio online",
    "WARC",
    "mercado de mídia"
  ],
  "sources": [
    {
      "nome": "Podnews — Ad growth to slow in 2027, says new WARC forecast",
      "url": "https://podnews.net/update/ad-growth-2027-slowing"
    }
  ],
  "isRumor": false,
  "imageSlug": "publicidade-audio-online-cresce-2027-warc",
  "imageAlt": "Ilustração original de gráfico ascendente formado por ondas sonoras amarelas saindo de fones de ouvido genéricos, fundo preto; sem logos e sem números inventados.",
  "publishedAt": "2026-12-15T09:17:00-03:00"
},
{
  "slug": "rupert-grint-narra-ilha-do-tesouro-podcast-noiser",
  "categorySlug": "podcast",
  "title": "Rupert Grint narra todos os personagens de A Ilha do Tesouro em novo podcast",
  "subtitle": "Produção da Noiser adapta o clássico de Robert Louis Stevenson em episódios semanais, com a segunda parte chegando em 15 de dezembro",
  "excerpt": "Conhecido por Harry Potter, Rupert Grint assume sozinho o elenco inteiro da nova versão em áudio de A Ilha do Tesouro, lançada pela rede Noiser.",
  "paragraphs": [
    "A rede de podcasts Noiser lançou em 8 de dezembro uma nova adaptação em áudio de A Ilha do Tesouro, clássico de Robert Louis Stevenson publicado em 1883. A produção é narrada por Rupert Grint, conhecido pelo papel de Ron Weasley nos filmes de Harry Potter.",
    "O detalhe mais curioso é que Grint interpreta todos os personagens sozinho, do jovem Jim Hawkins ao pirata Long John Silver, incluindo até o papagaio Capitão Flint. A proposta é uma leitura seriada da obra, com desenho de som imersivo.",
    "Os episódios são lançados semanalmente e podem ser ouvidos gratuitamente nos aplicativos de podcast. A segunda parte ficou disponível em 15 de dezembro, enquanto assinantes do serviço pago da Noiser têm acesso antecipado aos capítulos seguintes.",
    "Para fãs de histórias de aventura e de audiobooks, é uma boa porta de entrada: um clássico curto, um narrador conhecido e o formato familiar de podcast, um capítulo por semana."
  ],
  "tags": [
    "Rupert Grint",
    "A Ilha do Tesouro",
    "Noiser",
    "audiobook",
    "podcast de ficção"
  ],
  "sources": [
    {
      "nome": "Noiser — Rupert Grint Sets Sail in Treasure Island",
      "url": "https://www.noiser.com/news/rupert-grint-sets-sail-in-treasure-island-noisers-new-audiobook-adventure"
    },
    {
      "nome": "Podnews — Rupert Grint Sets Sail with Noiser’s Treasure Island",
      "url": "https://podnews.net/press-release/treasure-island-ruper-grint"
    }
  ],
  "isRumor": false,
  "imageSlug": "rupert-grint-narra-ilha-do-tesouro-podcast-noiser",
  "imageAlt": "Arte original de navio pirata genérico navegando sobre ondas sonoras amarelas, com microfone de estúdio em primeiro plano; sem rosto de ator, sem personagens reconhecíveis e sem logos.",
  "publishedAt": "2026-12-15T09:16:00-03:00"
}
];

const LOCAL_ARTICLE_IMAGES: Record<string, { imageUrl: string; imageAlt: string }> = {
  filmes: {
    imageUrl: "/api/capas/filmes-dunesday?v=20261215",
    imageAlt: "Arte original de cinema com duas grandes estreias disputando a mesma semana em uma sala de exibição",
  },
  series: {
    imageUrl: "/api/capas/series-streaming?v=20261215",
    imageAlt: "Arte original de streaming com televisão, controle remoto e clima de maratona de séries no sofá",
  },
  games: {
    imageUrl: "/api/capas/games-silver-palace?v=20261215",
    imageAlt: "Arte original de game com um detetive em uma cidade vitoriana e elementos de RPG de ação",
  },
  animes: {
    imageUrl: "/api/capas/animes-jump-festa?v=20261215",
    imageAlt: "Arte original de festival de animes com palco, público e telões coloridos",
  },
  quadrinhos: {
    imageUrl: "/api/capas/quadrinhos-panini?v=20261215",
    imageAlt: "Arte original de quadrinhos e mangás empilhados em uma livraria",
  },
  terror: {
    imageUrl: "/api/capas/terror-resident-evil?v=20261215",
    imageAlt: "Arte original de terror com uma mansão sombria, névoa e clima de sobrevivência",
  },
  tecnologia: {
    imageUrl: "/api/capas/tecnologia-ichi?v=20261215",
    imageAlt: "Arte original de tecnologia e animação com artista, telas digitais e inteligência artificial",
  },
  podcast: {
    imageUrl: "/api/capas/podcast-episodio-071?v=20261215",
    imageAlt: "Arte original de podcast com microfones, fones de ouvido e uma mesa de gravação",
  },
};

function escapeHtml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export const LOCAL_ARTICLES: Article[] = LOCAL_ARTICLE_SEEDS.map((seed) => {
  const category = CATEGORIES.find((c) => c.slug === seed.categorySlug) ?? CATEGORIES[0];
  const fallbackImage = LOCAL_ARTICLE_IMAGES[seed.categorySlug];
  const image = seed.imageSlug ? { imageUrl: `/api/capas/${seed.imageSlug}?v=20261215`, imageAlt: seed.imageAlt || seed.title } : fallbackImage;
  const coverKey = image?.imageUrl.replace("/api/capas/", "").split("?")[0];
  const coverMeta = coverKey ? COVER_CREDITS[coverKey] : undefined;
  return {
    id: `local-${seed.slug}`,
    slug: seed.slug,
    title: seed.title,
    subtitle: seed.subtitle,
    excerpt: seed.excerpt,
    contentHtml: seed.paragraphs.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("\n"),
    imageUrl: image?.imageUrl,
    imageAlt: coverMeta?.alt || image?.imageAlt,
    imageCredit: coverMeta?.credit || (image ? "Imagem de divulgação" : undefined),
    author: "Equipe CTRL+ALT+NERD",
    categories: [category],
    tags: seed.tags,
    publishedAt: seed.publishedAt || "2026-12-15T09:16:00-03:00",
    sources: seed.sources,
    youtubeUrl: seed.youtubeUrl,
    isRumor: seed.isRumor,
  };
});
