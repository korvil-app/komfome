// Biblioteca K-OMFOME Delivery — funções reais e comandos combinados, sem duplicar nicho.
export const IA = {
  "repo": "komfome",
  "nome": "K-OMFOME Delivery",
  "nicho": "Peça comida em segundos",
  "funcoes": [
    "Cardápios e restaurantes",
    "Pedido rápido",
    "Cálculo do pedido e entrega",
    "Recomendação de comida",
    "Promoções do dia",
    "Acompanhar entrega",
    "Comida saudável do K-TP/K-ALMA",
    "Cadastro de empresas de comida",
    "Pagamento do pedido",
    "Atendimento pela K-ONVERSA"
  ]
};
export function pedirPesquisa(assunto) { return { comando: "pesquisa-combinada", de: "komfome", nicho: "Peça comida em segundos", assunto }; }
export async function executar(comando, dados = {}, config = {}) {
  if (!config.endpoint) return { ok: false, motivo: "pronto para conectar: ligue o endpoint da IA/servidor", comando, dados };
  const r = await fetch(config.endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ia: "komfome", comando, dados }) });
  return { ok: r.ok, status: r.status, resultado: r.ok ? await r.json() : null };
}
