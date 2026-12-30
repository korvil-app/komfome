import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="backup-comida",categoria="entrega",dona="K-OMFOME";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("komfome:entrega:backup-comida",[]);h.push(registro);salvar("komfome:entrega:backup-comida",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"backup comida: "+(texto||"pronto"),registro}}
export function historico(){return ler("komfome:entrega:backup-comida",[])}
