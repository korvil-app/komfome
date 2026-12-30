import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="avaliacao-prato",categoria="entrega",dona="K-OMFOME";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("komfome:entrega:avaliacao-prato",[]);h.push(registro);salvar("komfome:entrega:avaliacao-prato",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"avaliacao prato: "+(texto||"pronto"),registro}}
export function historico(){return ler("komfome:entrega:avaliacao-prato",[])}
