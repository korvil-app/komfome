import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="fechar-pedido-comida",categoria="pedidos",dona="K-OMFOME";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("komfome:pedidos:fechar-pedido-comida",[]);h.push(registro);salvar("komfome:pedidos:fechar-pedido-comida",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"fechar pedido comida: "+(texto||"pronto"),registro}}
export function historico(){return ler("komfome:pedidos:fechar-pedido-comida",[])}
