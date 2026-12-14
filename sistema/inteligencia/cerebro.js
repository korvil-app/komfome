// Cérebro do K-OMFOME — foco: comida, cardápio e delivery
const FOCO = "comida, cardápio e delivery";
const COMANDOS = ["ver cardápio", "pedir comida", "montar receita"];
function pensar(pedido){
  const p = pedido.toLowerCase();
  const cmd = COMANDOS.find(c => p.includes(c.split(' ')[0]));
  return cmd ? {acao: cmd, foco: FOCO} : {acao:'perguntar', pergunta:'Quer que eu faça isso no foco de '+FOCO+'?'};
}
if (typeof module !== 'undefined') module.exports = {pensar, FOCO, COMANDOS};
