#!/usr/bin/env python3
"""K-OMFOME pedidos carrinho-comida: versao Python da funcao, PC/servidor."""
import json,datetime
def executar(entrada=""):
 return {"ok":True,"dona":"K-OMFOME","categoria":"pedidos","funcao":"carrinho-comida","resultado":"carrinho-comida: "+str(entrada),"quando":datetime.datetime.now().isoformat()}
if __name__=="__main__": print(json.dumps(executar("teste"),ensure_ascii=False))
