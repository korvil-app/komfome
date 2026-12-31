// komfome — chamada leve, sem duplicar o motor. Nicho: comida e delivery.
export function pedirPesquisa(assunto) {
  return { comando: 'pesquisa-combinada', iaPedido: 'komfome', nicho: 'comida e delivery', assunto };
}
