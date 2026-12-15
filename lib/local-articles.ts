import { CATEGORIES } from "./site";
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
  }
];

const LOCAL_ARTICLE_IMAGES: Record<string, { imageUrl: string; imageAlt: string }> = {
  filmes: {
    imageUrl: "/api/capas/filmes-dunesday",
    imageAlt: "Arte original de cinema com duas grandes estreias disputando a mesma semana em uma sala de exibição",
  },
  series: {
    imageUrl: "/api/capas/series-streaming",
    imageAlt: "Arte original de streaming com televisão, controle remoto e clima de maratona de séries no sofá",
  },
  games: {
    imageUrl: "/api/capas/games-silver-palace",
    imageAlt: "Arte original de game com um detetive em uma cidade vitoriana e elementos de RPG de ação",
  },
  animes: {
    imageUrl: "/api/capas/animes-jump-festa",
    imageAlt: "Arte original de festival de animes com palco, público e telões coloridos",
  },
  quadrinhos: {
    imageUrl: "/api/capas/quadrinhos-panini",
    imageAlt: "Arte original de quadrinhos e mangás empilhados em uma livraria",
  },
  terror: {
    imageUrl: "/api/capas/terror-resident-evil",
    imageAlt: "Arte original de terror com uma mansão sombria, névoa e clima de sobrevivência",
  },
  tecnologia: {
    imageUrl: "/api/capas/tecnologia-ichi",
    imageAlt: "Arte original de tecnologia e animação com artista, telas digitais e inteligência artificial",
  },
  podcast: {
    imageUrl: "/api/capas/podcast-episodio-071",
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
  const image = LOCAL_ARTICLE_IMAGES[seed.categorySlug];
  return {
    id: `local-${seed.slug}`,
    slug: seed.slug,
    title: seed.title,
    subtitle: seed.subtitle,
    excerpt: seed.excerpt,
    contentHtml: seed.paragraphs.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("\n"),
    imageUrl: image?.imageUrl,
    imageAlt: image?.imageAlt,
    imageCredit: image ? "Arte original Ctrl+Alt+NERD" : undefined,
    author: "Equipe CTRL+ALT+NERD",
    categories: [category],
    tags: seed.tags,
    publishedAt: "2026-12-15T09:16:00-03:00",
    sources: seed.sources,
    isRumor: seed.isRumor,
  };
});
