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
          "O kit vem com três potes, então já são três meses de cuidado.",
          "E sai bem mais em conta do que comprar um por um.",
          "É que ele tá numa oferta relâmpago, que pode acabar a qualquer momento.",
          "Se o link ainda estiver aparecendo aqui embaixo, é porque ainda tem algumas unidades disponíveis."
        ]
      }
    ]
  },
  { id: "fit-hair-complexo-b", nome: "Fit Hair + Complexo B", detalhe: "Kit com os dois", copies: [] },
  { id: "nad", nome: "NAD", detalhe: "Sérum facial Zencial", copies: [] }
];
