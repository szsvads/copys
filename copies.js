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
        cena: "Enfileira shampoo, máscara e creme na pia, um por um, batendo cada frasco na bancada.",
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
        tela: "Já fez essa conta? 👀",
        cena: "Vai jogando frascos de creme, óleo e ampola numa sacola de mercado até encher.",
        texto: [
          "Faz as contas: quanto você já gastou com creme, óleo e ampola pro cabelo?",
          "E tudo isso fica do lado de fora. Por dentro, ele também precisa de nutriente.",
          "É aí que entra o Fit Hair, da Always Fit.",
          "Ele junta biotina, ferro, zinco e cisteína numa cápsula só.",
          "Você toma uma cápsula por dia e acabou.",
          "E pegando o kit com três, sai bem mais em conta do que comprar separado.",
          "Só que é oferta relâmpago: se você passar esse vídeo, pode ser que não pegue ela de novo.",
          "Se o carrinho laranja ainda aparecer aqui embaixo, é porque ainda não esgotou."
        ]
      },
      {
        id: "fh-03",
        tela: "Conta os produtos do seu banheiro 😅",
        cena: "Abre o armário do banheiro de uma vez e a câmera passeia pelos produtos amontoados.",
        texto: [
          "Abre o armário do banheiro e conta quantos produtos de cabelo tem lá.",
          "Aposto que uns cinco. E nenhum deles cuida do cabelo por dentro, né?",
          "Por isso que eu quero te mostrar o Fit Hair.",
          "É biotina, cisteína, cobre, zinco e ainda vem vitamina junto, numa cápsula só.",
          "É só uma cápsula por dia, sem complicar.",
          "E no kit com três, cada pote sai bem mais em conta do que se você comprar separado.",
          "Mas já te aviso: é oferta relâmpago, então pode acabar a qualquer momento.",
          "Se o link ainda tá aparecendo aqui embaixo, ainda dá tempo de pegar o seu."
        ]
      },
      {
        id: "fh-04",
        tela: "Só cuida do cabelo no banho? 🚿",
        cena: "Mão abre o chuveiro, a água cai, e você fecha o registro de repente na hora do \"presta atenção\".",
        texto: [
          "Se você só cuida do cabelo na hora do banho, presta atenção nisso.",
          "O banho cuida do fio por fora, só que o cabelo também precisa de nutriente.",
          "Olha esse aqui: é o Fit Hair, da Always Fit.",
          "Tem biotina, zinco, selênio, colágeno, tudo na mesma fórmula.",
          "Não tem segredo: é uma cápsula por dia.",
          "E não compra separado, viu? O kit com três tá saindo bem mais em conta.",
          "O problema é que é oferta relâmpago, e eu não sei até quando fica.",
          "Dá uma olhada aqui embaixo: se o link ainda tá aí, é porque ainda tem unidade."
        ]
      },
      {
        id: "fh-05",
        tela: "Para de comprar máscara toda semana ✋",
        cena: "Mão pega uma máscara nova na prateleira, para no meio do caminho e devolve. Dá pra usar o armário de casa.",
        texto: [
          "Para de comprar máscara de cabelo nova toda semana.",
          "Antes de testar mais uma, vê se você não tá esquecendo do básico, que são os nutrientes.",
          "Então deixa eu te apresentar o Fit Hair.",
          "Vem biotina, colágeno, silício e zinco, tudo na mesma fórmula.",
          "Uma cápsula por dia, e você nem precisa pensar mais nisso.",
          "E olha o kit com três: tá bem mais em conta do que levar um por um.",
          "Só tem um detalhe: isso é oferta relâmpago e pode sair do ar a qualquer momento.",
          "Se o link ainda aparece aqui embaixo, é porque ainda tem unidade disponível."
        ]
      },
      {
        id: "fh-06",
        tela: "O que o shampoo não faz 🤫",
        cena: "Espuma de shampoo na palma da mão. Você olha pra ela e sopra na direção da câmera.",
        texto: [
          "Seu shampoo pode ser ótimo, mas tem uma coisa que ele não faz.",
          "Ele não cuida da parte de dentro, e o cabelo também precisa de nutriente.",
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
        cena: "Pega a escova com cabelo, olha pros lados e esconde ela dentro da gaveta.",
        texto: [
          "Sabe aquele monte de cabelo que fica na escova e você finge que não viu?",
          "Pois é, quem nunca? Só que o cabelo não se cuida só por fora, tem a parte de dentro também.",
          "Foi por isso que eu trouxe o Fit Hair pra você ver.",
          "É biotina, zinco, cobre, vitamina C, tudo no mesmo pote.",
          "É uma cápsula por dia, depois do almoço, e tá feito.",
          "E pegando o kit com três, sai bem mais em conta do que comprar separado.",
          "O problema é que essa é uma oferta relâmpago, então pode acabar a qualquer momento.",
          "O link tá aqui embaixo. Se ele ainda aparece pra você, é porque ainda tem unidade."
        ]
      },
      {
        id: "fh-08",
        tela: "Quanto fio ficou no ralo? 😳",
        cena: "De toalha na cabeça, olha pro chão do box e faz cara de susto. Não precisa mostrar o ralo de perto.",
        texto: [
          "Lavou o cabelo e foi olhar quanto fio ficou no ralo?",
          "Todo mundo já fez isso. E quase ninguém lembra que o cabelo também precisa de nutriente.",
          "Aí que entra o Fit Hair.",
          "Aqui dentro tem biotina, zinco, selênio e vitamina E, tudo no mesmo pote.",
          "É uma cápsula por dia, depois da refeição, e segue a vida.",
          "E no kit com três, cada pote sai bem mais em conta do que se você comprar separado.",
          "Só que é oferta relâmpago: se você passar esse vídeo, pode ser que não pegue ela de novo.",
          "Olha aqui embaixo: se o carrinho laranja ainda tá aí, é porque não esgotou."
        ]
      },
      {
        id: "fh-09",
        tela: "E o cabelo que lute 😂",
        cena: "Secador, chapinha e escova na mesma mão, e você encarando a câmera com cara de culpa.",
        texto: [
          "Você faz luzes, faz progressiva, faz escova, e o cabelo que lute, né?",
          "Se você exige tanto dele, o mínimo é lembrar que ele também precisa de nutriente.",
          "É aí que entra o Fit Hair, da Always Fit.",
          "Tem biotina, zinco, ferro, cisteína, tudo numa cápsula só.",
          "É tomar uma cápsula por dia e já foi.",
          "E não compra separado, viu? O kit com três tá saindo bem mais em conta.",
          "Mas já te aviso: é oferta relâmpago, então pode acabar a qualquer momento.",
          "Se o link ainda tá aparecendo aqui embaixo, ainda dá tempo de pegar o seu."
        ]
      },
      {
        id: "fh-10",
        tela: "Coitado do cabelo 🔥",
        cena: "Bate na mesa um por um: secador, chapinha e babyliss, no ritmo da fala.",
        texto: [
          "Secador na segunda, chapinha na quarta, babyliss no sábado. Coitado do cabelo.",
          "A gente capricha no protetor térmico e esquece dos nutrientes.",
          "Por isso que eu quero te mostrar o Fit Hair.",
          "Ele junta biotina, ferro, zinco e cisteína numa cápsula só.",
          "Basta uma cápsula por dia e já foi.",
          "E olha o kit com três: tá bem mais em conta do que levar um por um.",
          "O problema é que é oferta relâmpago, e eu não sei até quando fica.",
          "Se o carrinho laranja ainda tiver aí embaixo, ainda dá tempo. Se sumiu, pode ter acabado."
        ]
      },
      {
        id: "fh-11",
        tela: "Vive de cabelo preso? 😩",
        cena: "Câmera atrás de você: prende o cabelo num coque em 2 segundos e sai andando sem olhar no espelho.",
        texto: [
          "Se você acorda, prende o cabelo e nem olha pra ele, esse vídeo é pra você.",
          "Às vezes a gente só lembra de passar produto e esquece de cuidar por dentro.",
          "Olha esse aqui: é o Fit Hair, da Always Fit.",
          "É biotina, cisteína, cobre, zinco e ainda vem vitamina junto, numa cápsula só.",
          "Você toma uma cápsula por dia e acabou.",
          "E o kit com três tá saindo bem mais em conta do que comprar separado.",
          "Só tem um detalhe: isso é oferta relâmpago e pode sair do ar a qualquer momento.",
          "Se o link ainda aparece aqui embaixo, é porque ainda tem unidade disponível."
        ]
      },
      {
        id: "fh-12",
        tela: "Há quanto tempo você não solta o cabelo? 💭",
        cena: "Close no elástico no pulso. Você puxa ele e solta, fazendo o estalo.",
        texto: [
          "Tem gente que já nem lembra a última vez que usou o cabelo solto.",
          "A gente prende, deixa pra lá, e esquece que o cabelo também precisa de nutriente.",
          "Então deixa eu te apresentar o Fit Hair.",
          "Tem biotina, zinco, selênio, colágeno, tudo na mesma fórmula.",
          "É só uma cápsula por dia, sem complicar.",
          "E pegando o kit com três, sai bem mais em conta do que comprar separado.",
          "Só que é oferta relâmpago, e oferta relâmpago acaba do nada.",
          "Vê se o link ainda aparece aqui embaixo. Se aparecer, ainda dá pra pegar o seu."
        ]
      },
      {
        id: "fh-13",
        tela: "Não compra outro shampoo ainda 🛑",
        cena: "Mão vai pegar um shampoo, e a outra mão entra na frente e segura.",
        texto: [
          "Não compra mais nenhum shampoo antes de ver isso.",
          "Shampoo limpa, e limpa bem. Mas o seu cabelo também precisa de nutriente por dentro.",
          "E é pra isso que existe o Fit Hair.",
          "Vem biotina, colágeno, silício e zinco, tudo na mesma fórmula.",
          "Não tem segredo: é uma cápsula por dia.",
          "E no kit com três, cada pote sai bem mais em conta do que se você comprar separado.",
          "O problema é que essa é uma oferta relâmpago, então pode acabar a qualquer momento.",
          "O link tá aqui embaixo. Se ele ainda aparece pra você, é porque ainda tem unidade."
        ]
      },
      {
        id: "fh-14",
        tela: "Unha e escova têm dia marcado 💅",
        cena: "Mostra a unha feita pra câmera, depois mexe no cabelo, e no fim abre as mãos como quem diz \"e aí?\".",
        texto: [
          "Você tem dia certo pra fazer a unha e a escova. E pra cuidar por dentro, tem?",
          "Porque cabelo e unha também precisam de nutriente, e essa parte a gente vive deixando pra depois.",
          "Foi por isso que eu trouxe o Fit Hair pra você ver.",
          "Em vez de um pote pra cada coisa, já vem biotina, zinco, ferro e colágeno juntos.",
          "Uma cápsula por dia, e você nem precisa pensar mais nisso.",
          "E não compra separado, viu? O kit com três tá saindo bem mais em conta.",
          "Só que é oferta relâmpago: se você passar esse vídeo, pode ser que não pegue ela de novo.",
          "Se o link ainda estiver aparecendo aqui embaixo, é porque ainda tem algumas unidades disponíveis."
        ]
      },
      {
        id: "fh-15",
        tela: "Base na unha, máscara no cabelo... 💅",
        cena: "Passa a base na unha e corta rápido pra mão enfiando no pote de máscara.",
        texto: [
          "Base na unha, máscara no cabelo, e por dentro, nada.",
          "Só que os dois também precisam de nutriente, e quase ninguém lembra disso.",
          "Aí que entra o Fit Hair.",
          "É biotina, zinco, cobre, vitamina C, tudo no mesmo pote.",
          "É uma cápsula por dia, depois de comer, e pronto.",
          "E olha o kit com três: tá bem mais em conta do que levar um por um.",
          "Mas já te aviso: é oferta relâmpago, então pode acabar a qualquer momento.",
          "Se o link ainda tá aparecendo aqui embaixo, ainda dá tempo de pegar o seu."
        ]
      },
      {
        id: "fh-16",
        tela: "Lava, hidrata e esquece 🤦‍♀️",
        cena: "Três cortes bem rápidos: espuma, creme na mão, toalha na cabeça. Aí você para e olha pra câmera.",
        texto: [
          "Todo mundo faz a mesma coisa com o cabelo: lava, hidrata e esquece do resto.",
          "E o resto é o cuidado por dentro, porque o cabelo também precisa de nutriente.",
          "É aí que entra o Fit Hair, da Always Fit.",
          "Aqui dentro tem biotina, zinco, selênio e vitamina E, tudo no mesmo pote.",
          "É uma cápsula por dia, depois do almoço, e tá feito.",
          "E o kit com três tá saindo bem mais em conta do que comprar separado.",
          "O problema é que é oferta relâmpago, e eu não sei até quando fica.",
          "Dá uma olhada aqui embaixo: se o link ainda tá aí, é porque ainda tem unidade."
        ]
      },
      {
        id: "fh-17",
        tela: "Quase ninguém fala disso 🤔",
        cena: "Chega bem perto da câmera, olha pros lados e fala baixinho, como quem conta um segredo.",
        texto: [
          "Repara: quase ninguém fala de cuidar do cabelo por dentro.",
          "Só se fala em creme, em óleo, em finalizador. E os nutrientes, cadê?",
          "Por isso que eu quero te mostrar o Fit Hair.",
          "Tem biotina, zinco, ferro, cisteína, tudo numa cápsula só.",
          "É uma cápsula por dia, depois da refeição, e segue a vida.",
          "E pegando o kit com três, sai bem mais em conta do que comprar separado.",
          "Só tem um detalhe: isso é oferta relâmpago e pode sair do ar a qualquer momento.",
          "Se o link ainda aparece aqui embaixo, é porque ainda tem unidade disponível."
        ]
      },
      {
        id: "fh-18",
        tela: "Vou adivinhar sua rotina 🔮",
        cena: "Mão na testa, olho fechado, como quem lê a mente. Vai tirando shampoo, máscara e óleo de trás das costas.",
        texto: [
          "Vou adivinhar o que tem na sua rotina de cabelo: shampoo, máscara e óleo.",
          "Acertei? Só que nessa lista ficaram faltando os nutrientes.",
          "Olha esse aqui: é o Fit Hair, da Always Fit.",
          "Ele junta biotina, ferro, zinco e cisteína numa cápsula só.",
          "É tomar uma cápsula por dia e já foi.",
          "E no kit com três, cada pote sai bem mais em conta do que se você comprar separado.",
          "Só que é oferta relâmpago, e oferta relâmpago acaba do nada.",
          "Se você ainda tá vendo o carrinho laranja aqui embaixo, é porque ainda tem algumas unidades."
        ]
      },
      {
        id: "fh-19",
        tela: "A tarde inteira no cabelo? 😮‍💨",
        cena: "Jogada no sofá, de touca ou toalha na cabeça, olhando pro relógio na parede.",
        texto: [
          "Você também perde a tarde inteira de domingo cuidando do cabelo?",
          "Calma, que a parte de dentro não precisa de dez passos nem de tarde livre.",
          "Então deixa eu te apresentar o Fit Hair.",
          "É biotina, cisteína, cobre, zinco e ainda vem vitamina junto, numa cápsula só.",
          "Basta uma cápsula por dia e já foi.",
          "E não compra separado, viu? O kit com três tá saindo bem mais em conta.",
          "O problema é que essa é uma oferta relâmpago, então pode acabar a qualquer momento.",
          "O link tá aqui embaixo. Se ele ainda aparece pra você, é porque ainda tem unidade."
        ]
      },
      {
        id: "fh-20",
        tela: "Cronograma capilar? Quem aguenta? 😅",
        cena: "Abre uma agenda cheia de anotação, olha pra câmera e fecha a agenda.",
        texto: [
          "Eu admiro quem consegue fazer cronograma capilar toda semana.",
          "Porque a vida é corrida, né? Então o cuidado por dentro tem que ser simples.",
          "E é pra isso que existe o Fit Hair.",
          "Tem biotina, zinco, selênio, colágeno, tudo na mesma fórmula.",
          "Você toma uma cápsula por dia e acabou.",
          "E olha o kit com três: tá bem mais em conta do que levar um por um.",
          "Só que é oferta relâmpago: se você passar esse vídeo, pode ser que não pegue ela de novo.",
          "Olha aqui embaixo: se o carrinho laranja ainda tá aí, é porque não esgotou."
        ]
      },
      {
        id: "fh-21",
        tela: "Pra quem tem preguiça 🙋‍♀️",
        cena: "Deitada na cama ou no sofá, estica o braço pra pegar um creme longe e desiste no meio.",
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
        tela: "E o cabelo, ganha o quê? 🧴",
        cena: "Passa creme no rosto com capricho, para e olha pro próprio cabelo no espelho.",
        texto: [
          "O seu rosto ganha skincare toda noite. E o cabelo, ganha o quê?",
          "Pois é, a gente capricha no rosto e esquece que o cabelo também precisa de nutriente.",
          "Aí que entra o Fit Hair.",
          "Em vez de um pote pra cada coisa, já vem biotina, zinco, ferro e colágeno juntos.",
          "Não tem segredo: é uma cápsula por dia.",
          "E pegando o kit com três, sai bem mais em conta do que comprar separado.",
          "O problema é que é oferta relâmpago, e eu não sei até quando fica.",
          "Se o carrinho laranja ainda tiver aí embaixo, ainda dá tempo. Se sumiu, pode ter acabado."
        ]
      },
      {
        id: "fh-23",
        tela: "Comprou só pelo cheirinho? 😂",
        cena: "Abre um pote de creme, cheira de olho fechado e sorri. Aí percebe a câmera e disfarça.",
        texto: [
          "Confessa: você também compra creme de cabelo só pelo cheirinho?",
          "Tá tudo bem, eu entendo. Só não esquece que o cabelo também precisa de nutriente.",
          "É aí que entra o Fit Hair, da Always Fit.",
          "É biotina, zinco, cobre, vitamina C, tudo no mesmo pote.",
          "Uma cápsula por dia, e você nem precisa pensar mais nisso.",
          "E no kit com três, cada pote sai bem mais em conta do que se você comprar separado.",
          "Só tem um detalhe: isso é oferta relâmpago e pode sair do ar a qualquer momento.",
          "Se o link ainda aparece aqui embaixo, é porque ainda tem unidade disponível."
        ]
      },
      {
        id: "fh-24",
        tela: "Manda pra aquela amiga 📲",
        cena: "Celular na mão, rolando a tela, e você vira ele pra câmera como quem vai mandar o vídeo.",
        texto: [
          "Manda esse vídeo pra aquela amiga que compra tudo que é creme de cabelo.",
          "Ela já testou de tudo, mas aposto que nunca pensou nos nutrientes.",
          "Por isso que eu quero te mostrar o Fit Hair.",
          "Aqui dentro tem biotina, zinco, selênio e vitamina E, tudo no mesmo pote.",
          "É uma cápsula por dia, depois de comer, e pronto.",
          "E não compra separado, viu? O kit com três tá saindo bem mais em conta.",
          "Só que é oferta relâmpago, e oferta relâmpago acaba do nada.",
          "Vê se o link ainda aparece aqui embaixo. Se aparecer, ainda dá pra pegar o seu."
        ]
      },
      {
        id: "fh-25",
        tela: "Você lê o rótulo? 🔍",
        cena: "Pega um pote sem mostrar a marca, vira o rótulo e aperta o olho pra ler a letrinha.",
        texto: [
          "Você já parou pra ler o que tem na sua vitamina de cabelo?",
          "Muita gente compra só pela embalagem, e o que importa são os nutrientes lá dentro.",
          "Olha esse aqui: é o Fit Hair, da Always Fit.",
          "Tem biotina, zinco, ferro, cisteína, tudo numa cápsula só.",
          "É uma cápsula por dia, depois do almoço, e tá feito.",
          "E olha o kit com três: tá bem mais em conta do que levar um por um.",
          "O problema é que essa é uma oferta relâmpago, então pode acabar a qualquer momento.",
          "O link tá aqui embaixo. Se ele ainda aparece pra você, é porque ainda tem unidade."
        ]
      },
      {
        id: "fh-26",
        tela: "Não compra a primeira vitamina 👀",
        cena: "Mão passando por vários potes sem marca aparecendo, para em um e balança o dedo dizendo não.",
        texto: [
          "Vitamina de cabelo: não compra a primeira que aparecer.",
          "Vê se ela junta vários nutrientes ou se você vai ter que comprar um monte de pote.",
          "Então deixa eu te apresentar o Fit Hair.",
          "Ele junta biotina, ferro, zinco e cisteína numa cápsula só.",
          "É uma cápsula por dia, depois da refeição, e segue a vida.",
          "E o kit com três tá saindo bem mais em conta do que comprar separado.",
          "Só que é oferta relâmpago: se você passar esse vídeo, pode ser que não pegue ela de novo.",
          "Se o link ainda estiver aparecendo aqui embaixo, é porque ainda tem algumas unidades disponíveis."
        ]
      },
      {
        id: "fh-27",
        tela: "Zinco e cobre pro cabelo? 🤔",
        cena: "Escreve \"zinco\" e \"cobre\" num papel, cola na testa e olha pra câmera sem entender.",
        texto: [
          "Você sabia que vitamina de cabelo pode ter até zinco e cobre?",
          "Quando o assunto é cabelo, todo mundo fala de biotina e esquece dos outros nutrientes.",
          "Por isso que eu quero te mostrar o Fit Hair.",
          "É biotina, cisteína, cobre, zinco e ainda vem vitamina junto, numa cápsula só.",
          "É tomar uma cápsula por dia e já foi.",
          "E pegando o kit com três, sai bem mais em conta do que comprar separado.",
          "Mas já te aviso: é oferta relâmpago, então pode acabar a qualquer momento.",
          "Se o carrinho laranja ainda aparecer aqui embaixo, é porque ainda não esgotou."
        ]
      },
      {
        id: "fh-28",
        tela: "Você toma só biotina? 😳",
        cena: "Mostra um pote só na palma da mão e levanta o dedo indicador: um. Depois faz cara de \"só isso?\".",
        texto: [
          "Você toma só biotina pro cabelo? Então olha isso aqui.",
          "Biotina é ótima, mas tem outros nutrientes que o cabelo também precisa.",
          "Foi por isso que eu trouxe o Fit Hair pra você ver.",
          "Tem biotina, zinco, selênio, colágeno, tudo na mesma fórmula.",
          "Basta uma cápsula por dia e já foi.",
          "E no kit com três, cada pote sai bem mais em conta do que se você comprar separado.",
          "O problema é que é oferta relâmpago, e eu não sei até quando fica.",
          "Dá uma olhada aqui embaixo: se o link ainda tá aí, é porque ainda tem unidade."
        ]
      },
      {
        id: "fh-29",
        tela: "Coleção de potes? 😵‍💫",
        cena: "Tenta segurar um monte de potes nos braços até um quase cair.",
        texto: [
          "Se cuidar do cabelo por dentro virou uma coleção de potes, olha isso.",
          "É um de biotina, um de zinco, um de colágeno. Ninguém aguenta lembrar de tudo.",
          "Aí que entra o Fit Hair.",
          "Vem biotina, colágeno, silício e zinco, tudo na mesma fórmula.",
          "Você toma uma cápsula por dia e acabou.",
          "E não compra separado, viu? O kit com três tá saindo bem mais em conta.",
          "Só tem um detalhe: isso é oferta relâmpago e pode sair do ar a qualquer momento.",
          "Se o link ainda aparece aqui embaixo, é porque ainda tem unidade disponível."
        ]
      },
      {
        id: "fh-30",
        tela: "Esqueceu a vitamina de novo? 🙈",
        cena: "Abre a gaveta, acha o pote de vitamina no fundo e bate a mão na testa.",
        texto: [
          "Eu sei que você esqueceu de tomar a vitamina do cabelo de novo.",
          "Acontece. Com muito pote e muito horário pra lembrar, a gente acaba largando o cuidado por dentro.",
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
        cena: "Na frente do espelho, passa a mão no cabelo com calma e depois olha pra câmera.",
        texto: [
          "Depois dos 40, você mudou o jeito de cuidar do cabelo?",
          "Porque é fácil ficar só no shampoo de sempre e esquecer que o cabelo também precisa de nutriente.",
          "Por isso que eu quero te mostrar o Fit Hair.",
          "É biotina, zinco, cobre, vitamina C, tudo no mesmo pote.",
          "Não tem segredo: é uma cápsula por dia.",
          "E o kit com três tá saindo bem mais em conta do que comprar separado.",
          "O problema é que essa é uma oferta relâmpago, então pode acabar a qualquer momento.",
          "O link tá aqui embaixo. Se ele ainda aparece pra você, é porque ainda tem unidade."
        ]
      },
      {
        id: "fh-32",
        tela: "A parte que ninguém vê 👀",
        cena: "Arruma o cabelo no espelho, vira e aponta pra dentro, com a mão no peito.",
        texto: [
          "Tem mulher que capricha no cabelo e esquece justamente a parte que ninguém vê.",
          "É a parte de dentro, porque cabelo também precisa de nutriente.",
          "Olha esse aqui: é o Fit Hair, da Always Fit.",
          "Aqui dentro tem biotina, zinco, selênio e vitamina E, tudo no mesmo pote.",
          "Uma cápsula por dia, e você nem precisa pensar mais nisso.",
          "E pegando o kit com três, sai bem mais em conta do que comprar separado.",
          "Só que é oferta relâmpago: se você passar esse vídeo, pode ser que não pegue ela de novo.",
          "Olha aqui embaixo: se o carrinho laranja ainda tá aí, é porque não esgotou."
        ]
      },
      {
        id: "fh-33",
        tela: "Hoje não vou lavar o cabelo ⏱️",
        cena: "Mão no registro do chuveiro. Você pensa, desiste e põe uma touca ou um boné.",
        texto: [
          "Tem dia que a gente olha pro chuveiro e desiste de lavar o cabelo.",
          "Dá trabalho mesmo. Mas tem uma parte do cuidado que é rapidinha: a de dentro.",
          "Então deixa eu te apresentar o Fit Hair.",
          "Tem biotina, zinco, ferro, cisteína, tudo numa cápsula só.",
          "É uma cápsula por dia, depois de comer, e pronto.",
          "E no kit com três, cada pote sai bem mais em conta do que se você comprar separado.",
          "Mas já te aviso: é oferta relâmpago, então pode acabar a qualquer momento.",
          "Se o carrinho laranja ainda aparecer aqui embaixo, é porque ainda não esgotou."
        ]
      },
      {
        id: "fh-34",
        tela: "Chegou a festa, lembrou do cabelo 🎉",
        cena: "Celular apita com um convite. Você arregala o olho e corre pro espelho.",
        texto: [
          "Chegou convite de festa, aí todo mundo lembra que tem cabelo.",
          "Mas o cabelo não precisa de nutriente só na véspera, né?",
          "E é pra isso que existe o Fit Hair.",
          "Ele junta biotina, ferro, zinco e cisteína numa cápsula só.",
          "É uma cápsula por dia, depois do almoço, e tá feito.",
          "E não compra separado, viu? O kit com três tá saindo bem mais em conta.",
          "O problema é que é oferta relâmpago, e eu não sei até quando fica.",
          "Se o link ainda tá aparecendo aqui embaixo, ainda dá tempo de pegar o seu."
        ]
      },
      {
        id: "fh-35",
        tela: "Salão todo mês, e no resto? 💇‍♀️",
        cena: "Entra pela porta mexendo no cabelo como num comercial. Corta: você de coque bagunçado no sofá.",
        texto: [
          "Você sai do salão toda feliz, e no resto do mês o cabelo que se vire.",
          "Só que nos outros dias ele também precisa de cuidado, inclusive por dentro.",
          "Foi por isso que eu trouxe o Fit Hair pra você ver.",
          "É biotina, cisteína, cobre, zinco e ainda vem vitamina junto, numa cápsula só.",
          "É uma cápsula por dia, depois da refeição, e segue a vida.",
          "E olha o kit com três: tá bem mais em conta do que levar um por um.",
          "Só tem um detalhe: isso é oferta relâmpago e pode sair do ar a qualquer momento.",
          "Se o carrinho laranja ainda tiver aí embaixo, ainda dá tempo. Se sumiu, pode ter acabado."
        ]
      },
      {
        id: "fh-36",
        tela: "Mais um creme? Calma 🙅‍♀️",
        cena: "Vai abrir um creme novo, para e fecha a tampa bem devagar olhando pra câmera.",
        texto: [
          "Seu cabelo não precisa de mais um creme.",
          "Creme ele já tem de sobra. O que quase sempre fica de fora é o cuidado por dentro.",
          "Aí que entra o Fit Hair.",
          "Tem biotina, zinco, selênio, colágeno, tudo na mesma fórmula.",
          "É tomar uma cápsula por dia e já foi.",
          "E o kit com três tá saindo bem mais em conta do que comprar separado.",
          "Só que é oferta relâmpago, e oferta relâmpago acaba do nada.",
          "Vê se o link ainda aparece aqui embaixo. Se aparecer, ainda dá pra pegar o seu."
        ]
      },
      {
        id: "fh-37",
        tela: "Se o seu cabelo falasse... 🗣️",
        cena: "Segura uma mecha perto do ouvido, como se fosse telefone, e balança a cabeça concordando.",
        texto: [
          "Se o seu cabelo falasse, o que você acha que ele ia pedir?",
          "Aposto que não ia pedir mais uma máscara. Ia pedir pra você lembrar dos nutrientes.",
          "É aí que entra o Fit Hair, da Always Fit.",
          "Vem biotina, colágeno, silício e zinco, tudo na mesma fórmula.",
          "Basta uma cápsula por dia e já foi.",
          "E pegando o kit com três, sai bem mais em conta do que comprar separado.",
          "O problema é que essa é uma oferta relâmpago, então pode acabar a qualquer momento.",
          "O link tá aqui embaixo. Se ele ainda aparece pra você, é porque ainda tem unidade."
        ]
      },
      {
        id: "fh-38",
        tela: "O cabelo fica pra quando der? 😅",
        cena: "Comendo em pé, com a chave na boca e um pé do sapato na mão, prendendo o cabelo de qualquer jeito.",
        texto: [
          "Você come correndo, dorme tarde, e o cabelo fica pra quando der?",
          "Calma, tá todo mundo nessa. Mas dá pra cuidar por dentro sem complicar.",
          "Por isso que eu quero te mostrar o Fit Hair.",
          "Em vez de um pote pra cada coisa, já vem biotina, zinco, ferro e colágeno juntos.",
          "Você toma uma cápsula por dia e acabou.",
          "E no kit com três, cada pote sai bem mais em conta do que se você comprar separado.",
          "Só que é oferta relâmpago: se você passar esse vídeo, pode ser que não pegue ela de novo.",
          "Se o link ainda estiver aparecendo aqui embaixo, é porque ainda tem algumas unidades disponíveis."
        ]
      },
      {
        id: "fh-39",
        tela: "Qual creme você não empresta? 💕",
        cena: "Alguém estende a mão pra pegar o seu creme, e você abraça o pote. Dá pra fazer com a sua própria mão.",
        texto: [
          "Qual produto de cabelo você não empresta pra ninguém?",
          "Todo mundo tem um. Mas aposto que você pensou em creme, e não em nutriente.",
          "Olha esse aqui: é o Fit Hair, da Always Fit.",
          "É biotina, zinco, cobre, vitamina C, tudo no mesmo pote.",
          "É só uma cápsula por dia, sem complicar.",
          "E não compra separado, viu? O kit com três tá saindo bem mais em conta.",
          "Mas já te aviso: é oferta relâmpago, então pode acabar a qualquer momento.",
          "Se o carrinho laranja ainda aparecer aqui embaixo, é porque ainda não esgotou."
        ]
      },
      {
        id: "fh-40",
        tela: "Tudo isso numa cápsula? 😮",
        cena: "Uma cápsula só na palma da mão, chegando devagar bem perto da câmera.",
        texto: [
          "Olha o tanto de coisa que cabe numa cápsula só.",
          "Tudo isso pra quem quer cuidar do cabelo, da pele e da unha por dentro.",
          "Então deixa eu te apresentar o Fit Hair.",
          "Tem biotina, zinco, selênio, ferro, cobre, colágeno e ainda vitamina C e vitamina E.",
          "Não tem segredo: é uma cápsula por dia.",
          "E olha o kit com três: tá bem mais em conta do que levar um por um.",
          "O problema é que é oferta relâmpago, e eu não sei até quando fica.",
          "Dá uma olhada aqui embaixo: se o link ainda tá aí, é porque ainda tem unidade."
        ]
      },
      {
        id: "fh-41",
        tela: "O armário já não fecha mais 💅",
        cena: "Tenta fechar a porta do armário cheio de potes, e ela não fecha.",
        texto: [
          "Um pote pro cabelo, um pra pele, um pra unha, e o armário já não fecha mais.",
          "Só que cabelo, pele e unha têm uma coisa em comum: precisam de nutriente.",
          "E é pra isso que existe o Fit Hair.",
          "Tem biotina, zinco, ferro, cisteína, tudo numa cápsula só.",
          "Uma cápsula por dia, e você nem precisa pensar mais nisso.",
          "E o kit com três tá saindo bem mais em conta do que comprar separado.",
          "Só tem um detalhe: isso é oferta relâmpago e pode sair do ar a qualquer momento.",
          "Se o carrinho laranja ainda tiver aí embaixo, ainda dá tempo. Se sumiu, pode ter acabado."
        ]
      },
      {
        id: "fh-42",
        tela: "Tem gente que compra de novo 🔁",
        cena: "Vira o pote vazio de cabeça pra baixo, balança e coloca um cheio do lado.",
        texto: [
          "Tem gente que termina esse pote e volta pra comprar de novo.",
          "E ele é pra cuidar do cabelo por dentro, aquela parte que a gente costuma esquecer.",
          "Foi por isso que eu trouxe o Fit Hair pra você ver.",
          "Ele junta biotina, ferro, zinco e cisteína numa cápsula só.",
          "É uma cápsula por dia, depois de comer, e pronto.",
          "E pegando o kit com três, sai bem mais em conta do que comprar separado.",
          "Só que é oferta relâmpago, e oferta relâmpago acaba do nada.",
          "Se o link ainda aparece aqui embaixo, é porque ainda tem unidade disponível."
        ]
      },
      {
        id: "fh-43",
        tela: "Cheio de avaliação positiva ⭐",
        cena: "Tela do celular rolando os comentários do produto, sem mostrar preço nem nome de ninguém.",
        texto: [
          "Esse pote aqui tá cheio de avaliação positiva, e eu fui entender por quê.",
          "Olhei a fórmula, e já vem vários nutrientes juntos pra cuidar do cabelo por dentro.",
          "Esse aqui é o Fit Hair, da Always Fit.",
          "É biotina, cisteína, cobre, zinco e ainda vem vitamina junto, numa cápsula só.",
          "É uma cápsula por dia, depois do almoço, e tá feito.",
          "E no kit com três, cada pote sai bem mais em conta do que se você comprar separado.",
          "O problema é que essa é uma oferta relâmpago, então pode acabar a qualquer momento.",
          "O link tá aqui embaixo. Se ele ainda aparece pra você, é porque ainda tem unidade."
        ]
      },
      {
        id: "fh-44",
        tela: "Esse pote vive aparecendo aí? 🤔",
        cena: "Pote na mesa. A mão entra, empurra ele pra perto da câmera e bate o dedo na tampa.",
        texto: [
          "Você já viu esse pote mil vezes por aqui e nunca parou pra ver o que é?",
          "Então deixa eu te explicar rapidinho, porque é bem simples.",
          "Esse é o Fit Hair, da Always Fit, pra cuidar do cabelo por dentro.",
          "Tem biotina, zinco, selênio, colágeno, tudo na mesma fórmula.",
          "É uma cápsula por dia, depois da refeição, e segue a vida.",
          "E não compra separado, viu? O kit com três tá saindo bem mais em conta.",
          "Só que é oferta relâmpago: se você passar esse vídeo, pode ser que não pegue ela de novo.",
          "Olha aqui embaixo: se o carrinho laranja ainda tá aí, é porque não esgotou."
        ]
      },
      {
        id: "fh-45",
        tela: "Antes de comprar o Fit Hair ⚠️",
        cena: "Dedo quase tocando a tela do celular, para no ar, e você olha pra câmera.",
        texto: [
          "Tá pensando em comprar o Fit Hair? Assiste isso antes.",
          "Tem um detalhe na hora de comprar, e eu já te conto.",
          "Olha só: o Fit Hair é pra você cuidar do cabelo por dentro.",
          "Vem biotina, colágeno, silício e zinco, tudo na mesma fórmula.",
          "É tomar uma cápsula por dia e já foi.",
          "E o detalhe é esse: o kit com três tá bem mais em conta do que levar um por um.",
          "Mas já te aviso: é oferta relâmpago, então pode acabar a qualquer momento.",
          "Se o carrinho laranja ainda aparecer aqui embaixo, é porque ainda não esgotou."
        ]
      },
      {
        id: "fh-46",
        tela: "Não compra o Fit Hair... 🛑",
        cena: "Mostra um pote sozinho na mesa e tira ele de cena. Volta com os três juntos.",
        texto: [
          "Não compra o Fit Hair separado.",
          "Calma que eu já te explico o porquê.",
          "O Fit Hair é pra quem quer cuidar do cabelo por dentro, e não ficar só no shampoo.",
          "Em vez de um pote pra cada coisa, já vem biotina, zinco, ferro e colágeno juntos.",
          "Basta uma cápsula por dia e já foi.",
          "E o kit com três tá saindo bem mais em conta. Por isso que eu falei pra não comprar separado.",
          "O problema é que é oferta relâmpago, e eu não sei até quando fica.",
          "Se o link ainda tá aparecendo aqui embaixo, ainda dá tempo de pegar o seu."
        ]
      },
      {
        id: "fh-47",
        tela: "Duvido que você lembre disso 😏",
        cena: "Braço cruzado, sobrancelha levantada, encarando a câmera como quem desafia.",
        texto: [
          "Eu duvido que você lembre de cuidar do cabelo por dentro.",
          "Por fora todo mundo lembra: é shampoo, é creme, é óleo. E os nutrientes?",
          "Então deixa eu te apresentar o Fit Hair.",
          "É biotina, zinco, cobre, vitamina C, tudo no mesmo pote.",
          "Você toma uma cápsula por dia e acabou.",
          "E pegando o kit com três, sai bem mais em conta do que comprar separado.",
          "Só tem um detalhe: isso é oferta relâmpago e pode sair do ar a qualquer momento.",
          "Se o carrinho laranja ainda tiver aí embaixo, ainda dá tempo. Se sumiu, pode ter acabado."
        ]
      },
      {
        id: "fh-48",
        tela: "Fala três coisas, valendo 🧐",
        cena: "Conta nos dedos: levanta o primeiro, levanta o segundo e trava no terceiro.",
        texto: [
          "Faz um teste: fala três coisas que você faz pelo seu cabelo, sem contar lavar.",
          "Se você travou na segunda, tá na hora de lembrar dos nutrientes também.",
          "E é pra isso que existe o Fit Hair.",
          "Aqui dentro tem biotina, zinco, selênio e vitamina E, tudo no mesmo pote.",
          "É só uma cápsula por dia, sem complicar.",
          "E no kit com três, cada pote sai bem mais em conta do que se você comprar separado.",
          "Só que é oferta relâmpago, e oferta relâmpago acaba do nada.",
          "Vê se o link ainda aparece aqui embaixo. Se aparecer, ainda dá pra pegar o seu."
        ]
      },
      {
        id: "fh-49",
        tela: "Tem tempo pro café, né? ☕",
        cena: "Café caindo na xícara bem de perto. O pote já está do lado, e a mão puxa ele.",
        texto: [
          "Você toma café todo dia, certo? Então dá pra cuidar do cabelo todo dia também.",
          "Se cabe um cafezinho na rotina, cabe um cuidado por dentro.",
          "Foi por isso que eu trouxe o Fit Hair pra você ver.",
          "Tem biotina, zinco, ferro, cisteína, tudo numa cápsula só.",
          "Não tem segredo: é uma cápsula por dia.",
          "E não compra separado, viu? O kit com três tá saindo bem mais em conta.",
          "O problema é que essa é uma oferta relâmpago, então pode acabar a qualquer momento.",
          "Se você ainda tá vendo o carrinho laranja aqui embaixo, é porque ainda tem algumas unidades."
        ]
      },
      {
        id: "fh-50",
        tela: "O que será que ela passa? 👀",
        cena: "Cutuca o ombro de alguém, ou da câmera, e aponta pro cabelo com cara de curiosidade.",
        texto: [
          "Você já perguntou pra alguém o que ela passa no cabelo?",
          "A gente sempre pergunta do creme e do shampoo. Dos nutrientes, ninguém pergunta.",
          "Aí que entra o Fit Hair.",
          "Ele junta biotina, ferro, zinco e cisteína numa cápsula só.",
          "Uma cápsula por dia, e você nem precisa pensar mais nisso.",
          "E olha o kit com três: tá bem mais em conta do que levar um por um.",
          "Só que é oferta relâmpago: se você passar esse vídeo, pode ser que não pegue ela de novo.",
          "Se o link ainda estiver aparecendo aqui embaixo, é porque ainda tem algumas unidades disponíveis."
        ]
      }
    ]
  },
  { id: "fit-hair-complexo-b", nome: "Fit Hair + Complexo B", detalhe: "Kit com os dois", copies: [] },
  { id: "nad", nome: "NAD", detalhe: "Sérum facial Zencial", copies: [] }
];
