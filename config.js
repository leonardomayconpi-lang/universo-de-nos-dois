// EDITE AQUI. Todos os textos das estrelas e da carta são provisórios.
// Mantenha cinco itens por grupo. Use foto: "imagens/01.jpg" ou deixe vazio.
// Para recomeçar em todos os dispositivos, mude a versão de progresso.
const config = {
  para: "Meu amor",
  de: "Leonardo",
  musica: "", // Exemplo: "audios/piano.mp3"
  versao: 1,
  estrelas: [
    // NOSSO PASSADO — substitua pelas lembranças reais de vocês.
    { titulo: "O primeiro encontro", texto: "Se eu pudesse voltar ao nosso primeiro encontro, iria só para sentir outra vez o frio na barriga de ter você por perto. A gente indo comprar a aliança e eu ficando nervoso e feliz, sem saber o que fazer direito...", foto: "imagens/enc.jpeg" },
    { titulo: "As primeiras conversas", texto: "Queria poder ler as nossas primeiras conversas com os olhos de quem ainda não fazia ideia do quanto você ia significar pra mim. Você puxando assunto sobre o jogo do Brasil, horas depois de eu ter enchido você de pipoca, e você aceitando por vergonha... Já te achava maravilhosa e linda desde antes daquele momento.", foto: "" },
    { titulo: "O começo de nós", texto: "Acho que foi nesse instante que eu comecei a pensar mais em nós dois. Sinceramente, eu não sabia como ia ser. Tinha medo de me tornar um namorado ruim, de não ser suficiente, mas você me mostrou o contrário do que eu pensava de mim mesmo. Mudou como eu queria meu futuro. Nesse futuro, eu agora só consigo me imaginar com você.", foto: "imagens/fo.jpeg" },
    { titulo: "Um instante só nosso", texto: "Se eu pudesse guardar um pedacinho do tempo, escolheria um daqueles instantes em que só a gente entende a graça.", foto: "" },
    { titulo: "Caminhos", texto: "Às vezes penso em quantas pequenas escolhas me trouxeram até você. Tenho vontade de agradecer por cada uma.", foto: "imagens/nos-4.webp" },
    // NOSSO PRESENTE
    { titulo: "Seu sorriso", texto: "Gosto do seu sorriso, mas tenho um carinho especial pelo segundinho antes dele, quando seus olhos já entregaram tudo. Gosto de cada canto do seu rosto, de cada pequeno toque que eu dou nele pra saber se é real. Você fica maravilhosa a cada sorriso que dá e me deixa feliz em cada momento dele.", foto: "" },
    { titulo: "O seu jeito", texto: "Admiro a delicadeza (às vezes, nem tanta) com que você percebe coisas que passariam despercebidas por mim. Gosto de como você fala tudo. Às vezes, acho que você pode tentar relaxar mais, mas é o seu jeito e tô me acostumando com ele. Eu te amo por você ser quem é.", foto: "imagens/nos-3.webp" },
    { titulo: "Uma terça qualquer", texto: "Você me faz querer viver junto até a parte mais comum da vida. Principalmente essa parte. Quero passar mais tempo com você, ficar abraçados a tarde toda, poder te beijar e a gente poder descansar, pois vejo que você fica com sono perto de mim.", foto: "" },
    { titulo: "De perto", texto: "Tem tanta coisa que eu admiro em você. Uma das minhas favoritas é a coragem de ser quem você é.", foto: "imagens/nos-6.webp" },
    { titulo: "Pra te contar", texto: "Uma coisa boa acontece e eu já penso em como vou te contar. A alegria começa outra vez quando imagino sua reação. Quero saber o que você pensa, o que você acha. Gosto de falar com você e acho que, às vezes, uso isso só pra falar mais com você.", foto: "" },
    // NOSSO FUTURO
    { titulo: "Uma janela nova", texto: "Acho que essa foi a primeira roupa que comprei para você. A foto é só uma referência, pois já vi você usando o vestido pessoalmente e vi o quão linda ficou. Você não estava somente deslumbrante, estava maravilhosa, incrivelmente linda. A melhor parte não foi o vestido, e sim a sua felicidade ao recebê-lo. Só pelo seu sorriso já valeu a pena ter te dado o vestido.", foto: "imagens/nos-5.webp" },
    { titulo: "Um céu inteiro", texto: "Um dia, quero te levar pra longe das luzes da cidade e procurar essas quinze estrelas no céu de verdade.", foto: "" },
    { titulo: "Nossos domingos", texto: "Quando penso em casa, imagino um domingo preguiçoso, um tempinho que a gente passa junto. Todos esses momentos são inesquecíveis. Penso no quão espetacular você é e em como me faz sentir.", foto: "imagens/nos-2.webp" },
    { titulo: "Na primeira fila", texto: "Quero estar bem perto quando você realizar os seus sonhos. E quero estar por perto nos dias de tentar de novo também. Eu não sou alguém que tinha sonhos, mas, já que achei uma pessoa que é como um sonho para mim, eu irei tentar realizar todos os seus. Não quero somente estar perto para ver você realizá-los. Quero ser um dos motivos de você conseguir.", foto: "" },
    { titulo: "Daqui a muitos anos", texto: "Quero que um dia a gente se lembre desta noite e sorria por saber quanta coisa bonita ainda estava por vir. Foi numa brincadeira que eu fiz isso, mas minhas palavras não foram de brincadeira. Eu te amo por você ser quem é. Sei que vamos mudar ainda, mas quero que, ao acordar, a primeira coisa que eu faça ainda seja falar com você.\n\nEU TE AMO", video: "imagens/lembranca.mp4" }
  ],
  // CARTA PROVISÓRIA. Cada item vira uma página. Sem fotos aqui, usamos as das estrelas.
  carta: [
    { texto: "Hoje eu queria estar aí do seu lado. Como não posso, fiz um céu que cabe na palma da sua mão.", foto: "imagens/nos-4.webp" },
    { texto: "Enquanto você tocava em cada estrela, eu queria poder ver o seu rosto. Fiquei imaginando em qual delas você ia sorrir.", foto: "imagens/nos-1.webp" },
    { texto: "Eu te amo. E quando você fechar esta página, ainda vou estar aqui, querendo saber como foi o seu dia e quando vou poder te abraçar.", foto: "imagens/nos-2.webp" }
  ]
};
