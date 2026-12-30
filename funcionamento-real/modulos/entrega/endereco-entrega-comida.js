import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="endereco-entrega-comida",categoria="entrega",dona="K-OMFOME";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("komfome:entrega:endereco-entrega-comida",[]);h.push(registro);salvar("komfome:entrega:endereco-entrega-comida",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"endereco entrega comida: "+(texto||"pronto"),registro}}
export function historico(){return ler("komfome:entrega:endereco-entrega-comida",[])}
