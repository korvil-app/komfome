import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="estoque-ingredientes",categoria="cozinha",dona="K-OMFOME";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("komfome:cozinha:estoque-ingredientes",[]);h.push(registro);salvar("komfome:cozinha:estoque-ingredientes",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"estoque ingredientes: "+(texto||"pronto"),registro}}
export function historico(){return ler("komfome:cozinha:estoque-ingredientes",[])}
