#!/usr/bin/env python3
"""K-OMFOME pedidos fechar-pedido-comida: versao Python da funcao, PC/servidor."""
import json,datetime
def executar(entrada=""):
 return {"ok":True,"dona":"K-OMFOME","categoria":"pedidos","funcao":"fechar-pedido-comida","resultado":"fechar-pedido-comida: "+str(entrada),"quando":datetime.datetime.now().isoformat()}
if __name__=="__main__": print(json.dumps(executar("teste"),ensure_ascii=False))
