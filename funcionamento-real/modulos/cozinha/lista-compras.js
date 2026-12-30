import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="lista-compras",categoria="cozinha",dona="K-OMFOME";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("komfome:cozinha:lista-compras",[]);h.push(registro);salvar("komfome:cozinha:lista-compras",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"lista compras: "+(texto||"pronto"),registro}}
export function historico(){return ler("komfome:cozinha:lista-compras",[])}
