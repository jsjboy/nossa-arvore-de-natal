/**
 * ============================================================
 *  CONFIGURAÇÃO DA NOSSA ÁRVORE DE NATAL
 * ============================================================
 *  Edite APENAS este arquivo para personalizar nomes, datas,
 *  carta, legendas, fotos, presentes e música.
 *
 *  Dica para as fotos e vídeos:
 *  Coloque suas mídias em ./assets/fotos/ e liste quantas quiser em `memories`.
 *  O posicionamento na árvore é automático quando `x` e `y` são omitidos.
 *  Para vídeos, defina `mediaType: "video"`, `video` (arquivo .mp4 sem som em loop)
 *  e `photo` (imagem de capa exibida dentro da bolinha aberta).
 * ============================================================
 */

export const CHRISTMAS_CONFIG = {
  // Nomes do casal e data do início do relacionamento
  couple: {
    herName: "Isadora",
    hisName: "Matheus",
    // Formato ISO: AAAA-MM-DDTHH:MM:SS (hora local do dispositivo)
    startDate: "2026-05-17T00:00:00",
    // Texto exibido logo abaixo do contador
    displayStartDate: "17 de maio de 2026",
    yearLabel: "NATAL DE 2026",
  },

  // Metadados usados no título da aba
  meta: {
    pageTitle: "Para Isadora, com amor — de Matheus",
  },

  // Tela inicial (céu noturno estrelado)
  opening: {
    subtitle: "Uma árvore personalizada com os nossos momentos juntos",
    hint: "Toque na estrela para acender nossa árvore",
    ctaLabel: "Acender a árvore",
  },

  // Cabeçalho quando a árvore está acesa
  header: {
    remainingSingular: "Ainda tem 1 surpresa esperando por você",
    remainingPlural: "Ainda tem {n} surpresas esperando por você",
    completeLabel: "Nossa árvore está completa ✨",
    replayFinaleLabel: "Ver cartão final",
  },

  // Carta aberta ao tocar no envelope entregue pelo Papai Noel
  letter: {
    prompt: "{hisName} deixou uma carta para você",
    envelopeTo: "para {herName}",
    envelopeFrom: "com amor, de {hisName}",
    envelopeHint: "Toque no envelope para abrir a carta",
    // Foto quadrada/vertical exibida no selo do envelope
    stampPhoto: "./assets/fotos/fofurinhas3-05_12_26.jpeg",
    salutation: "Para o amor da minha vida,",
    paragraphs: [
      "Mais um Natal chegou, e eu queria te dar um presente que não coubesse em uma caixa comum: um pedacinho da nossa história guardado em forma de árvore.",
      "Cada luz acesa aqui lembra uma risada nossa. Cada bolinha guarda um instante em que o meu mundo ficou mais bonito só porque você estava ali comigo.",
      "Obrigado por ser o meu lugar favorito, minha calmaria nos dias corridos e a razão pela qual eu amo tanto planejar o futuro.",
      "Que este seja só mais um de muitos Natais em que vamos encher a nossa árvore com memórias novas, abraços apertados e promessas cumpridas.",
    ],
    signature: "Com todo o meu amor, {hisName}",
  },

  // Memórias (bolinhas da árvore — quantidade dinâmica)
  // Se x e y forem omitidos, tree.js distribui automaticamente dentro da silhueta do pinheiro.
  // baublePattern: "solid" | "stripes" | "dots" | "band"
  // Para vídeos: mediaType: "video", video: caminho .mp4, photo: capa .jpg
  memories: [
    {
      id: 1,
      date: "17 de maio de 2026",
      title: "Onde tudo começou",
      caption: "Capa de chuva, Bota Fora e o primeiro sorriso seu que mudou a minha história.",
      mediaType: "video",
      video: "./assets/fotos/primeira-vez-bota-fora-17_05_26.mp4",
      photo: "./assets/fotos/primeira-vez-bota-fora-17_05_26-poster.jpg",
      focus: "50% 45%",
      baubleColor: "crimson",
      baublePattern: "solid",
    },
    {
      id: 2,
      date: "5 de julho de 2026",
      title: "Copa do Mundo juntos",
      caption: "Bandeira do Brasil, jogo no telão e a melhor companhia do mundo para torcer junto.",
      photo: "./assets/fotos/copa-do-mundo-05_07_26.jpeg",
      focus: "50% 52%",
      baubleColor: "blue",
      baublePattern: "stripes",
    },
    {
      id: 3,
      date: "16 de agosto de 2026",
      title: "Meu aniversário com você",
      caption: "O melhor presente do meu aniversário já estava bem ali, sorrindo do meu lado.",
      photo: "./assets/fotos/meu-aniversario-16_08_26.jpeg",
      focus: "50% 35%",
      baubleColor: "ivory",
      baublePattern: "band",
    },
    {
      id: 4,
      date: "24 de agosto de 2026",
      title: "Passeio no shopping",
      caption: "Careta, risada e a prova de que até um passeio simples vira lembrança favorita com você.",
      photo: "./assets/fotos/shopping-24_08_26.jpeg",
      focus: "50% 52%",
      baubleColor: "blush",
      baublePattern: "dots",
    },
    {
      id: 5,
      date: "28 de agosto de 2026",
      title: "Esquenta antes da festa",
      caption: "Combinando de branco e já no clima da noite — a gente mal sabia o quanto ia se divertir.",
      photo: "./assets/fotos/before-party-28_08_26.jpeg",
      focus: "56% 32%",
      baubleColor: "plum",
      baublePattern: "band",
    },
    {
      id: 6,
      date: "28 de agosto de 2026",
      title: "Nossa festinha",
      caption: "Luzes baixas, beijinho pra foto e mais uma noite inesquecível ao seu lado.",
      photo: "./assets/fotos/festinha-28_08_26.jpeg",
      focus: "50% 45%",
      baubleColor: "crimson",
      baublePattern: "dots",
    },
    {
      id: 7,
      date: "8 de setembro de 2026",
      title: "Show do Luan Santana",
      caption: "Chapéu brilhando no Rodeio Itu e nós dois cantando alto no frio da noite.",
      photo: "./assets/fotos/luan_santana-08_09_26.jpeg",
      focus: "50% 62%",
      baubleColor: "blue",
      baublePattern: "band",
    },
    {
      id: 8,
      date: "11 de setembro de 2026",
      title: "Nosso rolezinho",
      caption: "Não importa o lugar nem a hora: se você está comigo, o rolê já valeu a pena.",
      photo: "./assets/fotos/rolezinho-11_09_26.jpeg",
      focus: "50% 66%",
      baubleColor: "ivory",
      baublePattern: "stripes",
    },
    {
      id: 9,
      date: "19 de setembro de 2026",
      title: "Almoço juntos",
      caption: "Um almoço gostoso, cabeça encostada no ombro e a paz de ter você por perto.",
      photo: "./assets/fotos/almoco-juntos_19_09_26.jpeg",
      focus: "50% 48%",
      baubleColor: "blush",
      baublePattern: "solid",
    },
    {
      id: 10,
      date: "12 de outubro de 2026",
      title: "Nosso cineminha",
      caption: "Escurinho da sala, você encostada no meu ombro e o meu programa favorito de todos.",
      photo: "./assets/fotos/cineminha_12_10_26.jpeg",
      focus: "52% 48%",
      baubleColor: "plum",
      baublePattern: "dots",
    },
    {
      id: 11,
      date: "17 de outubro de 2026",
      title: "Nosso date italiano",
      caption: "Massa boa, conversa que não acaba e esse sorriso na minha frente que me ganha toda vez.",
      photo: "./assets/fotos/date-juntos_17_10_26.jpeg",
      focus: "50% 24%",
      baubleColor: "crimson",
      baublePattern: "stripes",
    },
    {
      id: 12,
      date: "24 de outubro de 2026",
      title: "Japonês com a sogrinha",
      caption: "Mesa farta de japonês, risadas em família e o privilégio de fazer parte da sua vida.",
      photo: "./assets/fotos/japones-com-a-sogrinha_24_10_26.jpeg",
      focus: "55% 45%",
      baubleColor: "blue",
      baublePattern: "dots",
    },
    {
      id: 13,
      date: "1 de novembro de 2026",
      title: "Cachoeira em Joanópolis",
      caption: "Natureza, cachoeira ao fundo e a certeza de que viajar com você deixa tudo mais bonito.",
      photo: "./assets/fotos/viagem-joanopolis-cachoeira-01_11_26.jpeg",
      focus: "50% 58%",
      baubleColor: "ivory",
      baublePattern: "solid",
    },
    {
      id: 14,
      date: "14 de novembro de 2026",
      title: "Minha dorminhoca",
      caption: "Você apagada no meu ombro e eu fazendo carinho — o meu lugar favorito no mundo inteiro.",
      photo: "./assets/fotos/dorminhoca-14_11_26.jpeg",
      focus: "48% 36%",
      baubleColor: "blush",
      baublePattern: "band",
    },
    {
      id: 15,
      date: "28 de novembro de 2026",
      title: "Jogos Jurídicos",
      caption: "Combinando de vermelho e curtindo juntos mais uma noite cheia de energia e carinho.",
      photo: "./assets/fotos/jogos-juridicos-28_11_26.jpeg",
      focus: "50% 42%",
      baubleColor: "crimson",
      baublePattern: "band",
    },
    {
      id: 16,
      date: "5 de dezembro de 2026",
      title: "Mordidinha no espelho",
      caption: "O seu jeito carinhoso (e um pouquinho perigoso) de demonstrar amor na frente do espelho.",
      photo: "./assets/fotos/fofurinhas-05_12_26.jpeg",
      focus: "50% 38%",
      baubleColor: "plum",
      baublePattern: "solid",
    },
    {
      id: 17,
      date: "5 de dezembro de 2026",
      title: "Olhar apaixonado",
      caption: "Aquele olhar que diz tudo sem precisar de nenhuma palavra.",
      photo: "./assets/fotos/fofurinhas2-05_12_26.jpeg",
      focus: "54% 38%",
      baubleColor: "blue",
      baublePattern: "solid",
    },
    {
      id: 18,
      date: "5 de dezembro de 2026",
      title: "Nosso beijo",
      caption: "Um abraço apertado, um beijo gostoso e a vontade de congelar o tempo nesse instante.",
      photo: "./assets/fotos/fofurinhas3-05_12_26.jpeg",
      focus: "54% 42%",
      baubleColor: "blush",
      baublePattern: "stripes",
    },
    {
      id: 19,
      date: "12 de dezembro de 2026",
      title: "Praiouu!",
      caption: "Sol, mar, óculos escuros e a melhor companhia para qualquer dia de praia.",
      photo: "./assets/fotos/praiouu-12_12_26.jpeg",
      focus: "50% 64%",
      baubleColor: "ivory",
      baublePattern: "dots",
    },
    {
      id: 20,
      date: "20 de dezembro de 2026",
      title: "Clima de Natal",
      caption: "Entrando no clima do nosso Natal cercados de luzes, sorrisos e gente especial.",
      photo: "./assets/fotos/ho-ho-ho-20_12_26.jpeg",
      focus: "50% 60%",
      baubleColor: "crimson",
      baublePattern: "dots",
    },
  ],

  // 3 presentes na base da árvore (Vales vintage)
  // boxTheme: "pink-dots" | "blue-stripes" | "crimson-dots"
  // iconType: "dinner" | "movie" | "shopping"
  vouchers: [
    {
      id: 1,
      number: "Nº 01",
      title: "Jantar à luz de velas",
      description: "Uma noite especial no restaurante que você escolher, com sobremesa inclusa e muita conversa boa.",
      validity: "VÁLIDO PARA SEMPRE",
      boxTheme: "pink-dots",
      iconType: "dinner",
    },
    {
      id: 2,
      number: "Nº 02",
      title: "Noite de Cinema & Carinho",
      description: "Maratona dos seus filmes favoritos, cobertor quentinho, brigadeiro e cafuné garantido até dormir.",
      validity: "VÁLIDO PARA SEMPRE",
      boxTheme: "blue-stripes",
      iconType: "movie",
    },
    {
      id: 3,
      number: "Nº 03",
      title: "Carrinho de Compras",
      description: "Vou realizar o seu carrinho favorito de presentes! Você merece tudo de mais lindo. Eu te amo.",
      validity: "VÁLIDO PARA SEMPRE",
      boxTheme: "crimson-dots",
      iconType: "shopping",
    },
  ],

  // Cartão postal final ("A nossa árvore está completa")
  finale: {
    eyebrow: "A nossa árvore está completa",
    heading: "Feliz Natal, {herName}",
    message: "Que venham muitos Natais com a nossa árvore cada vez mais cheia de lembranças. Eu te amo.",
    signature: "Com amor, {hisName}",
    buttonText: "Voltar para a árvore",
  },

  // Música de fundo e efeitos sonoros
  // Se customMp3Url for null, usa uma caixinha de música natalina suave gerada pelo próprio navegador.
  audio: {
    enabledByDefault: true,
    customMp3Url: null,
    // Exemplo com arquivo próprio:
    // customMp3Url: "./assets/audio/nossa-musica.mp3",
  },
};
