#!/usr/bin/env python3
"""K-OMFOME cardapio ingredientes: versao Python da funcao, PC/servidor."""
import json,datetime
def executar(entrada=""):
 return {"ok":True,"dona":"K-OMFOME","categoria":"cardapio","funcao":"ingredientes","resultado":"ingredientes: "+str(entrada),"quando":datetime.datetime.now().isoformat()}
if __name__=="__main__": print(json.dumps(executar("teste"),ensure_ascii=False))
