import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="detalhe-prato",categoria="cardapio",dona="K-OMFOME";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("komfome:cardapio:detalhe-prato",[]);h.push(registro);salvar("komfome:cardapio:detalhe-prato",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"detalhe prato: "+(texto||"pronto"),registro}}
export function historico(){return ler("komfome:cardapio:detalhe-prato",[])}
