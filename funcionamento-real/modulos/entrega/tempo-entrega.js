import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="tempo-entrega",categoria="entrega",dona="K-OMFOME";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("komfome:entrega:tempo-entrega",[]);h.push(registro);salvar("komfome:entrega:tempo-entrega",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"tempo entrega: "+(texto||"pronto"),registro}}
export function historico(){return ler("komfome:entrega:tempo-entrega",[])}
