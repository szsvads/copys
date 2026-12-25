// Cada copy tem um id fixo: a marca de "gravada" fica presa a ele. Não reaproveitar nem trocar ids.
const PRODUTOS = [
  {
    id: "fit-hair",
    nome: "Fit Hair",
    detalhe: "Kit com 3 potes",
    copies: [
      {
        id: "fh-01",
        tela: "Só shampoo caro não basta 😳",
        texto: [
          "Você compra shampoo caro, máscara cara, e esquece de cuidar do cabelo por dentro?",
          "Porque o cabelo também precisa de nutriente, né?",
          "Aí que entra o Fit Hair.",
          "Tem biotina, zinco, ferro, cisteína, tudo numa cápsula só.",
          "Basta uma cápsula por dia e já foi.",
          "E o kit com três tá saindo bem mais em conta do que comprar separado.",
          "O problema é que essa é uma oferta relâmpago, então pode acabar a qualquer momento.",
          "Se o link ainda estiver aparecendo aqui embaixo, é porque ainda tem algumas unidades disponíveis."
        ]
      },
      {
        id: "fh-02",
        tela: "E por dentro, quem cuida? 👀",
        texto: [
          "Você gasta com creme, com óleo, com ampola, e esquece que cabelo também se cuida por dentro?",
          "Porque tudo isso aí fica do lado de fora, né?",
          "É aí que entra o Fit Hair, da Always Fit.",
          "Ele junta biotina, ferro, zinco e cisteína numa cápsula só.",
          "Você toma uma cápsula por dia e acabou.",
          "E pegando o kit com três, sai bem mais em conta do que comprar separado.",
          "Só que é oferta relâmpago: depois que você rolar esse vídeo, talvez não pegue ela de novo.",
          "Se o carrinho laranja ainda aparecer aqui embaixo, é porque ainda não esgotou."
        ]
      },
      {
        id: "fh-03",
        tela: "Quantos produtos tem no seu banheiro? 😅",
        texto: [
          "Quantos produtos de cabelo tem no seu banheiro agora?",
          "Aposto que uns cinco. E nenhum deles cuida do cabelo por dentro, né?",
          "Por isso que eu quero te mostrar o Fit Hair.",
          "É biotina, cisteína, cobre, zinco e ainda vem vitamina junto, numa cápsula só.",
          "É só uma cápsula por dia, sem complicar.",
          "E no kit com três, cada pote sai bem mais em conta do que comprando separado.",
          "Mas já te aviso: é oferta relâmpago, então pode acabar a qualquer momento.",
          "Então, se o link ainda tá aparecendo aqui embaixo, ainda dá tempo de pegar o seu."
        ]
      },
      {
        id: "fh-04",
        tela: "Só cuida do cabelo no banho? 🚿",
        texto: [
          "Se você só cuida do cabelo na hora do banho, presta atenção nisso.",
          "O banho cuida do fio por fora, só que o cabelo também precisa de nutriente.",
          "Olha esse aqui: é o Fit Hair, da Always Fit.",
          "Tem biotina, zinco, selênio, colágeno, tudo na mesma fórmula.",
          "Não tem segredo: é uma cápsula por dia.",
          "Só não compra separado, porque o kit com três tá saindo bem mais em conta.",
          "O problema é que é oferta relâmpago, e eu não sei até quando fica.",
          "Se o carrinho laranja ainda tiver aí embaixo, ainda dá tempo. Se sumiu, acabou."
        ]
      },
      {
        id: "fh-05",
        tela: "Para de comprar máscara toda semana ✋",
        texto: [
          "Para de comprar máscara nova toda semana.",
          "Antes de testar mais uma, vê se você não tá esquecendo do básico, que é cuidar por dentro.",
          "Então deixa eu te apresentar o Fit Hair.",
          "Vem biotina, colágeno, silício e zinco, tudo na mesma fórmula.",
          "Uma cápsula por dia, e você nem precisa pensar mais nisso.",
          "E olha o kit com três: tá bem mais em conta do que levar um por um.",
          "Só tem um detalhe: isso é oferta relâmpago e pode sair do ar a qualquer momento.",
          "Enquanto o link aparecer aqui embaixo, é porque ainda tem unidade disponível."
        ]
      },
      {
        id: "fh-06",
        tela: "Pouca gente lembra disso 🤫",
        texto: [
          "Deixa eu te contar uma coisa que pouca gente lembra quando o assunto é cabelo.",
          "Ele também precisa de nutriente. Não é só shampoo e condicionador.",
          "E é pra isso que existe o Fit Hair.",
          "Em vez de um pote pra cada coisa, já vem biotina, zinco, ferro e colágeno juntos.",
          "É uma cápsula por dia, depois de comer, e pronto.",
          "E o kit com três tá saindo bem mais em conta do que comprar separado.",
          "Só que é oferta relâmpago, e oferta relâmpago acaba do nada.",
          "Se você ainda tá vendo o carrinho laranja aqui embaixo, é porque ainda tem algumas unidades."
        ]
      },
      {
        id: "fh-07",
        tela: "Você também finge que não viu? 👀",
        texto: [
          "Sabe aquele monte de cabelo que fica na escova e você finge que não viu?",
          "Pois é, para de fingir e começa a se cuidar, por fora e por dentro.",
          "Foi por isso que eu trouxe o Fit Hair pra você ver.",
          "É biotina, zinco, cobre, vitamina C, tudo no mesmo pote.",
          "É uma cápsula depois do almoço e tá feito.",
          "E pegando o kit com três, sai bem mais em conta do que comprar separado.",
          "O problema é que essa é uma oferta relâmpago, então pode acabar a qualquer momento.",
          "Vou deixar o link aqui embaixo. Se ele ainda aparecer pra você, é porque ainda tem."
        ]
      },
      {
        id: "fh-08",
        tela: "Quanto fio ficou no ralo? 😳",
        texto: [
          "Lavou o cabelo e foi olhar quanto fio ficou no ralo?",
          "Todo mundo já fez isso. E quase ninguém lembra de cuidar do cabelo por dentro.",
          "Aí que entra o Fit Hair.",
          "Aqui dentro tem biotina, zinco, selênio e vitamina E, tudo no mesmo pote.",
          "É uma por dia, depois da refeição, e segue a vida.",
          "E no kit com três, cada pote sai bem mais em conta do que comprando separado.",
          "Só que é oferta relâmpago: depois que você rolar esse vídeo, talvez não pegue ela de novo.",
          "Se o carrinho laranja ainda aparecer aqui embaixo, é porque ainda não esgotou."
        ]
      },
      {
        id: "fh-09",
        tela: "E o cabelo que lute 😂",
        texto: [
          "Você faz luzes, faz progressiva, faz escova, e o cabelo que lute, né?",
          "Se você exige tanto dele, o mínimo é cuidar por dentro também.",
          "É aí que entra o Fit Hair, da Always Fit.",
          "Tem biotina, zinco, ferro, cisteína, tudo numa cápsula só.",
          "Tomou uma cápsula no dia, já foi.",
          "Só não compra separado, porque o kit com três tá saindo bem mais em conta.",
          "Mas já te aviso: é oferta relâmpago, então pode acabar a qualquer momento.",
          "Então, se o link ainda tá aparecendo aqui embaixo, ainda dá tempo de pegar o seu."
        ]
      },
      {
        id: "fh-10",
        tela: "Chapinha toda semana? 🔥",
        texto: [
          "Secador, chapinha, babyliss. Seu cabelo passa por isso toda semana?",
          "A gente capricha no protetor térmico e esquece dos nutrientes.",
          "Por isso que eu quero te mostrar o Fit Hair.",
          "Ele junta biotina, ferro, zinco e cisteína numa cápsula só.",
          "Basta uma cápsula por dia e já foi.",
          "E olha o kit com três: tá bem mais em conta do que levar um por um.",
          "O problema é que é oferta relâmpago, e eu não sei até quando fica.",
          "Se o carrinho laranja ainda tiver aí embaixo, ainda dá tempo. Se sumiu, acabou."
        ]
      },
      {
        id: "fh-11",
        tela: "Vive de cabelo preso? 😩",
        texto: [
          "Se você prende o cabelo todo dia porque não gosta de como ele tá, esse vídeo é pra você.",
          "Às vezes a gente só lembra de passar produto e esquece de cuidar por dentro.",
          "Olha esse aqui: é o Fit Hair, da Always Fit.",
          "É biotina, cisteína, cobre, zinco e ainda vem vitamina junto, numa cápsula só.",
          "Você toma uma cápsula por dia e acabou.",
          "E o kit com três tá saindo bem mais em conta do que comprar separado.",
          "Só tem um detalhe: isso é oferta relâmpago e pode sair do ar a qualquer momento.",
          "Enquanto o link aparecer aqui embaixo, é porque ainda tem unidade disponível."
        ]
      },
      {
        id: "fh-12",
        tela: "Há quanto tempo você não solta o cabelo? 💭",
        texto: [
          "Faz quanto tempo que você não gosta do seu cabelo solto?",
          "Antes de sair comprando mais um creme, lembra que ele também precisa de nutriente.",
          "Então deixa eu te apresentar o Fit Hair.",
          "Tem biotina, zinco, selênio, colágeno, tudo na mesma fórmula.",
          "É só uma cápsula por dia, sem complicar.",
          "E pegando o kit com três, sai bem mais em conta do que comprar separado.",
          "Só que é oferta relâmpago, e oferta relâmpago acaba do nada.",
          "Se você ainda tá vendo o carrinho laranja aqui embaixo, é porque ainda tem algumas unidades."
        ]
      },
      {
        id: "fh-13",
        tela: "Não compra outro shampoo ainda 🛑",
        texto: [
          "Não compra mais nenhum shampoo antes de ver isso.",
          "Shampoo limpa, e limpa bem. Mas nutriente o seu cabelo precisa receber por dentro.",
          "E é pra isso que existe o Fit Hair.",
          "Vem biotina, colágeno, silício e zinco, tudo na mesma fórmula.",
          "Não tem segredo: é uma cápsula por dia.",
          "E no kit com três, cada pote sai bem mais em conta do que comprando separado.",
          "O problema é que essa é uma oferta relâmpago, então pode acabar a qualquer momento.",
          "Vou deixar o link aqui embaixo. Se ele ainda aparecer pra você, é porque ainda tem."
        ]
      },
      {
        id: "fh-14",
        tela: "Cabelo sem graça e unha fraca? 💅",
        texto: [
          "Unha fraca e cabelo sem graça: você também tá assim?",
          "Cabelo e unha precisam de nutriente, e isso não vem dentro do shampoo.",
          "Foi por isso que eu trouxe o Fit Hair pra você ver.",
          "Em vez de um pote pra cada coisa, já vem biotina, zinco, ferro e colágeno juntos.",
          "Uma cápsula por dia, e você nem precisa pensar mais nisso.",
          "Só não compra separado, porque o kit com três tá saindo bem mais em conta.",
          "Só que é oferta relâmpago: depois que você rolar esse vídeo, talvez não pegue ela de novo.",
          "Se o link ainda estiver aparecendo aqui embaixo, é porque ainda tem algumas unidades disponíveis."
        ]
      },
      {
        id: "fh-15",
        tela: "Base na unha, máscara no cabelo... 💅",
        texto: [
          "Você passa base na unha e máscara no cabelo, mas e por dentro?",
          "Porque os dois também precisam de nutriente, e quase ninguém lembra disso.",
          "Aí que entra o Fit Hair.",
          "É biotina, zinco, cobre, vitamina C, tudo no mesmo pote.",
          "É uma cápsula por dia, depois de comer, e pronto.",
          "E olha o kit com três: tá bem mais em conta do que levar um por um.",
          "Mas já te aviso: é oferta relâmpago, então pode acabar a qualquer momento.",
          "Então, se o link ainda tá aparecendo aqui embaixo, ainda dá tempo de pegar o seu."
        ]
      },
      {
        id: "fh-16",
        tela: "Lava, hidrata e esquece 🤦‍♀️",
        texto: [
          "Todo mundo faz a mesma coisa com o cabelo: lava, hidrata e esquece do resto.",
          "E o resto é justamente o cuidado por dentro.",
          "É aí que entra o Fit Hair, da Always Fit.",
          "Aqui dentro tem biotina, zinco, selênio e vitamina E, tudo no mesmo pote.",
          "É uma cápsula depois do almoço e tá feito.",
          "E o kit com três tá saindo bem mais em conta do que comprar separado.",
          "O problema é que é oferta relâmpago, e eu não sei até quando fica.",
          "Se o carrinho laranja ainda tiver aí embaixo, ainda dá tempo. Se sumiu, acabou."
        ]
      },
      {
        id: "fh-17",
        tela: "Por que ninguém fala disso? 🤔",
        texto: [
          "Por que quase ninguém fala de cuidar do cabelo por dentro?",
          "Só se fala em creme, em óleo, em finalizador. E os nutrientes, cadê?",
          "Por isso que eu quero te mostrar o Fit Hair.",
          "Tem biotina, zinco, ferro, cisteína, tudo numa cápsula só.",
          "É uma por dia, depois da refeição, e segue a vida.",
          "E pegando o kit com três, sai bem mais em conta do que comprar separado.",
          "Só tem um detalhe: isso é oferta relâmpago e pode sair do ar a qualquer momento.",
          "Enquanto o link aparecer aqui embaixo, é porque ainda tem unidade disponível."
        ]
      },
      {
        id: "fh-18",
        tela: "Tá faltando uma coisa na sua rotina 👇",
        texto: [
          "Eu aposto que tá faltando uma coisa na sua rotina de cabelo.",
          "Shampoo tem, máscara tem, óleo tem. Falta cuidar por dentro.",
          "Olha esse aqui: é o Fit Hair, da Always Fit.",
          "Ele junta biotina, ferro, zinco e cisteína numa cápsula só.",
          "Tomou uma cápsula no dia, já foi.",
          "E no kit com três, cada pote sai bem mais em conta do que comprando separado.",
          "Só que é oferta relâmpago, e oferta relâmpago acaba do nada.",
          "Se você ainda tá vendo o carrinho laranja aqui embaixo, é porque ainda tem algumas unidades."
        ]
      },
      {
        id: "fh-19",
        tela: "Cuidar do cabelo dá trabalho? 😮‍💨",
        texto: [
          "Se você acha que cuidar do cabelo dá muito trabalho, olha isso.",
          "Pra cuidar por dentro, você não precisa de dez passos nem de meia hora no banheiro.",
          "Então deixa eu te apresentar o Fit Hair.",
          "É biotina, cisteína, cobre, zinco e ainda vem vitamina junto, numa cápsula só.",
          "Basta uma cápsula por dia e já foi.",
          "Só não compra separado, porque o kit com três tá saindo bem mais em conta.",
          "O problema é que essa é uma oferta relâmpago, então pode acabar a qualquer momento.",
          "Vou deixar o link aqui embaixo. Se ele ainda aparecer pra você, é porque ainda tem."
        ]
      },
      {
        id: "fh-20",
        tela: "Cronograma capilar? Quem aguenta? 😅",
        texto: [
          "Quem é que tem tempo pra fazer cronograma capilar toda semana?",
          "A vida é corrida mesmo. Por isso o cuidado por dentro tem que ser simples.",
          "E é pra isso que existe o Fit Hair.",
          "Tem biotina, zinco, selênio, colágeno, tudo na mesma fórmula.",
          "Você toma uma cápsula por dia e acabou.",
          "E olha o kit com três: tá bem mais em conta do que levar um por um.",
          "Só que é oferta relâmpago: depois que você rolar esse vídeo, talvez não pegue ela de novo.",
          "Se o link ainda estiver aparecendo aqui embaixo, é porque ainda tem algumas unidades disponíveis."
        ]
      },
      {
        id: "fh-21",
        tela: "Pra quem tem preguiça 🙋‍♀️",
        texto: [
          "Tem preguiça de cuidar do cabelo? Então fica aqui, que esse vídeo é pra você.",
          "Tem um cuidado por dentro que leva menos tempo do que escovar os dentes.",
          "Foi por isso que eu trouxe o Fit Hair pra você ver.",
          "Vem biotina, colágeno, silício e zinco, tudo na mesma fórmula.",
          "É só uma cápsula por dia, sem complicar.",
          "E o kit com três tá saindo bem mais em conta do que comprar separado.",
          "Mas já te aviso: é oferta relâmpago, então pode acabar a qualquer momento.",
          "Se o carrinho laranja ainda aparecer aqui embaixo, é porque ainda não esgotou."
        ]
      },
      {
        id: "fh-22",
        tela: "E fora do chuveiro? 🚿",
        texto: [
          "Qual foi a última vez que você cuidou do cabelo sem ser no chuveiro?",
          "Pois é, a gente esquece que o cabelo também precisa de nutriente.",
          "Aí que entra o Fit Hair.",
          "Em vez de um pote pra cada coisa, já vem biotina, zinco, ferro e colágeno juntos.",
          "Não tem segredo: é uma cápsula por dia.",
          "E pegando o kit com três, sai bem mais em conta do que comprar separado.",
          "O problema é que é oferta relâmpago, e eu não sei até quando fica.",
          "Se o carrinho laranja ainda tiver aí embaixo, ainda dá tempo. Se sumiu, acabou."
        ]
      },
      {
        id: "fh-23",
        tela: "Cinco cremes e ainda reclama 😂",
        texto: [
          "Você tem cinco cremes no banheiro e ainda reclama do cabelo?",
          "Calma, não precisa de mais um. Talvez só esteja faltando cuidar por dentro.",
          "É aí que entra o Fit Hair, da Always Fit.",
          "É biotina, zinco, cobre, vitamina C, tudo no mesmo pote.",
          "Uma cápsula por dia, e você nem precisa pensar mais nisso.",
          "E no kit com três, cada pote sai bem mais em conta do que comprando separado.",
          "Só tem um detalhe: isso é oferta relâmpago e pode sair do ar a qualquer momento.",
          "Enquanto o link aparecer aqui embaixo, é porque ainda tem unidade disponível."
        ]
      },
      {
        id: "fh-24",
        tela: "Manda pra aquela amiga 📲",
        texto: [
          "Manda esse vídeo pra aquela amiga que vive reclamando do cabelo.",
          "Ela já testou tudo que é creme, mas aposto que esqueceu de cuidar por dentro.",
          "Por isso que eu quero te mostrar o Fit Hair.",
          "Aqui dentro tem biotina, zinco, selênio e vitamina E, tudo no mesmo pote.",
          "É uma cápsula por dia, depois de comer, e pronto.",
          "Só não compra separado, porque o kit com três tá saindo bem mais em conta.",
          "Só que é oferta relâmpago, e oferta relâmpago acaba do nada.",
          "Se você ainda tá vendo o carrinho laranja aqui embaixo, é porque ainda tem algumas unidades."
        ]
      },
      {
        id: "fh-25",
        tela: "Você lê o rótulo? 🔍",
        texto: [
          "Você já parou pra ler o que tem na sua vitamina de cabelo?",
          "Muita gente compra só pela embalagem e nem olha a fórmula.",
          "Olha esse aqui: é o Fit Hair, da Always Fit.",
          "Tem biotina, zinco, ferro, cisteína, tudo numa cápsula só.",
          "É uma cápsula depois do almoço e tá feito.",
          "E olha o kit com três: tá bem mais em conta do que levar um por um.",
          "O problema é que essa é uma oferta relâmpago, então pode acabar a qualquer momento.",
          "Vou deixar o link aqui embaixo. Se ele ainda aparecer pra você, é porque ainda tem."
        ]
      },
      {
        id: "fh-26",
        tela: "Vai comprar vitamina de cabelo? 👀",
        texto: [
          "Vai comprar vitamina pro cabelo? Olha isso antes.",
          "Vê se ela junta vários nutrientes ou se você vai ter que comprar um monte de pote.",
          "Então deixa eu te apresentar o Fit Hair.",
          "Ele junta biotina, ferro, zinco e cisteína numa cápsula só.",
          "É uma por dia, depois da refeição, e segue a vida.",
          "E o kit com três tá saindo bem mais em conta do que comprar separado.",
          "Só que é oferta relâmpago: depois que você rolar esse vídeo, talvez não pegue ela de novo.",
          "Se o link ainda estiver aparecendo aqui embaixo, é porque ainda tem algumas unidades disponíveis."
        ]
      },
      {
        id: "fh-27",
        tela: "Só biotina ou fórmula completa? 🤔",
        texto: [
          "Só biotina ou uma fórmula com vários nutrientes, qual você escolheria?",
          "Porque o cabelo não precisa só de biotina, né?",
          "E é pra isso que existe o Fit Hair.",
          "É biotina, cisteína, cobre, zinco e ainda vem vitamina junto, numa cápsula só.",
          "Tomou uma cápsula no dia, já foi.",
          "E pegando o kit com três, sai bem mais em conta do que comprar separado.",
          "Mas já te aviso: é oferta relâmpago, então pode acabar a qualquer momento.",
          "Se o carrinho laranja ainda aparecer aqui embaixo, é porque ainda não esgotou."
        ]
      },
      {
        id: "fh-28",
        tela: "Você toma só biotina? 😳",
        texto: [
          "Você toma só biotina pro cabelo? Então olha isso aqui.",
          "Biotina é ótima, mas tem outros nutrientes que o cabelo também precisa.",
          "Foi por isso que eu trouxe o Fit Hair pra você ver.",
          "Tem biotina, zinco, selênio, colágeno, tudo na mesma fórmula.",
          "Basta uma cápsula por dia e já foi.",
          "E no kit com três, cada pote sai bem mais em conta do que comprando separado.",
          "O problema é que é oferta relâmpago, e eu não sei até quando fica.",
          "Então, se o link ainda tá aparecendo aqui embaixo, ainda dá tempo de pegar o seu."
        ]
      },
      {
        id: "fh-29",
        tela: "Uma cápsula pra cada coisa? 😵‍💫",
        texto: [
          "Se você toma uma cápsula pra cada coisa, vai gostar disso.",
          "É uma de biotina, uma de zinco, uma de colágeno. Ninguém aguenta lembrar de tudo.",
          "Aí que entra o Fit Hair.",
          "Vem biotina, colágeno, silício e zinco, tudo na mesma fórmula.",
          "Você toma uma cápsula por dia e acabou.",
          "Só não compra separado, porque o kit com três tá saindo bem mais em conta.",
          "Só tem um detalhe: isso é oferta relâmpago e pode sair do ar a qualquer momento.",
          "Enquanto o link aparecer aqui embaixo, é porque ainda tem unidade disponível."
        ]
      },
      {
        id: "fh-30",
        tela: "Esqueceu a vitamina de novo? 🙈",
        texto: [
          "Esqueceu de tomar a sua vitamina de novo, né?",
          "Quando a rotina é complicada, a gente larga mesmo. Por isso tem que ser simples.",
          "É aí que entra o Fit Hair, da Always Fit.",
          "Em vez de um pote pra cada coisa, já vem biotina, zinco, ferro e colágeno juntos.",
          "É só uma cápsula por dia, sem complicar.",
          "E olha o kit com três: tá bem mais em conta do que levar um por um.",
          "Só que é oferta relâmpago, e oferta relâmpago acaba do nada.",
          "Se você ainda tá vendo o carrinho laranja aqui embaixo, é porque ainda tem algumas unidades."
        ]
      },
      {
        id: "fh-31",
        tela: "E depois dos 40? 💁‍♀️",
        texto: [
          "Depois dos 40, você mudou o jeito de cuidar do cabelo?",
          "Porque muita mulher continua só no shampoo e esquece de cuidar por dentro.",
          "Por isso que eu quero te mostrar o Fit Hair.",
          "É biotina, zinco, cobre, vitamina C, tudo no mesmo pote.",
          "Não tem segredo: é uma cápsula por dia.",
          "E o kit com três tá saindo bem mais em conta do que comprar separado.",
          "O problema é que essa é uma oferta relâmpago, então pode acabar a qualquer momento.",
          "Vou deixar o link aqui embaixo. Se ele ainda aparecer pra você, é porque ainda tem."
        ]
      },
      {
        id: "fh-32",
        tela: "Quem se cuida já entendeu isso ✨",
        texto: [
          "A mulher que se cuida de verdade não cuida só por fora.",
          "Ela já entendeu que o cabelo também precisa de nutriente.",
          "Olha esse aqui: é o Fit Hair, da Always Fit.",
          "Aqui dentro tem biotina, zinco, selênio e vitamina E, tudo no mesmo pote.",
          "Uma cápsula por dia, e você nem precisa pensar mais nisso.",
          "E pegando o kit com três, sai bem mais em conta do que comprar separado.",
          "Só que é oferta relâmpago: depois que você rolar esse vídeo, talvez não pegue ela de novo.",
          "Se o link ainda estiver aparecendo aqui embaixo, é porque ainda tem algumas unidades disponíveis."
        ]
      },
      {
        id: "fh-33",
        tela: "Sem meia hora no banheiro ⏱️",
        texto: [
          "Cuidar do cabelo não precisa custar meia hora do seu dia.",
          "Dá pra cuidar por dentro também, e essa parte é a mais simples de todas.",
          "Então deixa eu te apresentar o Fit Hair.",
          "Tem biotina, zinco, ferro, cisteína, tudo numa cápsula só.",
          "É uma cápsula por dia, depois de comer, e pronto.",
          "E no kit com três, cada pote sai bem mais em conta do que comprando separado.",
          "Mas já te aviso: é oferta relâmpago, então pode acabar a qualquer momento.",
          "Se o carrinho laranja ainda aparecer aqui embaixo, é porque ainda não esgotou."
        ]
      },
      {
        id: "fh-34",
        tela: "Não começa no salão 💇‍♀️",
        texto: [
          "Cuidar do cabelo não começa no salão, sabia?",
          "O salão cuida do fio por fora. Por dentro, quem tem que cuidar é você.",
          "E é pra isso que existe o Fit Hair.",
          "Ele junta biotina, ferro, zinco e cisteína numa cápsula só.",
          "É uma cápsula depois do almoço e tá feito.",
          "Só não compra separado, porque o kit com três tá saindo bem mais em conta.",
          "O problema é que é oferta relâmpago, e eu não sei até quando fica.",
          "Então, se o link ainda tá aparecendo aqui embaixo, ainda dá tempo de pegar o seu."
        ]
      },
      {
        id: "fh-35",
        tela: "Salão todo mês, e no resto? 💇‍♀️",
        texto: [
          "Você vai no salão todo mês, mas e nos outros dias?",
          "Nos outros dias o seu cabelo também precisa de cuidado, principalmente por dentro.",
          "Foi por isso que eu trouxe o Fit Hair pra você ver.",
          "É biotina, cisteína, cobre, zinco e ainda vem vitamina junto, numa cápsula só.",
          "É uma por dia, depois da refeição, e segue a vida.",
          "E olha o kit com três: tá bem mais em conta do que levar um por um.",
          "Só tem um detalhe: isso é oferta relâmpago e pode sair do ar a qualquer momento.",
          "Se o carrinho laranja ainda tiver aí embaixo, ainda dá tempo. Se sumiu, acabou."
        ]
      },
      {
        id: "fh-36",
        tela: "Não é mais um creme 🙅‍♀️",
        texto: [
          "Seu cabelo não precisa de mais um creme.",
          "Creme ele já tem de sobra. O que quase sempre fica de fora é o cuidado por dentro.",
          "Aí que entra o Fit Hair.",
          "Tem biotina, zinco, selênio, colágeno, tudo na mesma fórmula.",
          "Tomou uma cápsula no dia, já foi.",
          "E o kit com três tá saindo bem mais em conta do que comprar separado.",
          "Só que é oferta relâmpago, e oferta relâmpago acaba do nada.",
          "Se você ainda tá vendo o carrinho laranja aqui embaixo, é porque ainda tem algumas unidades."
        ]
      },
      {
        id: "fh-37",
        tela: "Se o seu cabelo falasse... 🗣️",
        texto: [
          "Se o seu cabelo falasse, o que você acha que ele ia pedir?",
          "Aposto que não era mais uma máscara. Era lembrar dos nutrientes também.",
          "É aí que entra o Fit Hair, da Always Fit.",
          "Vem biotina, colágeno, silício e zinco, tudo na mesma fórmula.",
          "Basta uma cápsula por dia e já foi.",
          "E pegando o kit com três, sai bem mais em conta do que comprar separado.",
          "O problema é que essa é uma oferta relâmpago, então pode acabar a qualquer momento.",
          "Vou deixar o link aqui embaixo. Se ele ainda aparecer pra você, é porque ainda tem."
        ]
      },
      {
        id: "fh-38",
        tela: "Rotina corrida e cabelo lindo? 😅",
        texto: [
          "Você come correndo, dorme tarde e ainda quer o cabelo lindo?",
          "Calma, tá todo mundo nessa. Mas dá pra cuidar por dentro sem complicar.",
          "Por isso que eu quero te mostrar o Fit Hair.",
          "Em vez de um pote pra cada coisa, já vem biotina, zinco, ferro e colágeno juntos.",
          "Você toma uma cápsula por dia e acabou.",
          "E no kit com três, cada pote sai bem mais em conta do que comprando separado.",
          "Só que é oferta relâmpago: depois que você rolar esse vídeo, talvez não pegue ela de novo.",
          "Se o link ainda estiver aparecendo aqui embaixo, é porque ainda tem algumas unidades disponíveis."
        ]
      },
      {
        id: "fh-39",
        tela: "Se você ama seu cabelo, para aqui 💕",
        texto: [
          "Se você ama cuidar do cabelo, para tudo e olha isso.",
          "Você já faz a sua parte por fora. Agora falta cuidar por dentro.",
          "Olha esse aqui: é o Fit Hair, da Always Fit.",
          "É biotina, zinco, cobre, vitamina C, tudo no mesmo pote.",
          "É só uma cápsula por dia, sem complicar.",
          "Só não compra separado, porque o kit com três tá saindo bem mais em conta.",
          "Mas já te aviso: é oferta relâmpago, então pode acabar a qualquer momento.",
          "Se o carrinho laranja ainda aparecer aqui embaixo, é porque ainda não esgotou."
        ]
      },
      {
        id: "fh-40",
        tela: "Tudo isso numa cápsula? 😮",
        texto: [
          "Olha o tanto de coisa que cabe numa cápsula só.",
          "E é pra quem quer cuidar do cabelo, da pele e da unha por dentro.",
          "Então deixa eu te apresentar o Fit Hair.",
          "Aqui dentro tem biotina, zinco, selênio e vitamina E, tudo no mesmo pote.",
          "Não tem segredo: é uma cápsula por dia.",
          "E olha o kit com três: tá bem mais em conta do que levar um por um.",
          "O problema é que é oferta relâmpago, e eu não sei até quando fica.",
          "Então, se o link ainda tá aparecendo aqui embaixo, ainda dá tempo de pegar o seu."
        ]
      },
      {
        id: "fh-41",
        tela: "Cabelo, pele e unha 💅",
        texto: [
          "Cabelo, pele e unha: você compra um produto pra cada um?",
          "Aí junta um monte de pote no armário e no fim não usa nenhum direito.",
          "E é pra isso que existe o Fit Hair.",
          "Tem biotina, zinco, ferro, cisteína, tudo numa cápsula só.",
          "Uma cápsula por dia, e você nem precisa pensar mais nisso.",
          "E o kit com três tá saindo bem mais em conta do que comprar separado.",
          "Só tem um detalhe: isso é oferta relâmpago e pode sair do ar a qualquer momento.",
          "Se o carrinho laranja ainda tiver aí embaixo, ainda dá tempo. Se sumiu, acabou."
        ]
      },
      {
        id: "fh-42",
        tela: "Por que tanta gente compra de novo? 🔁",
        texto: [
          "Sabe aquele produto que muita gente compra e depois volta pra comprar de novo?",
          "É que cabelo pede constância, e o que é simples a gente consegue manter.",
          "Foi por isso que eu trouxe o Fit Hair pra você ver.",
          "Ele junta biotina, ferro, zinco e cisteína numa cápsula só.",
          "É uma cápsula por dia, depois de comer, e pronto.",
          "E pegando o kit com três, sai bem mais em conta do que comprar separado.",
          "Só que é oferta relâmpago, e oferta relâmpago acaba do nada.",
          "Enquanto o link aparecer aqui embaixo, é porque ainda tem unidade disponível."
        ]
      },
      {
        id: "fh-43",
        tela: "Cheio de avaliação positiva ⭐",
        texto: [
          "Esse pote aqui tá cheio de avaliação positiva, e eu fui entender por quê.",
          "O cabelo precisa de nutriente, e aqui já vem vários juntos.",
          "Aí que entra o Fit Hair.",
          "É biotina, cisteína, cobre, zinco e ainda vem vitamina junto, numa cápsula só.",
          "É uma cápsula depois do almoço e tá feito.",
          "E no kit com três, cada pote sai bem mais em conta do que comprando separado.",
          "O problema é que essa é uma oferta relâmpago, então pode acabar a qualquer momento.",
          "Vou deixar o link aqui embaixo. Se ele ainda aparecer pra você, é porque ainda tem."
        ]
      },
      {
        id: "fh-44",
        tela: "Ficou na dúvida? 🤔",
        texto: [
          "Você já viu esse pote aparecer por aqui e ficou na dúvida?",
          "Então deixa eu te explicar rapidinho, porque é bem simples.",
          "Esse é o Fit Hair, da Always Fit, pra cuidar do cabelo por dentro.",
          "Tem biotina, zinco, selênio, colágeno, tudo na mesma fórmula.",
          "É uma por dia, depois da refeição, e segue a vida.",
          "Só não compra separado, porque o kit com três tá saindo bem mais em conta.",
          "Só que é oferta relâmpago: depois que você rolar esse vídeo, talvez não pegue ela de novo.",
          "Se o link ainda estiver aparecendo aqui embaixo, é porque ainda tem algumas unidades disponíveis."
        ]
      },
      {
        id: "fh-45",
        tela: "Antes de comprar o Fit Hair ⚠️",
        texto: [
          "Tá pensando em comprar o Fit Hair? Assiste isso antes.",
          "Tem um detalhe que muita gente não repara, e eu já te conto.",
          "Primeiro, o que é: o Fit Hair é pra você cuidar do cabelo por dentro.",
          "Vem biotina, colágeno, silício e zinco, tudo na mesma fórmula.",
          "Tomou uma cápsula no dia, já foi.",
          "E olha o kit com três: tá bem mais em conta do que levar um por um.",
          "Mas já te aviso: é oferta relâmpago, então pode acabar a qualquer momento.",
          "Se o carrinho laranja ainda aparecer aqui embaixo, é porque ainda não esgotou."
        ]
      },
      {
        id: "fh-46",
        tela: "Não compra o Fit Hair... 🛑",
        texto: [
          "Não compra o Fit Hair separado.",
          "Calma que eu já te explico o porquê.",
          "O Fit Hair é pra quem quer cuidar do cabelo por dentro, e não só no shampoo.",
          "Em vez de um pote pra cada coisa, já vem biotina, zinco, ferro e colágeno juntos.",
          "Basta uma cápsula por dia e já foi.",
          "E o kit com três tá saindo bem mais em conta do que comprar separado, por isso que eu falei.",
          "O problema é que é oferta relâmpago, e eu não sei até quando fica.",
          "Então, se o link ainda tá aparecendo aqui embaixo, ainda dá tempo de pegar o seu."
        ]
      },
      {
        id: "fh-47",
        tela: "Duvido que você lembre 😏",
        texto: [
          "Eu duvido que você lembre de cuidar do cabelo por dentro.",
          "Por fora todo mundo lembra: é shampoo, é creme, é óleo. E os nutrientes?",
          "Então deixa eu te apresentar o Fit Hair.",
          "É biotina, zinco, cobre, vitamina C, tudo no mesmo pote.",
          "Você toma uma cápsula por dia e acabou.",
          "E pegando o kit com três, sai bem mais em conta do que comprar separado.",
          "Só tem um detalhe: isso é oferta relâmpago e pode sair do ar a qualquer momento.",
          "Se o carrinho laranja ainda tiver aí embaixo, ainda dá tempo. Se sumiu, acabou."
        ]
      },
      {
        id: "fh-48",
        tela: "Além de lavar, faz o quê? 🧐",
        texto: [
          "O que você faz pelo seu cabelo além de lavar e secar?",
          "Se você demorou pra responder, tá na hora de cuidar dele por dentro também.",
          "E é pra isso que existe o Fit Hair.",
          "Aqui dentro tem biotina, zinco, selênio e vitamina E, tudo no mesmo pote.",
          "É só uma cápsula por dia, sem complicar.",
          "E no kit com três, cada pote sai bem mais em conta do que comprando separado.",
          "Só que é oferta relâmpago, e oferta relâmpago acaba do nada.",
          "Enquanto o link aparecer aqui embaixo, é porque ainda tem unidade disponível."
        ]
      },
      {
        id: "fh-49",
        tela: "Cabe no seu cafezinho ☕",
        texto: [
          "Você toma café todo dia, certo? Então dá pra cuidar do cabelo todo dia também.",
          "Se cabe um cafezinho na rotina, cabe um cuidado por dentro.",
          "Foi por isso que eu trouxe o Fit Hair pra você ver.",
          "Tem biotina, zinco, ferro, cisteína, tudo numa cápsula só.",
          "Não tem segredo: é uma cápsula por dia.",
          "Só não compra separado, porque o kit com três tá saindo bem mais em conta.",
          "O problema é que essa é uma oferta relâmpago, então pode acabar a qualquer momento.",
          "Se você ainda tá vendo o carrinho laranja aqui embaixo, é porque ainda tem algumas unidades."
        ]
      },
      {
        id: "fh-50",
        tela: "O que será que ela faz? 👀",
        texto: [
          "Sabe aquela pessoa que todo mundo elogia o cabelo, e você fica pensando no que ela faz?",
          "Quem cuida bem do cabelo não cuida só por fora. Lembra dos nutrientes também.",
          "Aí que entra o Fit Hair.",
          "Ele junta biotina, ferro, zinco e cisteína numa cápsula só.",
          "Uma cápsula por dia, e você nem precisa pensar mais nisso.",
          "E olha o kit com três: tá bem mais em conta do que levar um por um.",
          "Só que é oferta relâmpago: depois que você rolar esse vídeo, talvez não pegue ela de novo.",
          "Se o link ainda estiver aparecendo aqui embaixo, é porque ainda tem algumas unidades disponíveis."
        ]
      }
    ]
  },
  { id: "fit-hair-complexo-b", nome: "Fit Hair + Complexo B", detalhe: "Kit com os dois", copies: [] },
  { id: "nad", nome: "NAD", detalhe: "Sérum facial Zencial", copies: [] }
];
