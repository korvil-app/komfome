// Executor do K-OMFOME: transforma comando em ação no foco (comida, cardápio e delivery)
const TAREFAS = ["ver cardápio", "pedir comida", "montar receita"];
async function executar(comando, dados = {}){
  if (!TAREFAS.includes(comando)) return {ok:false, motivo:'comando fora do foco; chamar a IA dona'};
  return {ok:true, comando, dados, quando:new Date().toISOString()};
}
if (typeof module !== 'undefined') module.exports = {executar, TAREFAS};
