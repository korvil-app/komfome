import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="cancelar-pedido-comida",categoria="pedidos",dona="K-OMFOME";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("komfome:pedidos:cancelar-pedido-comida",[]);h.push(registro);salvar("komfome:pedidos:cancelar-pedido-comida",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"cancelar pedido comida: "+(texto||"pronto"),registro}}
export function historico(){return ler("komfome:pedidos:cancelar-pedido-comida",[])}
